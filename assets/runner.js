/*
  Activity runner (activity.html)
  -------------------------------
  Shows one block of the session plan as a series of steps. Each step
  reveals a bit more on screen and shows a prompt to students in the bar at
  the bottom. → or Space = next step, ← = back.

  An activity (see assets/activities/*.js) provides:
    items(week, ctx)     → list of things to work through (slides, snippets, ...)
    render(item, ctx)    → { html, steps: [{ say, timer?, timerLabel? }], mount?(stage), update?(step, stage), restart? }
  Elements in `html` with data-step="N" stay hidden until step N.
*/
(function () {
  "use strict";
  const { $, $$, esc } = CTD;

  const root = $("#app");
  const p = CTD.params();
  const course = p.course || "python-intro";
  const weekNo = parseInt(p.week || "1", 10);
  const plan = CTD.decodePlan(p.plan);
  const planIndex = p.step !== undefined ? parseInt(p.step, 10) : -1;
  const blockId = p.type || (plan[planIndex] && plan[planIndex][0]);

  const state = { item: 0, step: 0, stepTimer: null };

  CTD.loadWeek(course, weekNo)
    .then((week) => start(week))
    .catch((err) => CTD.fail(root, err));

  function linkFor(i) {
    if (i < 0 || i >= plan.length) return null;
    return CTD.url("activity.html", { course, week: weekNo, day: p.day, plan: p.plan, step: i });
  }

  function start(week) {
    const block = CTD.blockInfo(blockId || "", week);
    if (!block) throw new Error('Unknown activity "' + blockId + '"');
    const act = block.activity;
    const minutes = (plan[planIndex] && plan[planIndex][1]) || act.minutes || 10;
    const ctx0 = { week, arg: block.arg, plan, course, weekNo, day: p.day };
    const items = act.items(week, ctx0);
    if (!items || !items.length) throw new Error("This week has no content for " + block.name + ".");

    const sessionUrl = plan.length ? CTD.url("session.html", { course, week: weekNo, day: p.day, plan: p.plan }) : null;
    const next = linkFor(planIndex + 1);
    const nextBlock = plan[planIndex + 1] && CTD.blockInfo(plan[planIndex + 1][0], week);
    const position = planIndex >= 0 ? "Part " + (planIndex + 1) + " of " + plan.length : (block.kind === "teach" ? "Teach" : "Practice");

    document.title = block.name + " · Week " + weekNo;
    root.innerHTML =
      '<header class="topbar">' +
        '<div class="topbar-left">' +
          (sessionUrl ? '<a class="back-link" href="' + sessionUrl + '">← Today\'s plan</a>' : '<a class="back-link" href="index.html">← Session Builder</a>') +
          '<div class="act-title"><p class="eyebrow">' + esc(position) + "</p><h1>" + esc(block.name) + "</h1></div>" +
        "</div>" +
        '<div class="topbar-right">' +
          '<div id="block-timer" title="Time for this part of the session"></div>' +
          (next ? '<a class="btn btn-ghost btn-sm" href="' + next + '">Next: ' + esc(nextBlock ? nextBlock.name : "activity") + " →</a>" : sessionUrl ? '<a class="btn btn-ghost btn-sm" href="' + sessionUrl + '">Back to the plan</a>' : "") +
        "</div>" +
      "</header>" +
      (items.length > 1
        ? '<nav class="item-tabs" aria-label="' + esc(act.itemLabel || "Item") + 's">' +
            items.map((it, i) => '<button type="button" class="item-tab" data-i="' + i + '"><span class="item-no">' + (i + 1) + '</span><span class="item-name">' + esc(it.title) + "</span></button>").join("") +
          "</nav>"
        : "") +
      '<main class="stage" id="stage" tabindex="-1"></main>' +
      '<footer class="promptbar" id="promptbar"></footer>';

    CTD.countdown($("#block-timer"), minutes * 60, { label: minutes + " min" });

    $$(".item-tab").forEach((b) => b.addEventListener("click", () => showItem(+b.dataset.i)));

    let current = null;

    function showItem(i) {
      state.item = i;
      state.step = 0;
      $$(".item-tab").forEach((b, j) => {
        b.classList.toggle("is-current", j === i);
        b.setAttribute("aria-current", j === i ? "true" : "false");
        if (j === i) b.scrollIntoView({ block: "nearest", inline: "nearest" });
      });
      const stage = $("#stage");
      current = act.render(items[i], Object.assign({ index: i }, ctx0));
      stage.innerHTML = '<div class="stage-inner">' + current.html + "</div>";
      stage.scrollTop = 0;
      if (current.mount) current.mount(stage);
      paintStep();
    }

    function paintStep() {
      const steps = current.steps;
      const s = Math.min(state.step, steps.length - 1);
      state.step = s;
      const stage = $("#stage");
      $$("[data-step]", stage).forEach((el) => {
        const n = +el.dataset.step;
        el.classList.toggle("is-hidden", n > s);
        el.classList.toggle("is-new", n === s && s > 0);
      });
      if (current.update) current.update(s, stage);

      const step = steps[s];
      const lastStep = s === steps.length - 1;
      const lastItem = state.item === items.length - 1;
      const bar = $("#promptbar");
      bar.innerHTML =
        '<div class="prompt-progress" aria-label="Step ' + (s + 1) + " of " + steps.length + '">' +
          steps.map((_, i) => '<span class="dot' + (i < s ? " is-past" : i === s ? " is-now" : "") + '"></span>').join("") +
        "</div>" +
        '<div class="prompt-main">' +
          '<p class="prompt-say" aria-live="polite">' + step.say + "</p>" +
          (step.timer ? '<div id="step-timer"></div>' : "") +
        "</div>" +
        '<div class="prompt-nav">' +
          '<button type="button" class="btn btn-ghost" id="prev"' + (s === 0 ? " disabled" : "") + ">← Back</button>" +
          (lastStep && current.restart ? '<button type="button" class="btn btn-ghost" id="restart">↺ ' + esc(current.restart) + "</button>" : "") +
          (!lastStep
            ? '<button type="button" class="btn btn-primary" id="next">Next →</button>'
            : !lastItem
              ? '<button type="button" class="btn btn-primary" id="next-item">Next ' + esc((act.itemLabel || "item").toLowerCase()) + " →</button>"
              : next
                ? '<a class="btn btn-primary" href="' + next + '">Next: ' + esc(nextBlock ? nextBlock.name : "activity") + " →</a>"
                : "") +
        "</div>";

      if (state.stepTimer) state.stepTimer.destroy();
      state.stepTimer = step.timer ? CTD.countdown($("#step-timer"), step.timer, { label: step.timerLabel || "Think time" }) : null;

      const on = (id, fn) => { const el = $(id); if (el) el.addEventListener("click", fn); };
      on("#prev", back);
      on("#next", forward);
      on("#next-item", () => showItem(state.item + 1));
      on("#restart", () => { state.step = 0; stage.scrollTop = 0; paintStep(); });

      // Bring newly revealed content into view. Only the stage scrolls;
      // scrollIntoView would also scroll the fixed outer layout.
      const newest = $$(".is-new", stage).pop();
      if (newest && s > 0) {
        const r = newest.getBoundingClientRect(), sr = stage.getBoundingClientRect();
        const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
        let dy = 0;
        if (r.bottom > sr.bottom - 16) dy = Math.min(r.bottom - sr.bottom + 24, r.top - sr.top - 16);
        else if (r.top < sr.top) dy = r.top - sr.top - 16;
        if (dy) stage.scrollBy({ top: dy, behavior: reduce ? "auto" : "smooth" });
      }
    }

    function forward() {
      if (state.step < current.steps.length - 1) { state.step++; paintStep(); }
      else if (state.item < items.length - 1) showItem(state.item + 1);
    }
    function back() {
      if (state.step > 0) { state.step--; paintStep(); }
    }

    document.addEventListener("keydown", (e) => {
      const t = e.target;
      const tag = (t.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select" || t.isContentEditable || (t.closest && t.closest(".CodeMirror"))) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "ArrowRight" || (e.key === " " && tag !== "button")) { e.preventDefault(); forward(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); back(); }
    });

    const startAt = Math.max(0, Math.min(items.length - 1, parseInt(p.item || "0", 10) || 0));
    showItem(startAt);
  }
})();
