/* Wrap-up: confidence check, exit ticket, and what is due before next time. */
CTD.registerActivity("wrapup", {
  name: "Wrap-up",
  kindLabel: "Finish",
  tagline: "Review what you learned and what is due.",
  minutes: 5,
  mentor: {
    what: "A fist-to-five confidence check on the week's goals, an exit ticket in the chat, and a list of what is due.",
    tips: [
      "The \"still unclear\" answers tell you where to start next session. Include them in your Mentor Session Report.",
      "If several students rate a goal 1 or 2, tell them you will start there next time. Students see that their answers change the session."
    ]
  },
  items: (week) => [{ title: "Wrap-up", week }],
  render(item) {
    const w = item.week;
    return {
      html:
        '<p class="eyebrow">Week ' + w.week + "</p>" +
        '<h2 class="stage-title">Wrapping up ' + CTD.esc(w.title) + "</h2>" +
        '<div class="split">' +
          '<div class="split-main">' +
            '<div class="box" data-step="0"><h3>This week, I can…</h3><ul class="objectives">' + w.objectives.map((o) => "<li>" + CTD.esc(o) + "</li>").join("") + "</ul>" +
              '<p class="fist">For each goal, hold up <strong>1 to 5 fingers</strong> on camera. 1 means "not yet," and 5 means "I could teach it."</p></div>' +
          "</div>" +
          '<div class="split-side">' +
            '<div class="box answer" data-step="1"><p class="big-q">In the chat, write one thing that made sense today and one thing that is still unclear.</p></div>' +
            '<div class="box" data-step="2"><h3>Before next session</h3><ul class="checklist">' + w.beforeNextSession.map((b) => "<li>" + CTD.esc(b) + "</li>").join("") + "</ul></div>" +
          "</div>" +
        "</div>",
      steps: [
        { say: "For each goal, hold up <strong>1 to 5 fingers</strong> on camera. How confident do you feel?" },
        { say: "Write one thing that made sense and one thing that is still unclear. Wait to send. 3, 2, 1, <strong>send!</strong>" },
        { say: "This is what to finish before next session. Ask questions now, or post them in Slack. Thank you, everyone!" }
      ]
    };
  }
});
