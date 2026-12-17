/* AI Code Review: judge AI-written code against the real requirements. */
CTD.registerActivity("aiReview", {
  name: "AI Code Review",
  tagline: "Decide whether code written by an AI meets the requirements.",
  itemLabel: "Review",
  minutes: 20,
  mentor: {
    what: "Students compare AI-written code with the assignment's real requirements. They vote on whether it is ready to submit, find the problems, and also name what the AI did well. Plan on 6 to 10 minutes for each review.",
    tips: [
      "Every example runs without an error. The goal is for students to see that working code can still miss the requirements.",
      "Ask students to point to line numbers, for example \"line 5 asks for the age.\" Precise feedback is an important code review skill.",
      "Do not skip the question about what the AI did well. The goal is to judge code fairly, and distrusting all AI code is not the goal.",
      "Use the live editor to test the code with the assignment's own example input.",
      "Extension: ask how students would rewrite the request to the AI so the first answer is closer to correct."
    ]
  },
  items: (week) => week.aiReview,
  render(item, ctx) {
    const pre = "ai-code-" + ctx.index;
    const n = item.issues.length;
    const firstIssue = 4;
    const strengthsStep = firstIssue + n;
    const followStep = strengthsStep + 1;

    return {
      html:
        '<div class="split split-wide-main">' +
          '<div class="split-main">' +
            '<p class="eyebrow">' + CTD.esc(item.section) + "</p>" +
            '<h2 class="stage-title">' + CTD.esc(item.title) + "</h2>" +
            '<div class="request"><div class="code-label"><span>Someone asked an AI</span></div><p>"' + CTD.esc(item.request) + '"</p></div>' +
            '<div data-step="1">' + CTD.code(item.code, { id: pre, lang: item.lang, label: "The code the AI wrote" }) + CTD.filesBlock(item.files) + "</div>" +
            '<div data-step="' + firstIssue + '">' + (CTD.isRunnable(item) ? CTD.editButton(pre, "Test this code in the live editor", item.testInput, item.files) : "") + "</div>" +
          "</div>" +
          '<div class="split-side">' +
            '<div class="box reqs"><h3>What the assignment requires</h3><ul class="checklist">' + item.requirements.map((r) => "<li>" + r + "</li>").join("") + "</ul></div>" +
            '<div data-step="1">' + CTD.terminal(item.sampleOutput, { label: "The AI's sample run" }) + "</div>" +
            '<div class="vote" data-step="2"><p class="vote-q">Is it ready to submit?</p><div class="vote-opts"><span><span aria-hidden="true">👍</span> Yes</span><span><span aria-hidden="true">👎</span> It needs changes</span></div></div>' +
            item.issues.map((iss, i) =>
              '<div class="box issue" data-step="' + (firstIssue + i) + '"><span class="issue-lines">Line' + (iss.lines.length > 1 ? "s " : " ") + iss.lines.join(", ") + "</span><h3>" + iss.title + "</h3><p>" + iss.detail + "</p></div>"
            ).join("") +
            '<div class="box answer" data-step="' + strengthsStep + '"><h3>What the AI did well</h3><ul>' + item.strengths.map((s) => "<li>" + s + "</li>").join("") + "</ul></div>" +
            '<div class="box" data-step="' + followStep + '"><p class="big-q">' + item.followUp + "</p></div>" +
          "</div>" +
        "</div>",
      steps: [
        { say: "Someone asked an AI for help with an assignment. Read <strong>what they asked</strong> and <strong>what the assignment requires</strong>." },
        { say: "Read the AI's code quietly. Check it against each requirement.", timer: 90 },
        { say: "Vote with a <strong>Zoom reaction</strong>: 👍 if it is ready to submit, or 👎 if it needs changes." },
        { say: "Which requirements does the code miss? Write your answers in the chat, and include <strong>line numbers</strong>." },
        ...item.issues.map((iss, i) => ({ say: "Problem " + (i + 1) + " of " + n + ": <strong>" + iss.title + "</strong>. Did we find this one?" })),
        { say: "What did the AI do <strong>well</strong>?" },
        { say: "Discuss this question together. Unmute or use the chat." }
      ],
      update(step) {
        let lines = [];
        if (step >= firstIssue && step < strengthsStep) lines = item.issues[step - firstIssue].lines;
        CTD.markLines(pre, lines);
      }
    };
  }
});
