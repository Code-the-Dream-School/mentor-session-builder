/*
  Python Intro — Week 3: Control Flow
  -----------------------------------
  Everything students see during this week's sessions lives in this file.
  MAINTAINING.md and week-01.js explain the fields and the rules.

  Rules for writing content (MAINTAINING.md has more detail):
  - Follow WRITING_STYLE.md. Most students are adults, and many are English
    language learners: use complete sentences, literal language, and full
    verb forms ("do not", not "don't") in explanations.
  - Only use Python that students have been taught by THIS week.
  - Run every snippet in real Python and paste the real output or traceback.
  - Write to students ("you"), because mentors share this screen.
  - Do not reuse the lesson's own examples. Students should apply ideas to new code.

  Git output (lang: "bash") was recorded from real commands (Git 2.50 on
  macOS) in a scratch repository, with the remote changed to
  github.com:your-username/python-intro-homework.git. Commit hashes are
  real for that run, but every student's hashes will be different.

  Taught by the end of Week 3: everything from Weeks 1 and 2, plus blocks
  and indentation (colon, 4 spaces), if / elif / else, nested conditionals
  and flattening them into elif chains, comparison operators in conditions,
  = versus ==, int(input()) for numeric comparisons, and / or / not with
  precedence (not, then and, then or) and parentheses, truthy and falsy
  values (0, "", None, []), .lower() to normalize input, and the Git
  workflow: git checkout main, git pull origin main, git checkout -b,
  git branch --show-current, git status (untracked, modified, staged),
  git add, git commit, git push, pull requests, merging, and syncing main.
  The assignment now opens with two graded "Read First" tasks in
  read_first.txt (predict, run, explain, and fix someone else's code):
  Task A is a grade chain that checks >= 80 before >= 90, so "A" never
  prints; Task B is if answer == "yes" or "y":, which is always True.
  Do not reproduce their code, data, scenario, or answers here. Branch
  order and "or" with a bare string are still taught below, with
  different code.
  NOT taught yet: loops (for, while), lists (beyond split), len(), indexing,
  the in operator, chained comparisons (0 <= x <= 12), functions (def),
  match, round(), try/except, merge conflicts.
*/
CTD.registerWeek({
  course: "python-intro",
  week: 3,
  title: "Control Flow",
  environment: "VS Code and the terminal",

  objectives: [
    "Write if, elif, and else statements that respond to different conditions",
    "Combine conditions with and, or, and not, and identify truthy and falsy values",
    "Predict which branch of an if/elif chain will run, and find logic bugs that do not cause an error message",
    "Build an interactive program that uses input() to make decisions",
    "Create a branch, commit your work, push it, and open a pull request on GitHub"
  ],

  beforeNextSession: [
    "If your Week 2 work is complete, merge your Week 2 pull request. Then run git checkout main and git pull origin main.",
    "Create an assignment-3 branch, and work in a week-3/assignment-3/ folder.",
    "Start with the two Read First tasks. Write your predictions, the real output, your explanations, and your fixes in read_first.txt.",
    "Finish the four warmups and the Day Planner (mini_project.py).",
    "Push your branch and open a pull request into main on your own fork.",
    "Record your 3 to 5 minute video reflection.",
    "Submit both links (the pull request and the video) in CTD Learns.",
    "If you are stuck, post your code and the full error message in your class discussion channel on Slack."
  ],

  // ------------------------------------------------------------------
  // SUGGESTED PLANS (60 minutes, in 5-minute steps). Block ids: checkin, teach-<section id>,
  // predict, errorDetective, aiReview, bugClinic, wrapup.
  // early = Wed/Thu, mid = Fri–Sun, late = Mon/Tue
  // ------------------------------------------------------------------
  plans: {
    early: [
      ["checkin", 5], ["teach-if", 10], ["predict", 10], ["teach-order", 10],
      ["teach-boolean", 10], ["errorDetective", 10], ["wrapup", 5]
    ],
    mid: [
      ["checkin", 5], ["teach-scripts", 10], ["teach-git", 10],
      ["aiReview", 15], ["bugClinic", 15], ["wrapup", 5]
    ],
    late: [
      ["checkin", 5], ["teach-git", 10], ["bugClinic", 35], ["wrapup", 10]
    ]
  },

  // ------------------------------------------------------------------
  // TEACH: concept slides. Each section can be its own block in the plan.
  // code = starter code for the live editor (every snippet was run in Python 3.12)
  // ------------------------------------------------------------------
  slides: [
    {
      id: "if",
      title: "if, elif, and else",
      slides: [
        {
          title: "Blocks and indentation",
          points: [
            "An <code>if</code> statement runs a group of lines only when a condition is <code>True</code>.",
            "The <code>if</code> line ends with a colon <code>:</code>. The lines under it are indented by <strong>4 spaces</strong>. Together, these indented lines are a <strong>block</strong>.",
            "The block ends at the first line that is not indented. Do not mix tabs and spaces."
          ],
          code: 'battery = 15\n\nif battery < 20:\n    print("Low battery.")\n    print("Plug in your phone.")\nprint("Check complete.")',
          ask: "Change <code>battery</code> to 80 and run the code. Which line still prints? Why?",
          answer: "Only \"Check complete.\" prints. Line 6 is not indented, so it is outside the block and always runs."
        },
        {
          title: "if and else",
          points: [
            "<code>else</code> runs when the <code>if</code> condition is <code>False</code>.",
            "Python runs <strong>exactly one</strong> of the two blocks: the <code>if</code> block or the <code>else</code> block.",
            "<code>else</code> has no condition. It ends with a colon."
          ],
          code: 'tickets_left = 3\nwanted = 5\n\nif wanted <= tickets_left:\n    print("Your tickets are reserved.")\nelse:\n    print(f"Sorry, only {tickets_left} tickets are left.")\nprint("Thank you for visiting.")',
          ask: "Change <code>wanted</code> so that the <code>if</code> block runs. Which values work?",
          answer: "Any number that is 3 or less works, because the condition is <code>wanted &lt;= 3</code>. For example, <code>wanted = 3</code> prints \"Your tickets are reserved.\""
        },
        {
          title: "Many choices with elif",
          points: [
            "<code>elif</code> means \"else if\". It checks another condition when the conditions above it were <code>False</code>.",
            "Python checks the conditions from top to bottom. <strong>The first true condition wins</strong>, and Python skips the rest.",
            "The final <code>else</code> catches every case that no condition matched."
          ],
          code: 'wind = 28\n\nif wind >= 40:\n    print("Stay inside. The wind is dangerous.")\nelif wind >= 25:\n    print("It is very windy. Be careful outside.")\nelif wind >= 10:\n    print("There is a light breeze.")\nelse:\n    print("The air is calm.")',
          ask: "<code>wind = 28</code> is also greater than 10. Why does \"There is a light breeze.\" not print?",
          answer: "Line 5 is the first true condition, so Python runs its block and skips the rest of the chain. Only one block in an if/elif/else chain runs."
        },
        {
          title: "= assigns, == compares",
          points: [
            "One equal sign <code>=</code> <strong>assigns</strong> a value to a variable.",
            "Two equal signs <code>==</code> <strong>compare</strong> two values and give <code>True</code> or <code>False</code>.",
            "A condition needs a comparison, so it uses <code>==</code>."
          ],
          code: 'city = input("Which city are you flying to? ")\n\nif city = "Lima":\n    print("Your flight leaves from Gate 12.")',
          inputs: "Lima",
          ask: "Run the code. Python shows a <code>SyntaxError</code>. Read the last line. What does Python suggest?",
          answer: "Python asks: \"Maybe you meant '==' ... instead of '='?\" Change line 3 to <code>if city == \"Lima\":</code>, and the code works."
        },
        {
          title: "Convert input before you compare numbers",
          points: [
            "<code>input()</code> always returns a string.",
            "To compare a number with <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, or <code>&gt;=</code>, convert the input first with <code>int()</code> or <code>float()</code>.",
            "You can convert on the same line: <code>int(input(\"...\"))</code>."
          ],
          code: 'tickets_left = 3\nwanted = int(input("How many tickets do you want? "))\n\nif wanted <= tickets_left:\n    print("Your tickets are reserved.")\nelse:\n    print("Sorry, there are not enough tickets.")',
          inputs: "2",
          ask: "Remove <code>int(</code> and the last <code>)</code> on line 2, and run the code. What happens?",
          answer: "Python raises <code>TypeError: '&lt;=' not supported between instances of 'str' and 'int'</code>. Python cannot compare the text \"2\" with the number 3."
        }
      ]
    },
    {
      id: "order",
      title: "Branch order and ranges",
      slides: [
        {
          title: "The order of conditions matters",
          points: [
            "The first true condition wins, so a general condition can hide a narrower one below it.",
            "Put the <strong>narrowest</strong> or <strong>highest</strong> check first. Then move to the more general checks."
          ],
          code: 'steps = 12000\n\nif steps >= 5000:\n    print("Good job! You reached 5,000 steps.")\nelif steps >= 10000:\n    print("Amazing! You reached 10,000 steps.")\nelse:\n    print("Keep moving!")',
          ask: "Run the code with 12000 steps. Which message should it print? Fix the order.",
          answer: "It should print the 10,000 message. 12000 is also at least 5000, so line 3 wins first. Swap the two checks: test <code>steps &gt;= 10000</code> first, and then <code>steps &gt;= 5000</code>."
        },
        {
          title: "Check a range with and",
          points: [
            "<code>and</code> is <code>True</code> only when the conditions on both sides are <code>True</code>.",
            "To check whether a number is between two values, compare it twice and join the comparisons with <code>and</code>.",
            "Test the <strong>boundaries</strong>: the smallest and largest values in the range, and the values just outside it."
          ],
          code: 'temp = 21\n\nif temp >= 18 and temp <= 24:\n    print("The room is comfortable.")\nelse:\n    print("Change the thermostat.")',
          ask: "Which values of <code>temp</code> should you test to be sure that the range is correct?",
          answer: "Test 17, 18, 24, and 25. 18 and 24 are inside the range, and 17 and 25 are just outside it."
        },
        {
          title: "Nested if statements",
          points: [
            "You can put an <code>if</code> statement inside another <code>if</code> block. This is called a <strong>nested</strong> conditional.",
            "Each level adds 4 more spaces of indentation.",
            "You can often rewrite nested code as one flat <code>if</code>/<code>elif</code>/<code>else</code> chain, which is easier to read."
          ],
          code: 'has_ticket = True\nage = 10\n\nif has_ticket:\n    if age < 12:\n        print("Enjoy the movie! Your popcorn is free.")\n    else:\n        print("Enjoy the movie!")\nelse:\n    print("Please buy a ticket first.")',
          ask: "Rewrite this code as one flat chain with <code>if</code>, <code>elif</code>, <code>elif</code>, and <code>else</code>. What is the first condition?",
          answer: "Start with <code>if not has_ticket:</code> to print \"Please buy a ticket first.\" Then use <code>elif age &lt; 12:</code> for the free popcorn, and <code>else:</code> for \"Enjoy the movie!\""
        },
        {
          title: "Separate decisions need separate blocks",
          points: [
            "One <code>if</code>/<code>elif</code>/<code>else</code> chain prints <strong>one</strong> result.",
            "When a program makes two decisions that do not depend on each other, write two separate <code>if</code> blocks.",
            "The second block starts with a new <code>if</code>, so Python checks it no matter what the first block did."
          ],
          code: 'total = 62\nis_gift = True\n\nif total >= 50:\n    print("Shipping: free")\nelse:\n    print("Shipping: $5.99")\n\nif is_gift:\n    print("Gift wrap: yes")\nelse:\n    print("Gift wrap: no")',
          ask: "What would happen if line 9 said <code>elif is_gift:</code> instead of <code>if is_gift:</code>?",
          answer: "Python would raise a <code>SyntaxError</code>, because the <code>elif</code> would come after an <code>else</code>. If you join the two decisions into one chain, only one line prints. Two separate blocks print two lines."
        }
      ]
    },
    {
      id: "boolean",
      title: "and, or, and not",
      slides: [
        {
          title: "Three logical operators",
          table: {
            head: ["Operator", "Result", "Example", "Result of the example"],
            rows: [
              ["<code>and</code>", "<code>True</code> only if both sides are True", "<code>True and False</code>", "<code>False</code>"],
              ["<code>or</code>", "<code>True</code> if at least one side is True", "<code>True or False</code>", "<code>True</code>"],
              ["<code>not</code>", "Reverses the value", "<code>not False</code>", "<code>True</code>"]
            ]
          },
          code: 'has_ticket = True\nhas_id = False\n\nprint(has_ticket and has_id)\nprint(has_ticket or has_id)\nprint(not has_id)',
          ask: "Change <code>has_id</code> to <code>True</code>. Which lines print something different?",
          answer: "Lines 4 and 6 change. Line 4 becomes <code>True</code>, because both sides are now True. Line 6 becomes <code>False</code>."
        },
        {
          title: "Use and and or in a condition",
          points: [
            "Write a complete comparison on <strong>each side</strong> of <code>and</code> or <code>or</code>.",
            "<code>weather == \"snowy\" or temp &lt; 5</code> is correct. <code>weather == \"snowy\" or \"icy\"</code> does not work the way it reads in English."
          ],
          code: 'weather = input("Weather (sunny, rainy, or snowy): ").lower()\ntemp = int(input("Temperature in Celsius: "))\n\nif weather == "snowy" or temp < 5:\n    print("Take the bus today.")\nelse:\n    print("You can walk today.")',
          inputs: "sunny\n3",
          ask: "It is sunny, but the program says to take the bus. Why? Which input would make it say \"You can walk today.\"?",
          answer: "<code>temp &lt; 5</code> is True, and <code>or</code> needs only one True side. For the walking message, both sides must be False, for example \"sunny\" and 15."
        },
        {
          title: "Precedence: not, then and, then or",
          points: [
            "When one expression has several logical operators, Python does <code>not</code> first, then <code>and</code>, and then <code>or</code>.",
            "This order is called <strong>precedence</strong>.",
            "Parentheses change the order. Use them to make your code clear, even when they are not required."
          ],
          code: 'print(False and True or True)\nprint(False and (True or True))\nprint(not True or True)',
          ask: "Lines 1 and 2 use the same values. Why are the results different?",
          answer: "On line 1, <code>and</code> runs first: <code>False and True</code> is False, and <code>False or True</code> is True. On line 2, the parentheses run first: <code>True or True</code> is True, and <code>False and True</code> is False."
        },
        {
          title: "Truthy and falsy values",
          points: [
            "A condition does not need to be exactly <code>True</code> or <code>False</code>. Python can test any value.",
            "<strong>Falsy</strong> values act like <code>False</code>: <code>0</code>, <code>0.0</code>, an empty string <code>\"\"</code>, and <code>None</code>. An empty list <code>[]</code> is also falsy. You will learn about lists in Week 4.",
            "All other values are <strong>truthy</strong>. They act like <code>True</code>."
          ],
          code: 'points = 0\nnickname = "Sunny"\n\nif points:\n    print(f"You have {points} points.")\nelse:\n    print("You have no points yet.")\n\nif nickname:\n    print(f"Hello, {nickname}!")\nelse:\n    print("Hello, guest!")',
          ask: "Change <code>nickname</code> to an empty string <code>\"\"</code>. What prints now? Then change <code>points</code> to 25.",
          answer: "With an empty nickname, the program prints \"Hello, guest!\", because <code>\"\"</code> is falsy. With 25 points, it prints \"You have 25 points.\", because every number except 0 is truthy."
        }
      ]
    },
    {
      id: "scripts",
      title: "Programs that respond to the user",
      slides: [
        {
          title: "Normalize the input with .lower()",
          points: [
            "Users type in different ways: \"Premium\", \"PREMIUM\", or \"premium\". To Python, these are three different strings.",
            "<strong>Normalize</strong> the input before you compare it. <code>.lower()</code> changes all letters to lowercase.",
            "Then compare the input with a lowercase value, such as <code>\"premium\"</code>. <code>.strip()</code> also removes extra spaces."
          ],
          code: 'plan = input("Which plan do you want? (basic/premium) ")\n\nif plan == "premium":\n    print("The premium plan costs $12 a month.")\nelse:\n    print("The basic plan costs $5 a month.")',
          inputs: "Premium",
          ask: "The user typed \"Premium\", but the program printed the basic price. Change line 1 so that \"Premium\" and \"PREMIUM\" both work.",
          answer: "Add <code>.lower()</code> to the end of line 1: <code>input(\"Which plan do you want? (basic/premium) \").lower()</code>. Now \"Premium\" becomes \"premium\", and the comparison is True."
        },
        {
          title: "Decide with two inputs",
          points: [
            "Use <code>and</code> to check two inputs in one condition. Each branch handles one combination.",
            "Two drinks and two sizes make 2 × 2 = 4 combinations, so the chain has 4 branches and a fallback."
          ],
          code: 'drink = input("Coffee or tea? ").lower()\nsize = input("Small or large? ").lower()\n\nif drink == "coffee" and size == "small":\n    print("Price: $2.50")\nelif drink == "coffee" and size == "large":\n    print("Price: $3.25")\nelif drink == "tea" and size == "small":\n    print("Price: $2.00")\nelif drink == "tea" and size == "large":\n    print("Price: $2.75")\nelse:\n    print("Sorry, I do not recognize that order.")',
          inputs: "Tea\nLARGE",
          ask: "The user typed \"Tea\" and \"LARGE\". Why does the program still find the right price?",
          answer: "Lines 1 and 2 use <code>.lower()</code>, so the values become \"tea\" and \"large\". Then line 10 is the first true condition."
        },
        {
          title: "A friendly fallback",
          points: [
            "Users sometimes type something that your program does not expect.",
            "The final <code>else</code> is a <strong>fallback</strong>. It catches every input that no condition matched.",
            "A good fallback message tells the user what went wrong and what to type instead."
          ],
          code: 'size = input("Shirt size (S, M, or L)? ").upper()\n\nif size == "S":\n    print("Small shirts are on shelf 1.")\nelif size == "M":\n    print("Medium shirts are on shelf 2.")\nelif size == "L":\n    print("Large shirts are on shelf 3.")\nelse:\n    print(f"Sorry, we do not have size {size}. Choose S, M, or L.")',
          inputs: "XL",
          ask: "Delete the <code>else</code> block (lines 9 and 10) and run the code again with XL. What does the user see?",
          answer: "The user sees only the question and no answer. No condition is True, so nothing prints. The fallback makes sure that every input gets a reply."
        },
        {
          title: "This week's assignment",
          points: [
            "Do all of your work on the <code>assignment-3</code> branch, inside <code>week-3/assignment-3/</code>.",
            "Start with the two Read First tasks. You read someone else's code, predict what it prints, run it, explain the result, and fix it. Your explanations and fixes are graded, and your predictions are not.",
            "Test every branch. For each file, choose inputs that reach each block, including the boundary values."
          ],
          table: {
            head: ["File", "What it does"],
            rows: [
              ["<code>read_first.txt</code>", "Your answers to Read First Task A and Task B: predictions, real output, explanations, and fixes"],
              ["<code>warmup1.py</code>", "Turns a score that you type into the code into a letter grade, with <code>if</code>/<code>elif</code>/<code>else</code>"],
              ["<code>warmup2.py</code>", "Asks for an age and prints Child, Teen, Adult, or Senior, using <code>and</code> for the ranges"],
              ["<code>warmup3.py</code>", "Prints three given boolean expressions, with a comment on each line that explains the result"],
              ["<code>warmup4.py</code>", "Asks for a number and prints its sign and whether it is even or odd, with two separate blocks"],
              ["<code>mini_project.py</code>", "The Day Planner: a day and a time of day give at least 9 different suggestions, with <code>.lower()</code> and a fallback"]
            ]
          },
          ask: "Which warmup needs two separate <code>if</code> blocks instead of one chain?",
          answer: "Warmup 4. The sign (positive, negative, or zero) and the parity (even or odd) are two separate decisions, so the program prints two lines."
        }
      ]
    },
    {
      id: "git",
      title: "The Git workflow",
      slides: [
        {
          title: "Start each assignment on a new branch",
          points: [
            "<code>main</code> is the stable copy of your project. Do each assignment on its own <strong>branch</strong>, and merge it into <code>main</code> after review.",
            "<code>git checkout main</code> switches to <code>main</code>. <code>git pull origin main</code> copies the new commits from your fork on GitHub, such as last week's merged pull request.",
            "<code>git checkout -b assignment-3</code> creates the new branch and switches to it. <code>git branch --show-current</code> shows the branch you are on."
          ],
          lang: "bash",
          code: "git checkout main\ngit pull origin main\ngit checkout -b assignment-3\ngit branch --show-current",
          output: "Switched to branch 'main'\nYour branch is up to date with 'origin/main'.\nFrom github.com:your-username/python-intro-homework\n * branch            main       -> FETCH_HEAD\n   99e92af..4482122  main       -> origin/main\nUpdating 99e92af..4482122\nFast-forward\n week-2/assignment-2/warmup1.py | 1 +\n week-2/assignment-2/warmup2.py | 1 +\n 2 files changed, 2 insertions(+)\n create mode 100644 week-2/assignment-2/warmup1.py\n create mode 100644 week-2/assignment-2/warmup2.py\nSwitched to a new branch 'assignment-3'\nassignment-3",
          ask: "Why does <code>git pull</code> show the Week 2 files?",
          answer: "You merged the Week 2 pull request on GitHub, so your fork's <code>main</code> had new commits. <code>git pull origin main</code> copied them to your computer. If nothing is new, Git says \"Already up to date.\""
        },
        {
          title: "The three states in git status",
          table: {
            head: ["State", "What it means", "In the output below"],
            rows: [
              ["<strong>Untracked</strong>", "Git sees a new file, but nobody asked Git to track it.", "<code>warmup2.py</code>"],
              ["<strong>Modified</strong> (not staged)", "Git tracks the file, and it changed. The change is not in the next commit yet.", "<code>hello.py</code>"],
              ["<strong>Staged</strong>", "The change is ready for the next commit. <code>git add</code> stages a change.", "<code>warmup1.py</code>"]
            ]
          },
          lang: "bash",
          code: "git status",
          output: "On branch assignment-3\nChanges to be committed:\n  (use \"git restore --staged <file>...\" to unstage)\n\tnew file:   week-3/assignment-3/warmup1.py\n\nChanges not staged for commit:\n  (use \"git add <file>...\" to update what will be committed)\n  (use \"git restore <file>...\" to discard changes in working directory)\n\tmodified:   hello.py\n\nUntracked files:\n  (use \"git add <file>...\" to include in what will be committed)\n\tweek-3/assignment-3/warmup2.py",
          ask: "If you run <code>git commit</code> now, which file goes into the commit?",
          answer: "Only <code>warmup1.py</code>, because it is the only staged file. Run <code>git add .</code> first to stage all three changes."
        },
        {
          title: "Add, commit, and push",
          points: [
            "<code>git add .</code> stages all of your changes. The dot means \"this folder and everything inside it\".",
            "<code>git commit -m \"...\"</code> saves a snapshot in your <strong>local</strong> history. Describe what changed and why.",
            "<code>git push origin assignment-3</code> sends your branch to your fork on GitHub. You can repeat add, commit, and push as often as you like."
          ],
          lang: "bash",
          code: 'git add .\ngit commit -m "Add letter grade and age category warmups"\ngit push origin assignment-3',
          output: "[assignment-3 6139035] Add letter grade and age category warmups\n 3 files changed, 3 insertions(+), 1 deletion(-)\n create mode 100644 week-3/assignment-3/warmup1.py\n create mode 100644 week-3/assignment-3/warmup2.py\nEnumerating objects: 10, done.\nCounting objects: 100% (10/10), done.\nDelta compression using up to 8 threads\nCompressing objects: 100% (4/4), done.\nWriting objects: 100% (7/7), 626 bytes | 626.00 KiB/s, done.\nTotal 7 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)\nTo github.com:your-username/python-intro-homework.git\n * [new branch]      assignment-3 -> assignment-3",
          ask: "You ran <code>git commit</code>, but not <code>git push</code>. Can your mentor see your work on GitHub?",
          answer: "No. A commit is saved only on your computer. <code>git push</code> sends it to GitHub."
        },
        {
          title: "Open, submit, merge, and sync",
          steps: [
            "On your fork's page on GitHub, click <strong>Compare &amp; pull request</strong>.",
            "Check the base repository. It must be <code>your-username/python-intro-homework</code>, with the branch <code>main</code>. Change it if it shows <code>Code-the-Dream-School</code>.",
            "Click <strong>Create pull request</strong>. Copy the link from the address bar. It ends with <code>/pull/</code> and a number. This link is <strong>URL1</strong>.",
            "If your work needs changes, fix them on the same branch, and then add, commit, and push again. The open pull request updates by itself, so submit the same link.",
            "When your work is approved, click <strong>Merge pull request</strong> on GitHub. Then run <code>git checkout main</code> and <code>git pull origin main</code> on your computer."
          ],
          ask: "Which link do you submit: <code>github.com/your-username/python-intro-homework</code> or <code>github.com/your-username/python-intro-homework/pull/2</code>?",
          answer: "Submit the pull request link, which ends with <code>/pull/2</code>. The first link is only your repository's home page."
        },
        {
          title: "When Git shows an unexpected message",
          table: {
            head: ["Message or problem", "What it means", "What to do"],
            rows: [
              ["<code>nothing to commit, working tree clean</code>", "No changes since your last commit", "Save your files in VS Code, and check that you edited the right file."],
              ["<code>has no upstream branch</code>", "This branch is not on GitHub yet", "Run <code>git push origin assignment-3</code>."],
              ["<code>Your branch is behind 'origin/main'</code>", "GitHub has commits that your computer does not have", "Run <code>git pull origin main</code>."],
              ["You committed on <code>main</code> by mistake", "You forgot to create the branch first", "Run <code>git checkout -b assignment-3</code>. The new branch keeps your commits."]
            ]
          },
          lang: "bash",
          code: "git push",
          output: "fatal: The current branch assignment-3 has no upstream branch.\nTo push the current branch and set the remote as upstream, use\n\n    git push --set-upstream origin assignment-3\n\nTo have this happen automatically for branches without a tracking\nupstream, see 'push.autoSetupRemote' in 'git help config'.",
          ask: "Git suggests <code>git push --set-upstream origin assignment-3</code>. Does <code>git push origin assignment-3</code> also work?",
          answer: "Yes. Both commands send the branch to your fork. The command with <code>--set-upstream</code> also remembers the connection, so a plain <code>git push</code> works next time."
        }
      ]
    }
  ],

  // ------------------------------------------------------------------
  // PREDICT-THEN-CHECK
  // code:   the snippet students read before running anything
  // input:  optional, what the user types when input() runs
  // output: the real output, exactly as Python prints it
  // ------------------------------------------------------------------
  predict: [
    {
      title: "Reward levels",
      concept: "Branch order",
      code: 'points = 1200\n\nif points >= 500:\n    print("Silver member")\nelif points >= 1000:\n    print("Gold member")\nelse:\n    print("Basic member")',
      output: "Silver member",
      explain: [
        "Python checks the conditions from top to bottom. <code>1200 &gt;= 500</code> is True, so line 4 runs.",
        "After one branch runs, Python skips the rest of the chain. It never checks <code>points &gt;= 1000</code>.",
        "To fix it, check the higher level first: <code>if points &gt;= 1000</code>, then <code>elif points &gt;= 500</code>."
      ]
    },
    {
      title: "Hot and warm",
      concept: "if and if versus elif",
      code: 'temp = 35\n\nif temp > 30:\n    print("It is hot.")\nif temp > 20:\n    print("It is warm.")\nelse:\n    print("It is cold.")',
      output: "It is hot.\nIt is warm.",
      explain: [
        "Line 5 starts with <code>if</code>, not <code>elif</code>. It starts a <strong>new</strong>, separate block.",
        "Python checks both <code>if</code> statements, and both conditions are True, so two lines print.",
        "The <code>else</code> belongs only to the second <code>if</code>."
      ]
    },
    {
      title: "Guess the half",
      concept: "Comparing strings instead of numbers",
      code: 'guess = input("Guess a number from 1 to 100: ")\n\nif guess > "50":\n    print("Your guess is in the top half.")\nelse:\n    print("Your guess is in the bottom half.")',
      input: "100",
      output: "Guess a number from 1 to 100: 100\nYour guess is in the bottom half.",
      explain: [
        "<code>guess</code> is the string <code>\"100\"</code>, and <code>\"50\"</code> is also a string.",
        "Python compares strings one character at a time, like words in a dictionary. The character <code>\"1\"</code> comes before <code>\"5\"</code>, so <code>\"100\" &gt; \"50\"</code> is False.",
        "Python does not raise an error, so this bug is easy to miss. Use <code>int(input(...))</code> and compare with the number <code>50</code>."
      ]
    },
    {
      title: "Red or blue?",
      concept: "or needs a full comparison on each side",
      code: 'color = "green"\n\nif color == "red" or "blue":\n    print("You picked red or blue.")\nelse:\n    print("You picked another color.")',
      output: "You picked red or blue.",
      explain: [
        "Python reads line 3 as <code>(color == \"red\") or (\"blue\")</code>.",
        "<code>color == \"red\"</code> is False, but <code>\"blue\"</code> is a non-empty string, so it is <strong>truthy</strong>. The whole condition is True for every color.",
        "Write a full comparison on each side: <code>color == \"red\" or color == \"blue\"</code>."
      ]
    },
    {
      title: "Which one runs first?",
      concept: "Precedence",
      code: 'print(False and False or True)\nprint(False and (False or True))\nprint(True and not False)',
      output: "True\nFalse\nTrue",
      explain: [
        "Line 1: <code>and</code> runs before <code>or</code>. <code>False and False</code> is False, and <code>False or True</code> is True.",
        "Line 2: the parentheses run first. <code>False or True</code> is True, and <code>False and True</code> is False.",
        "Line 3: <code>not</code> runs first. <code>not False</code> is True, and <code>True and True</code> is True."
      ]
    },
    {
      title: "Cat or cat?",
      concept: "Normalizing input",
      code: 'pet = input("Do you have a cat or a dog? ")\n\nif pet == "cat":\n    print("Cats like to sleep in the sun.")\nelse:\n    print("Dogs like to go for walks.")',
      input: "Cat",
      output: "Do you have a cat or a dog? Cat\nDogs like to go for walks.",
      explain: [
        "The user typed <code>\"Cat\"</code> with a capital C. <code>\"Cat\" == \"cat\"</code> is False, because uppercase and lowercase letters are different characters.",
        "Add <code>.lower()</code> after <code>input(...)</code> on line 1. Then \"Cat\", \"CAT\", and \"cat\" all become \"cat\"."
      ]
    },
    {
      title: "Zero or \"0\"",
      concept: "Truthy and falsy values",
      code: 'count = 0\ncode = "0"\n\nif count:\n    print("count is truthy")\nelse:\n    print("count is falsy")\n\nif code:\n    print("code is truthy")\nelse:\n    print("code is falsy")',
      output: "count is falsy\ncode is truthy",
      explain: [
        "The number <code>0</code> is falsy.",
        "<code>\"0\"</code> is a string with one character in it. Only the empty string <code>\"\"</code> is falsy, so <code>\"0\"</code> is truthy.",
        "This matters for <code>input()</code>: if the user types 0, the result is the string <code>\"0\"</code>, which is truthy."
      ]
    }
  ],

  // ------------------------------------------------------------------
  // ERROR DETECTIVE
  // traceback: real Python 3.12 output (file renamed to main.py)
  // lang: "bash" case was run with real Git in a scratch repository.
  // ------------------------------------------------------------------
  errorDetective: [
    {
      title: "The PIN check",
      code: 'pin = input("Enter your PIN: ")\n\nif pin = "4821":\n    print("Access granted.")\nelse:\n    print("Wrong PIN.")',
      input: "4821",
      traceback: '  File "main.py", line 3\n    if pin = "4821":\n       ^^^^^^^^^^^^\nSyntaxError: invalid syntax. Maybe you meant \'==\' or \':=\' instead of \'=\'?',
      where: 3,
      what: "SyntaxError",
      why: "A single <code>=</code> assigns a value. A condition must compare two values, so it needs <code>==</code>.",
      fix: 'pin = input("Enter your PIN: ")\n\nif pin == "4821":\n    print("Access granted.")\nelse:\n    print("Wrong PIN.")',
      fixInput: "4821",
      takeaway: "Python's suggestion is correct here. You can ignore <code>:=</code>, which is an advanced operator. Read every <code>if</code> line aloud: \"if pin <strong>equals</strong> 4821\" needs <code>==</code>."
    },
    {
      title: "Ticket prices",
      code: 'age = int(input("Age: "))\n\nif age < 13:\n    print("Child ticket: $6")\nelse age >= 65:\n    print("Senior ticket: $7")',
      input: "70",
      traceback: '  File "main.py", line 5\n    else age >= 65:\n         ^^^\nSyntaxError: expected \':\'',
      where: 5,
      what: "SyntaxError",
      why: "This message is confusing, because line 5 already has a colon. <code>else</code> cannot have a condition, so Python expected the colon right after the word <code>else</code>. A branch with a condition needs <code>elif</code>.",
      fix: 'age = int(input("Age: "))\n\nif age < 13:\n    print("Child ticket: $6")\nelif age >= 65:\n    print("Senior ticket: $7")\nelse:\n    print("Adult ticket: $10")',
      fixInput: "70",
      takeaway: "When the message does not make sense, look at the <code>^</code> marker. It points to <code>age</code>, the first word that Python did not expect after <code>else</code>."
    },
    {
      title: "Overtime",
      code: 'hours = float(input("Hours worked this week: "))\n\nif hours > 40:\nprint("You worked overtime.")\nelse:\n    print("No overtime this week.")',
      input: "45",
      traceback: '  File "main.py", line 4\n    print("You worked overtime.")\n    ^^^^^\nIndentationError: expected an indented block after \'if\' statement on line 3',
      where: 4,
      what: "IndentationError",
      why: "Every line that ends with a colon needs an indented block under it. Line 4 is not indented, so the <code>if</code> on line 3 has no block.",
      fix: 'hours = float(input("Hours worked this week: "))\n\nif hours > 40:\n    print("You worked overtime.")\nelse:\n    print("No overtime this week.")',
      fixInput: "45",
      takeaway: "This message names two lines: line 4, where the block is missing, and line 3, the <code>if</code> that needs it. Indent with 4 spaces."
    },
    {
      title: "Speed check",
      code: 'speed = input("Your speed in mph: ")\n\nif speed > 65:\n    print("Slow down!")\nelse:\n    print("Your speed is fine.")',
      input: "72",
      traceback: 'Traceback (most recent call last):\n  File "main.py", line 3, in <module>\n    if speed > 65:\n       ^^^^^^^^^^\nTypeError: \'>\' not supported between instances of \'str\' and \'int\'',
      where: 3,
      what: "TypeError",
      why: "<code>speed</code> is the string <code>\"72\"</code>, because <code>input()</code> always returns a string. Python cannot use <code>&gt;</code> to compare a string with the number 65. \"Instances of 'str' and 'int'\" means \"a string and an integer\".",
      fix: 'speed = int(input("Your speed in mph: "))\n\nif speed > 65:\n    print("Slow down!")\nelse:\n    print("Your speed is fine.")',
      fixInput: "72",
      takeaway: "The error is on line 3, but the fix is on line 1. The line in the error message shows where Python noticed the problem, and the cause can be earlier."
    },
    {
      title: "The discount",
      silent: true,
      code: 'total = float(input("Order total: $"))\n\nif total >= 50:\n    print("You get 5% off.")\nelif total >= 100:\n    print("You get 10% off.")\nelse:\n    print("Spend $50 or more to get a discount.")',
      input: "150",
      traceback: "Order total: $150\nYou get 5% off.",
      expected: "An order of $150 is at least $100, so it should get 10% off.",
      where: 3,
      what: "No error, but the wrong branch runs",
      why: "<code>150 &gt;= 50</code> is True, so line 3 wins first. Python skips the rest of the chain, so it never reaches the 10% branch on line 5. That branch can never run.",
      fix: 'total = float(input("Order total: $"))\n\nif total >= 100:\n    print("You get 10% off.")\nelif total >= 50:\n    print("You get 5% off.")\nelse:\n    print("Spend $50 or more to get a discount.")',
      fixInput: "150",
      takeaway: "Test a value for every branch, for example 20, 75, and 150. If one branch never runs, check the order of your conditions."
    },
    {
      title: "Meal ideas",
      silent: true,
      code: 'meal = input("Breakfast, lunch, or dinner? ")\n\nif meal == "breakfast":\n    print("Try oatmeal with fruit.")\nelif meal == "lunch":\n    print("Try a bean salad.")\nelif meal == "dinner":\n    print("Try vegetable soup.")\nelse:\n    print("Sorry, I do not recognize that meal.")',
      input: "Lunch",
      traceback: "Breakfast, lunch, or dinner? Lunch\nSorry, I do not recognize that meal.",
      expected: "\"Lunch\" is a real meal, so the program should suggest a bean salad.",
      where: 1,
      what: "No error, but the fallback runs",
      why: "The user typed \"Lunch\" with a capital L. <code>\"Lunch\" == \"lunch\"</code> is False, so no condition matches, and the <code>else</code> block runs. The program never normalizes the input.",
      fix: 'meal = input("Breakfast, lunch, or dinner? ").lower()\n\nif meal == "breakfast":\n    print("Try oatmeal with fruit.")\nelif meal == "lunch":\n    print("Try a bean salad.")\nelif meal == "dinner":\n    print("Try vegetable soup.")\nelse:\n    print("Sorry, I do not recognize that meal.")',
      fixInput: "Lunch",
      takeaway: "Add <code>.lower()</code> where you collect the input, and compare with lowercase values. Test your program with capital letters too."
    },
    {
      title: "The first push",
      lang: "bash",
      code: 'git checkout -b assignment-3\ngit add .\ngit commit -m "Add warmup1 letter grades"\ngit push',
      traceback: "fatal: The current branch assignment-3 has no upstream branch.\nTo push the current branch and set the remote as upstream, use\n\n    git push --set-upstream origin assignment-3\n\nTo have this happen automatically for branches without a tracking\nupstream, see 'push.autoSetupRemote' in 'git help config'.",
      where: 4,
      what: "fatal: no upstream branch",
      why: "The branch <code>assignment-3</code> exists only on your computer. A plain <code>git push</code> does not know where to send it, because the branch is not on GitHub yet. \"Upstream\" means the matching branch on GitHub.",
      fix: 'git checkout -b assignment-3\ngit add .\ngit commit -m "Add warmup1 letter grades"\ngit push origin assignment-3',
      takeaway: "Git messages often include the command that fixes the problem. Always push with the remote and the branch name: <code>git push origin assignment-3</code>."
    }
  ],

  // ------------------------------------------------------------------
  // AI CODE REVIEW
  // Every example runs without an error but misses real assignment requirements.
  // ------------------------------------------------------------------
  aiReview: [
    {
      title: "The Day Planner",
      section: "Mini-project",
      request: "Write a Python program that asks for a day and a time of day and suggests an activity.",
      requirements: [
        "Asks for a day of the week and a time of day (morning, afternoon, or evening)",
        "Covers at least 3 days × 3 times = 9 combinations, each with a different suggestion",
        "Works with any capitalization, for example \"Monday\" and \"monday\"",
        "Prints a friendly fallback message for a day or time that it does not recognize"
      ],
      code: 'day = input("What day is it? ")\ntime = input("What time of day? ")\n\nif day == "Monday" and time == "morning":\n    print("Suggestion: Plan your week with a cup of coffee.")\nelif day == "Monday" and time == "afternoon":\n    print("Suggestion: Answer your emails.")\nelif day == "Monday" and time == "evening":\n    print("Suggestion: Cook a big pot of soup for the week.")\nelif day == "Wednesday" and time == "morning":\n    print("Suggestion: Go for a run before work.")\nelif day == "Wednesday" and time == "afternoon":\n    print("Suggestion: Take a short walk after lunch.")\nelif day == "Wednesday" and time == "evening":\n    print("Suggestion: Join your Python study group.")\nelif day == "Saturday" and time == "morning":\n    print("Suggestion: Visit the farmers market.")\nelif day == "Saturday" and time == "afternoon":\n    print("Suggestion: Call a friend or family member.")\nelif day == "Saturday" and time == "evening":\n    print("Suggestion: Watch a movie at home.")',
      sampleInput: "Monday\nmorning",
      testInput: "monday\nmorning",
      sampleOutput: "What day is it? Monday\nWhat time of day? morning\nSuggestion: Plan your week with a cup of coffee.",
      issues: [
        {
          lines: [1, 2],
          title: "Capitalization matters",
          detail: "Test it with \"monday\". Nothing prints, because <code>\"monday\" == \"Monday\"</code> is False. Add <code>.lower()</code> to both inputs, and compare with lowercase values such as <code>\"monday\"</code>."
        },
        {
          lines: [21],
          title: "There is no fallback",
          detail: "The chain ends without an <code>else</code>. If the user types \"blah\" or \"night\", the program prints nothing at all. Add an <code>else</code> with a friendly message."
        }
      ],
      strengths: [
        "It covers 9 combinations, and every suggestion is different.",
        "Each condition uses <code>and</code> to check the day and the time together.",
        "The code is consistent and easy to read."
      ],
      followUp: "The AI tested only \"Monday\" and \"morning\". Which inputs would you test to find both problems?"
    },
    {
      title: "Age categories",
      section: "Warmup 2",
      request: "Write Python that asks for an age and prints Child, Teen, Adult, or Senior.",
      requirements: [
        "Converts the input with <code>int()</code>",
        "Uses <code>if</code>/<code>elif</code>/<code>else</code> with <code>and</code> to check each range",
        "Uses the assignment's ranges: 0–12 Child, 13–17 Teen, 18–64 Adult, 65 and up Senior",
        "Prints the result in the format <code>You are a Teen.</code>"
      ],
      code: 'age = int(input("Enter your age: "))\n\nif age < 12:\n    print("You are a Child.")\nelif age < 17:\n    print("You are a Teen.")\nelif age < 65:\n    print("You are an Adult.")\nelse:\n    print("You are a Senior.")',
      sampleInput: "16",
      testInput: "12",
      sampleOutput: "Enter your age: 16\nYou are a Teen.",
      issues: [
        {
          lines: [3, 5],
          title: "The boundaries are wrong",
          detail: "Test it with 12. The program prints \"Teen\", but 12 is a Child. Test it with 17. The program prints \"Adult\", but 17 is a Teen. <code>&lt; 12</code> should be <code>&lt;= 12</code> (or <code>&lt; 13</code>), and <code>&lt; 17</code> should be <code>&lt;= 17</code>."
        },
        {
          lines: [3, 5, 7],
          title: "It does not use and",
          detail: "The assignment asks you to check each range with <code>and</code>, for example <code>age &gt;= 13 and age &lt;= 17</code>. Each condition then shows both ends of its range."
        }
      ],
      strengths: [
        "It converts the input with <code>int()</code> on the same line.",
        "The order of the branches is correct: from the youngest to the oldest.",
        "The output matches the assignment's format, including \"an Adult\"."
      ],
      followUp: "The sample run with 16 was correct. Which ages are the most important ones to test, and why?"
    },
    {
      title: "Sign and parity",
      section: "Warmup 4",
      request: "Write Python that asks for a number and says if it is positive, negative, even, or odd.",
      requirements: [
        "Asks for a number with <code>input()</code> and converts it",
        "Uses <strong>two separate</strong> <code>if</code>/<code>elif</code>/<code>else</code> blocks: one for the sign and one for even or odd",
        "Prints two lines, for example <code>-7 is negative.</code> and <code>-7 is odd.</code>",
        "Handles 0 as its own sign case: <code>0 is zero.</code>"
      ],
      code: 'number = int(input("Enter a number: "))\n\nif number > 0:\n    print(f"{number} is positive.")\nelif number < 0:\n    print(f"{number} is negative.")\nelif number % 2 == 0:\n    print(f"{number} is even.")\nelse:\n    print(f"{number} is odd.")',
      sampleInput: "-7",
      testInput: "0",
      sampleOutput: "Enter a number: -7\n-7 is negative.",
      issues: [
        {
          lines: [7, 9],
          title: "It uses one chain instead of two blocks",
          detail: "Only one branch of a chain can run. For -7, the program stops after \"negative\" and never prints \"odd\". The parity check needs its own <code>if</code> block."
        },
        {
          lines: [3, 5],
          title: "Zero has no sign case",
          detail: "Test it with 0. The program prints \"0 is even.\", and it never says \"0 is zero.\" The sign block needs a branch for 0."
        }
      ],
      strengths: [
        "<code>number % 2 == 0</code> is the right way to test for an even number, and it works for negative numbers too.",
        "It uses f-strings, so the output shows the user's number.",
        "It converts the input with <code>int()</code>."
      ],
      followUp: "How many lines should the program print for every number? How does that tell you to use two separate blocks?"
    }
  ],

  // ------------------------------------------------------------------
  // BUG CLINIC: common problems this week and a submission checklist
  // ------------------------------------------------------------------
  bugClinic: {
    commonProblems: [
      { q: "In <code>read_first.txt</code>, did you explain <em>why</em> the code prints what it prints, and not only <em>what</em> it prints? Your predictions are not graded.", tag: "Read First" },
      { q: "Did you run each Read First program and write the real output? Did you test your fix with the same input?", tag: "Read First" },
      { q: "Does your condition use <code>==</code> (two equal signs) to compare?", tag: "= and ==" },
      { q: "Does every <code>if</code>, <code>elif</code>, and <code>else</code> line end with a colon?", tag: "SyntaxError" },
      { q: "Are the lines inside each block indented by 4 spaces, with no tabs mixed in?", tag: "IndentationError" },
      { q: "Did you convert the input with <code>int()</code> before you compare it with <code>&lt;</code> or <code>&gt;</code>?", tag: "TypeError" },
      { q: "Does a general condition come before a narrower one? Test one value for every branch.", tag: "Branch order" },
      { q: "Did you test the boundary values, such as 12, 13, 17, 18, 64, and 65 in Warmup 2?", tag: "Boundaries" },
      { q: "In Warmup 3, did you apply <code>not</code> first, then <code>and</code>, and then <code>or</code>?", tag: "Precedence" },
      { q: "Does Warmup 4 use two separate blocks, and does 0 print \"0 is zero.\"?", tag: "Warmup 4" },
      { q: "Did you add <code>.lower()</code> to both inputs in the Day Planner? Test \"Monday\" and \"monday\".", tag: "Day Planner" },
      { q: "Does <code>git branch --show-current</code> show <code>assignment-3</code>?", tag: "Git" }
    ],
    submitChecklist: [
      "Your Week 2 pull request is merged (if your Week 2 work is complete), and you ran git pull origin main on main.",
      "You created the assignment-3 branch from main, and your files are in week-3/assignment-3/.",
      "read_first.txt has four answers for Task A and four answers for Task B: your prediction, the real output, your explanation, and your fix.",
      "warmup1.py uses a score in the code and an if/elif/else chain. 90 gives A, 80 gives B, 70 gives C, 60 gives D, and 59 gives F.",
      "warmup2.py uses int(input()) and and for each range. 12 is a Child, 13 is a Teen, 17 is a Teen, 18 is an Adult, 64 is an Adult, and 65 is a Senior.",
      "warmup3.py prints the three given expressions, with a # comment on each line that explains why. The results are False, True, and True.",
      "warmup4.py uses two separate blocks and % 2. It prints two lines, and 0 prints \"0 is zero.\"",
      "mini_project.py covers at least 9 day and time combinations with different suggestions, uses .lower(), and has a fallback message.",
      "You ran git add, git commit, and git push origin assignment-3.",
      "Your pull request goes from assignment-3 into main on your own fork. You copied the pull request link, not the repository home page (URL1).",
      "You recorded your video reflection and copied its link (URL2)."
    ]
  }
});
