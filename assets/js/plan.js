(function () {
  "use strict";
  const E = window.EndTerm;
  const daysRoot = document.getElementById("days");
  const summary = document.getElementById("studyProgress");
  const labels = { python: "Python", stat1: "Statistics 1", review: "Review" };

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  }

  function dateLabel(date, options) {
    return new Date(date + "T12:00:00").toLocaleDateString("en-IN", options);
  }

  async function start() {
    await E.load();
    const response = await fetch("data/study-plan.json");
    if (!response.ok) throw new Error("Study plan unavailable");
    const { days } = await response.json();
    const subjects = Object.fromEntries(await Promise.all(E.SUBJECTS.map(async sub => {
      const data = await E.loadSubjectData(sub);
      return [sub.key, { ...data, byId: new Map(data.arch.map(a => [a.id, a])) }];
    })));
    const today = E.todayStr();
    const current = days.find(day => day.date >= today);
    const initialDay = current && current.date;
    const requestedDay = location.hash.startsWith("#date-") ? location.hash.slice(6) : null;
    document.getElementById("navDays").textContent = Math.max(0, E.daysLeft()) + " days to End Term";

    function render(state) {
      const previouslyOpen = new Set(Array.from(daysRoot.querySelectorAll(".plan-day[open]")).map(d => d.dataset.date));
      const firstRender = !daysRoot.querySelector("details");
      const passes = { must: {total: 0, done: 0}, good: {total: 0, done: 0} };
      daysRoot.innerHTML = days.map((day, i) => {
        const isReview = day.subject === "review";
        const isCurrent = day.date === initialDay;

        const qids = isReview ? [] : E.assignmentQuestions(day, subjects[day.subject]);
        const done = state.doneQids[day.subject] || {};
        const dayDone = qids.filter(q => done[q]).length;
        const complete = !isReview && dayDone === qids.length;

        if (!isReview) { passes[day.tier].total += qids.length; passes[day.tier].done += dayDone; }
        const open = firstRender ? day.date === (requestedDay || initialDay) : previouslyOpen.has(day.date);
        const label = labels[day.subject];
        const firstPending = qids.find(q => !done[q]);
        const content = isReview ? `<p class="plan-day-note">${escapeHtml(day.note)}</p>` : `
          <p class="plan-day-note">${qids.length} assigned PYQs · ${day.tier === "must" ? "Learn the pattern and move on." : "Recall the same solving method and practice variations."}</p>
          ${firstPending ? `<a class="plan-start" href="${day.subject}.html?day=${day.date}#q/${encodeURIComponent(firstPending)}">Start next unsolved →</a>` : '<p class="plan-day-note">All scheduled PYQs solved.</p>'}
          ${day.weeks.map(group => {
            const groupPatterns = group.archetypes.map(id => subjects[day.subject].byId.get(id));
            const groupQuestions = E.assignmentQuestions({ ...group, tier: day.tier }, subjects[day.subject]);
            const groupDone = groupQuestions.filter(q => done[q]).length;
            return `<details class="week-assignment"><summary><span><a class="week-notes-link" href="notes.html#${day.subject}-w${group.week}">Week ${group.week} notes</a></span><span class="plan-pattern-progress${groupDone === groupQuestions.length ? " done" : ""}">${groupDone}/${groupQuestions.length} PYQs</span></summary><div class="week-patterns">${groupPatterns.map(a => {
              const assigned = E.assignmentQuestions({ archetypes: [a.id], tier: day.tier }, subjects[day.subject]);
              const n = assigned.filter(q => done[q]).length;
              const pending = assigned.find(q => !done[q]) || assigned[0];
              return `<div class="plan-pattern"><div class="plan-pattern-title"><span>${escapeHtml(a.id)}</span><a href="${day.subject}.html?day=${day.date}#q/${encodeURIComponent(pending)}">${escapeHtml(a.title)}</a></div><span class="plan-pattern-progress${n === assigned.length ? " done" : ""}">${n}/${assigned.length}</span></div>`;
            }).join("")}</div></details>`;
          }).join("")}
`;
        const heading = i === 0 || day.tier !== days[i - 1].tier ? `<h2 class="pass-heading">${isReview ? "Final review" : day.tier === "must" ? "Pass 1 · Breadth first" : "Pass 2 · Build depth"}</h2>` : "";
        return heading + `<details class="plan-day s-${day.subject}${isCurrent ? " current" : ""}${complete ? " complete" : ""}" data-date="${day.date}" id="date-${day.date}"${open ? " open" : ""}>
          <summary><span class="day-date"><b>${dateLabel(day.date, { day: "numeric", month: "short" })}</b><span>Day ${i + 1}</span></span><span class="day-content"><b>${escapeHtml(day.title)}</b><small>${escapeHtml(label)}${day.tier ? (day.tier === "must" ? " · Pass 1" : " · Pass 2") : ""}${isCurrent ? " · Current" : ""}</small></span><span class="day-count">${isReview ? "Review" : complete ? "✓ " + dayDone + "/" + qids.length : dayDone + "/" + qids.length}</span></summary>
          <div class="plan-day-body">${content}</div></details>`;
      }).join("");
      summary.innerHTML = ["must", "good"].map((tier, i) => { const p = passes[tier]; return `<div class="pass-progress"><span>Pass ${i + 1}</span><b>${p.done}/${p.total}</b><progress value="${p.done}" max="${p.total}"></progress></div>`; }).join("");
    }
    render(E.loadState());
    if (requestedDay) document.getElementById("date-" + requestedDay)?.scrollIntoView({ block: "start" });
    E.onExternalChange(render);
  }

  start().catch(function () {
    daysRoot.innerHTML = '<p>Could not load the study plan. Refresh to try again.</p>';
  });
})();
