(function () {
  "use strict";
  const E = window.EndTerm;
  const root = document.getElementById("weekNotes");
  const nav = document.getElementById("weekNav");
  const sheets = [...document.querySelectorAll("section.sheet")];
  const fullLinks = document.getElementById("fullSheetLinks");
  const esc = value => String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[ch]);

  const statHeadings = [
    "Descriptive statistics (W3–4)", "Descriptive statistics (W3–4)",
    "Descriptive statistics (W3–4)", "Descriptive statistics (W3–4)",
    "Counting (W5–6)", "Counting (W5–6)", "Probability (W7–8)",
    "Probability (W7–8)", "CDF ↔ PMF (discrete)", "Expectation & variance (W9–10)",
    "Distributions (W10–12)", "Distributions (W10–12)"
  ];

  function excerpt(sheetId, matcher) {
    const heading = [...document.querySelectorAll("#" + sheetId + " .md h3")].find(matcher);
    if (!heading) return "";
    let content = "";
    for (let node = heading.nextElementSibling; node && !/^H[123]$/.test(node.tagName); node = node.nextElementSibling) {
      content += node.outerHTML;
    }
    return content;
  }

  async function start() {
    await E.load();
    document.getElementById("navDays").textContent = E.daysLeft() + " days to End Term";
    const data = Object.fromEntries(await Promise.all(E.SUBJECTS.map(async sub => [sub.key, await E.loadSubjectData(sub)])));
    function render() {
      const hash = location.hash.slice(1);
      const selectedSheet = sheets.find(sheet => sheet.id === hash);
      const match = /^(python|stat1)-w(1[0-2]|[1-9])$/.exec(hash);
      const subject = match ? match[1] : (selectedSheet?.classList.contains("s-stat1") ? "stat1" : "python");
      const week = match ? Number(match[2]) : subject === "python" ? 3 : 1;
      sheets.forEach(sheet => { sheet.hidden = sheet !== selectedSheet; });
      root.hidden = !!selectedSheet;
      nav.innerHTML = ["python", "stat1"].map(key => `<div class="notes-subject s-${key}"><h2>${key === "python" ? "Python" : "Statistics 1"}</h2><div class="notes-weeks">${Array.from({length:12}, (_, i) => {
        const w = i + 1;
        return `<a href="#${key}-w${w}" ${!selectedSheet && subject === key && week === w ? 'aria-current="page"' : ""}>W${w}</a>`;
      }).join("")}</div></div>`).join("");
      fullLinks.querySelectorAll("a").forEach(link => {
        if (link.hash === "#" + selectedSheet?.id) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      });
      if (selectedSheet) return;
      root.className = "weekly-reader s-" + subject;
      const d = data[subject];
      const patterns = d.arch.filter(a => a.week === week);
      const rows = d.rows.filter(r => r.w === week);
      const must = rows.filter(r => r.tier === "must").length;
      const label = subject === "python" ? "Python" : "Statistics 1";
      const hasLesson = subject === "python" ? week <= 4 : week <= 9;
      let reference = "";
      if (subject === "python" && week <= 4) {
        reference = excerpt("python-crib", h => h.textContent.startsWith("Week " + week + " —"));
      } else if (subject === "stat1" && week >= 3) {
        reference = excerpt("stat1-endterm-guide", h => h.textContent === statHeadings[week-1]);
      }
      if (subject === "stat1" && week >= 5 && week <= 9) {
        reference += excerpt("stat1-crib", h => h.textContent.startsWith("W" + week + " —"));
      }
      root.innerHTML = `<header class="reader-head"><p class="reader-subject">${label}</p><h2>Week ${week}</h2><p>${must} must-solve · ${rows.length - must} similar practice questions</p><div class="reader-actions"><a href="${subject}.html?tier=must#w${week}">Pass 1 practice →</a><a href="${subject}.html?tier=good#w${week}">Pass 2 practice →</a>${hasLesson ? `<a href="cram.html#w-${subject}-${week}">Worked lesson →</a>` : ""}</div></header>
        ${reference ? `<section class="reader-reference md"><h3>Concepts and formulas</h3>${reference}</section>` : ""}
        ${patterns.length ? '<h3 class="reader-section-title">Solving patterns</h3>' : '<p class="reader-empty">There are no scored End Term questions for this week in the available papers. Use the full reference sheets for syllabus revision.</p>'}
        ${patterns.map(a => {
          const priority = a.covers.filter(q => d.mustQids[q]).length;
          return `<article class="reader-card"><h3>${esc(a.title)}</h3><p>${esc(a.trigger)}</p><div class="reader-card-foot"><a href="${subject}.html?tier=must#q/${encodeURIComponent(a.target)}">Try the must-solve example →</a><span>${priority} must · ${a.covers.length-priority} similar</span></div></article>`;
        }).join("")}`;
    }
    render();
    window.addEventListener("hashchange", function () {
      render();
      document.querySelector("header.noteshead").scrollIntoView({block:"start"});
    });
  }
  document.getElementById("tPrint").addEventListener("click", () => window.print());
  start().catch(() => { root.textContent = "Could not load weekly notes. Refresh to try again."; });
})();
