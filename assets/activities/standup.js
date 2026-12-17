/*
  Project Stand-up: each student shares progress, next steps, and where they
  are stuck. Built for project weeks (the final project).
  A week file can change the questions with:
    standup: { prompts: ["...", "...", "..."], listen: "..." }
*/
CTD.registerActivity("standup", {
  name: "Project Stand-up",
  tagline: "Share where your project is and where you are stuck.",
  itemLabel: "Part",
  minutes: 15,
  mentor: {
    what: "Each student takes about 90 seconds to answer three questions about their project while everyone else listens and writes one question or suggestion in the chat. Use it at the start of a project session to decide what to work on together.",
    tips: [
      "Ask for a volunteer to go first, and let each speaker choose who goes next. Press \"Next person\" to restart the timer.",
      "Write down the \"stuck\" answers. They are a good list for Bug Clinic or a short Teach block later in the session.",
      "Keep it short. If one project needs a long discussion, move it to Bug Clinic.",
      "Students who have not started can still answer. Their next step is the most useful thing to say aloud."
    ]
  },
  items: (week) => [{ title: "Stand-up", data: week.standup || {} }],
  render(item) {
    const prompts = item.data.prompts || [
      "What did you finish since the last session?",
      "What will you work on next?",
      "Where are you stuck, or what are you unsure about?"
    ];
    const listen = item.data.listen || "Everyone else: write one question or one suggestion in the chat for each speaker.";
    return {
      html:
        '<h2 class="stage-title">Project stand-up</h2>' +
        '<p class="lede">Each person has about 90 seconds. Answer these three questions about your project.</p>' +
        '<ol class="standup-qs">' + prompts.map((q) => "<li>" + q + "</li>").join("") + "</ol>" +
        '<div class="box answer" data-step="1"><p>' + listen + "</p></div>",
      restart: "Next person",
      steps: [
        { say: "Who wants to go first? Unmute and answer the three questions. You have about 90 seconds.", timer: 90, timerLabel: "Speaking time" },
        { say: "Thank you! Listeners, write one question or suggestion in the chat. Then choose who goes next.", timer: 30, timerLabel: "Chat time" }
      ]
    };
  }
});
