/* Bug Clinic: a student brings their own bug, and the group debugs it with them. */
CTD.registerActivity("bugClinic", {
  name: "Bug Clinic",
  tagline: "Bring a bug from your assignment, and we will solve it together.",
  itemLabel: "Part",
  minutes: 25,
  mentor: {
    what: "A student volunteers a real bug or question from the assignment and shares their screen. The student keeps control of the keyboard while the group reads the error and suggests things to check. The second part is a submission checklist for students who are finished or nearly finished.",
    tips: [
      "Only the student with the bug types, and that includes you. Make suggestions, but do not take over.",
      "Students suggest things to check, such as \"What type is age?\" They do not give answers, such as \"Put int() on line 4.\"",
      "If nobody volunteers, ask everyone to open their own code and check it against the list of common problems.",
      "Press \"Next bug\" to start again with another student's bug."
    ]
  },
  items: (week) => [
    { title: "Bug Clinic", kind: "clinic", data: week.bugClinic },
    { title: "Ready to submit?", kind: "submit", data: week.bugClinic }
  ],
  render(item) {
    if (item.kind === "submit") return renderSubmitChecklist(item);

    const problems = item.data.commonProblems
      .map((s) => '<li><span class="tag">' + CTD.esc(s.tag) + "</span><span>" + s.q + "</span></li>")
      .join("");

    return {
      html:
        '<div class="split">' +
          '<div class="split-main">' +
            '<h2 class="stage-title">How Bug Clinic works</h2>' +
            '<ul class="norms">' +
              "<li>The person with the bug shares their screen and does <strong>all of the typing</strong>.</li>" +
              "<li>Everyone reads the error message together, from the bottom line up.</li>" +
              "<li>Everyone else suggests <strong>things to check</strong>. Suggest a place to look, not the answer.</li>" +
            "</ul>" +
            '<ol class="clinic-steps">' +
              '<li data-step="1"><strong>Expected and actual.</strong> What did you expect to happen? What happened instead?</li>' +
              '<li data-step="2"><strong>Read the clues.</strong> Where is the problem, what type is it, and why did it happen?</li>' +
              '<li data-step="3"><strong>Ideas to check.</strong> Each person suggests one idea in the chat.</li>' +
              '<li data-step="4"><strong>Try one idea.</strong> Change the code and run it again.</li>' +
              '<li data-step="5"><strong>Wrap up.</strong> If it is fixed, say what you learned. If it is not fixed, try the next idea.</li>' +
            "</ol>" +
          "</div>" +
          '<div class="split-side">' +
            '<div class="box" data-step="3"><h3>Common problems this week</h3><ul class="suspect-list">' + problems + "</ul></div>" +
            '<div class="box answer" data-step="5"><p>If there is no error message but the output is wrong, add a <code>print("DEBUG ...")</code> line after the line you are unsure about. Check the value and its <code>type()</code>.</p></div>' +
          "</div>" +
        "</div>",
      restart: "Next bug",
      steps: [
        { say: "Who has a bug or a question about the assignment? <strong>Raise your hand</strong> in Zoom. Every bug is worth looking at." },
        { say: "Share your screen. What did you <strong>expect</strong> to happen? What happened <strong>instead</strong>?" },
        { say: "If there is an error message, read it from the <strong>bottom line up</strong>. Where is the problem, what type is it, and why did it happen?" },
        { say: "Everyone else: write <strong>one thing to check</strong> in the chat. Suggest a place to look, not the answer." },
        { say: "Choose one idea, try it, and <strong>run your code again</strong>. What changed?" },
        { say: "Is it fixed? What will you check first next time? If it is not fixed, try the next idea, or press <strong>Next bug</strong> to help someone else." }
      ]
    };
  }
});

function renderSubmitChecklist(item) {
  const list = item.data.submitChecklist
    .map((c, i) => '<li><label class="check"><input type="checkbox" id="sc-' + i + '"><span>' + c + "</span></label></li>")
    .join("");
  return {
    html:
      '<h2 class="stage-title">Ready to submit?</h2>' +
      '<p class="lede">Open your own code. Go through this list one item at a time, and compare each item with what you wrote.</p>' +
      '<ul class="submit-list">' + list + "</ul>",
    steps: [
      { say: "Open your code and check each item on this list <strong>on your own</strong>. React with ✅ in Zoom when you finish.", timer: 180 },
      { say: "Did any item on the list make you change your code? Tell us in the chat. Other people may have missed the same thing." }
    ]
  };
}
