/*
  Course registry
  ---------------
  Lists every course and which weeks have activity content.
  When you add a week file (content/<course-id>/week-NN.js), add it here too.
*/
CTD.registerCourses([
  {
    id: "python-intro",
    name: "Intro to Python",
    weeks: [
      { week: 1, title: "Python Basics" },
      { week: 2, title: "CLI and Professional Environment" },
      { week: 3, title: "Control Flow" },
      { week: 4, title: "Data Structures and Loops" },
      { week: 5, title: "Iteration and Algorithms" },
      { week: 6, title: "Functions and Scope" },
      { week: 7, title: "Text Data and Modules" },
      { week: 8, title: "Errors and Debugging" },
      { week: 9, title: "External Libraries and APIs" },
      { week: 10, title: "Final Project Part I" },
      { week: 11, title: "Final Project Part II" }
    ]
  }
]);
