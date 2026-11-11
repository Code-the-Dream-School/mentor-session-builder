/* Check-in: opens the session and shows the mentor where the group is. */
CTD.registerActivity("checkin", {
  name: "Check-in",
  kindLabel: "Start",
  tagline: "See where everyone is with this week's work.",
  minutes: 5,
  mentor: {
    what: "A Zoom-reaction poll on assignment progress, a one-word chat waterfall, and a look at today's plan.",
    tips: [
      "Use the poll to adjust the plan. If most students have submitted, spend less time teaching and more time on practice. If most have not started, teach first.",
      "In a chat waterfall, everyone types but nobody sends until you say \"go.\" This way, everyone answers before seeing other answers.",
      "Ask students what they want to cover today. It is an easy way to give them some control of the session."
    ]
  },
  items: (week, ctx) => [{ title: "Check-in", week, plan: ctx.plan }],
  render(item) {
    const plan = item.plan || [];
    const planList = plan.length
      ? '<ol class="agenda-mini">' +
          plan.map(([id, m]) => {
            const b = CTD.blockInfo(id, item.week);
            return b ? '<li><span class="am-name">' + CTD.esc(b.name) + '</span><span class="am-min">' + m + " min</span></li>" : "";
          }).join("") +
        "</ol>"
      : "";
    return {
      html:
        '<p class="eyebrow">Week ' + item.week.week + "</p>" +
        '<h2 class="stage-title">Welcome to ' + CTD.esc(item.week.title) + "</h2>" +
        '<div class="poll" data-step="0">' +
          '<p class="poll-q">Where are you with this week\'s assignment?</p>' +
          '<div class="poll-options">' +
            '<div class="poll-opt"><span class="poll-emoji" aria-hidden="true">✋</span><span>Not started yet</span></div>' +
            '<div class="poll-opt"><span class="poll-emoji" aria-hidden="true">👍</span><span>Working on it</span></div>' +
            '<div class="poll-opt"><span class="poll-emoji" aria-hidden="true">🎉</span><span>Submitted</span></div>' +
          "</div>" +
        "</div>" +
        '<div class="checkin-more">' +
          '<div class="box answer" data-step="1"><p class="big-q">In one word, how does this week\'s content feel so far?</p></div>' +
          (planList ? '<div class="box" data-step="2"><h3>Today\'s plan</h3>' + planList + "</div>" : "") +
        "</div>",
      steps: [
        { say: "Use a <strong>Zoom reaction</strong> to show where you are: ✋ not started yet, 👍 working on it, or 🎉 submitted." },
        { say: "Type <strong>one word</strong> in the chat, but do not press Enter yet. Ready? 3, 2, 1, <strong>send!</strong>" },
        ...(planList ? [{ say: "This is the plan for today. Is there anything you want to make sure we cover? Unmute or write it in the chat." }] : [])
      ]
    };
  }
});
