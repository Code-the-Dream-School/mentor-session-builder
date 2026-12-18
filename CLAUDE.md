# Group Session Tools

Screen-shareable session tools for Code the Dream group mentors, published with GitHub Pages
from `main`. Read **MAINTAINING.md** before changing anything; it has the content format, the
checker, and how to publish. README.md is for mentors, so keep it short, course-neutral, and
free of maintainer detail.

Rules (details in MAINTAINING.md):

- All student-facing text follows `WRITING_STYLE.md`: complete sentences, literal language,
  full verb forms ("do not"), no "X is not Y. It is Z." Many students are English language learners.
- On-screen text speaks to students. Mentor guidance goes only in an activity's `mentor` block.
- Use only concepts taught by that week (see the comment at the top of each week file).
- Never invent output. Run `python3 tools/check_week.py <week file>` and fix every ERROR before
  publishing. Check `lang: "bash"` and `run: false` examples by hand.
- Never reproduce a graded "Read First" task's code, data, scenario, or answer in session content.
- No student roles or name-based features. Group membership changes week to week.
- Keep the design minimal. Accessibility (WCAG AA) comes before the brand kit.
- No build step: plain HTML, CSS, and JavaScript.
- Commit and push only when the user asks.
