(function () {
  "use strict";
  const E = window.EndTerm;
  const daysRoot = document.getElementById("days");
  const summary = document.getElementById("studyProgress");
  const labels = { python: "Python", stat1: "Statistics 1", review: "Review" };

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  }

  async function start() {
    await E.load();
    const response = await fetch("data/study-plan.json?v=4");
    if (!response.ok) throw new Error("Study plan unavailable");
    const { blocks } = await response.json();
    const subjects = Object.fromEntries(await Promise.all(E.SUBJECTS.map(async sub => {
      const data = await E.loadSubjectData(sub);
      return [sub.key, { ...data, byId: new Map(data.arch.map(a => [a.id, a])), byQid: new Map(data.rows.map(q => [q.qid, q])) }];
    })));
    const requestedBlock = location.hash.startsWith("#block-") ? location.hash.slice(7) : null;
    const requestedWeek = new URLSearchParams(location.search).get("week");
    document.getElementById("navDays").textContent = Math.max(0, E.daysLeft()) + " days to End Term";

    function render(state) {
      const previouslyOpen = new Set(Array.from(daysRoot.querySelectorAll(".plan-day[open]")).map(d => d.dataset.block));
      const previouslyOpenWeeks = new Set(Array.from(daysRoot.querySelectorAll(".week-assignment[open]")).map(d => d.dataset.weekKey));
      const firstRender = !daysRoot.querySelector("details");
      const passes = { must: {total: 0, done: 0}, good: {total: 0, done: 0} };
      const current = blocks.find(block => block.subject !== "review" &&
        E.assignmentQuestions(block, subjects[block.subject]).some(q => !(state.doneQids[block.subject] || {})[q])) ||
        blocks.find(block => block.subject === "review");
      daysRoot.innerHTML = blocks.map((day, i) => {
        const isReview = day.subject === "review";
        const isCurrent = day.id === current?.id;

        const qids = isReview ? [] : E.assignmentQuestions(day, subjects[day.subject]);
        const done = state.doneQids[day.subject] || {};
        const dayDone = qids.filter(q => done[q]).length;
        const complete = !isReview && dayDone === qids.length;

        if (!isReview) { passes[day.tier].total += qids.length; passes[day.tier].done += dayDone; }
        const open = firstRender ? day.id === (requestedBlock || current?.id) : previouslyOpen.has(day.id);
        const label = labels[day.subject];
        const firstPending = qids.find(q => !done[q]);
        const content = isReview ? `<p class="plan-day-note">${escapeHtml(day.note)}</p>` : `
          <p class="plan-day-note">${qids.length} assigned PYQs · ${day.tier === "must" ? "Learn the pattern and move on." : "Recall the same solving method and practice variations."}</p>
          ${firstPending ? `<a class="plan-start" href="${day.subject}.html?block=${day.id}#q/${encodeURIComponent(firstPending)}">Start next unsolved →</a>` : '<p class="plan-day-note">All assigned PYQs solved.</p>'}
          ${day.weeks.map(group => {
            const groupPatterns = group.archetypes.map(id => subjects[day.subject].byId.get(id));
            const groupQuestions = E.assignmentQuestions({ ...group, tier: day.tier }, subjects[day.subject]);
            const groupDone = groupQuestions.filter(q => done[q]).length;
            const weekKey = day.id + "-" + group.week;
            const weekOpen = firstRender ? day.id === requestedBlock && String(group.week) === requestedWeek : previouslyOpenWeeks.has(weekKey);
            return `<details class="week-assignment" data-week-key="${weekKey}"${weekOpen ? " open" : ""}><summary><span><a class="week-notes-link" href="notes.html#${day.subject}-w${group.week}">Week ${group.week} notes</a></span><span class="plan-pattern-progress${groupDone === groupQuestions.length ? " done" : ""}">${groupDone}/${groupQuestions.length} PYQs</span></summary><div class="week-patterns">${groupPatterns.map(a => {
              const assigned = E.assignmentQuestions({ archetypes: [a.id], tier: day.tier }, subjects[day.subject]);
              const n = assigned.filter(q => done[q]).length;
              const links = assigned.map(qid => {
                const q = subjects[day.subject].byQid.get(qid);
                const label = q ? q.p.replace(/^ET\s+/, "") + " · " + q.q : qid;
                return `<a class="plan-question${done[qid] ? " done" : ""}" href="${day.subject}.html?block=${day.id}&amp;week=${group.week}#q/${encodeURIComponent(qid)}"${done[qid] ? ' aria-label="' + escapeHtml(label + ", solved") + '"' : ""}>${done[qid] ? "✓ " : ""}${escapeHtml(label)}</a>`;
              }).join("");
              return `<div class="plan-pattern"><div class="plan-pattern-title"><span>${escapeHtml(a.id)}</span><b>${escapeHtml(a.title)}</b></div><span class="plan-pattern-progress${n === assigned.length ? " done" : ""}">${n}/${assigned.length}</span><div class="plan-questions">${links}</div></div>`;
            }).join("")}</div></details>`;
          }).join("")}
`;
        const heading = i === 0 || day.tier !== blocks[i - 1].tier ? `<h2 class="pass-heading">${isReview ? "Final review" : day.tier === "must" ? "Pass 1 · Breadth first" : "Pass 2 · Build depth"}</h2>` : "";
        return heading + `<details class="plan-day s-${day.subject}${isCurrent ? " current" : ""}${complete ? " complete" : ""}" data-block="${day.id}" id="block-${day.id}"${open ? " open" : ""}>
          <summary><span class="day-date"><span>Block</span><b>${String(i + 1).padStart(2, "0")}</b></span><span class="day-content"><b>${escapeHtml(day.title)}</b><small>${escapeHtml(label)}${day.tier ? (day.tier === "must" ? " · Pass 1" : " · Pass 2") : ""}${isCurrent ? " · Next up" : ""}</small></span><span class="day-count">${isReview ? "Review" : complete ? "✓ " + dayDone + "/" + qids.length : dayDone + "/" + qids.length}</span></summary>
          <div class="plan-day-body">${content}</div></details>`;
      }).join("");
      summary.innerHTML = ["must", "good"].map((tier, i) => { const p = passes[tier]; return `<div class="pass-progress"><span>Pass ${i + 1}</span><b>${p.done}/${p.total}</b><progress value="${p.done}" max="${p.total}"></progress></div>`; }).join("");
    }
    render(E.loadState());
    if (requestedBlock) document.getElementById("block-" + requestedBlock)?.scrollIntoView({ block: "start" });
    E.onExternalChange(render);
  }

  start().catch(function () {
    daysRoot.innerHTML = '<p>Could not load the study plan. Refresh to try again.</p>';
  });
})();
