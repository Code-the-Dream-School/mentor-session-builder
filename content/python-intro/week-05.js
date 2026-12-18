/*
  Python Intro — Week 5: Iteration and Algorithms
  -----------------------------------------------
  Everything students see during this week's sessions lives in this file.
  See week-01.js and MAINTAINING.md for the rules for writing content.

  Rules for writing content (MAINTAINING.md has more detail):
  - Follow WRITING_STYLE.md. Most students are adults, and many are English
    language learners: use complete sentences, literal language, and full
    verb forms ("do not", not "don't") in explanations.
  - Only use Python that students have been taught by THIS week.
  - Run every snippet in real Python and paste the real output or traceback.
  - Write to students ("you"), because mentors share this screen.
  - Do not reuse the lesson's own examples. Students should apply ideas to new code.
  - Never put an infinite loop in runnable code. It freezes the browser tab.
    A while True menu must end with a "quit" answer in its inputs.

  Taught by the end of Week 5: everything from Weeks 1-4 (types, input(),
  conversion, operators, f-strings, string methods, error types, print
  debugging; terminal, VS Code, Git workflow; if/elif/else, and/or/not,
  truthy/falsy; lists, slicing, tuples and unpacking, dictionaries, sets,
  for/while, range(), break/continue, enumerate(), lists of dictionaries),
  plus: the counter, accumulator, and search patterns, finding an index with
  range(len(...)) and -1 for "not found", nested loops, print(..., end=...),
  list comprehensions with an optional if filter, linear search, binary search
  (low/high/mid), selection sort, bubble sort with a swapped flag, swapping
  two items with a, b = b, a, the built-ins sorted(), .sort(), min(), max(),
  .index(), and in (as tools for real code), off-by-one errors, infinite
  loops and Ctrl+C, accumulator mistakes, changing a list while looping over
  it, tracing loops with labeled debug prints, and tracing a loop by hand
  with a trace table (one column per variable, one row per repetition).
  Also used here: str.isdigit(), because the assignment's Warmup 1 hint names it.
  Read First (graded, read_first.txt): Task A traces a step-count loop that
  uses range(1, len(steps)); Task B removes failing scores while looping over
  the list. Do not reuse that code, data, or scenario anywhere in this file.
  NOT taught yet: functions (def/return) — the lesson wraps the algorithms in
  functions, but functions arrive in Week 6, so this file writes every
  algorithm as plain top-level code. Also not taught: try/except (Week 8),
  dictionary or set comprehensions, recursion, reading files.
*/
CTD.registerWeek({
  course: "python-intro",
  week: 5,
  title: "Iteration and Algorithms",
  environment: "VS Code and the terminal",

  objectives: [
    "Write loops that count, total, and search for values in a list",
    "Write a list comprehension and decide when a regular loop is clearer",
    "Write a linear search and explain how binary search works",
    "Find and fix common loop bugs: off-by-one errors, infinite loops, and wrong accumulators",
    "Trace a loop by hand with a trace table, and find loop bugs that do not cause an error message"
  ],

  beforeNextSession: [
    "Merge last week's pull request if it was successful, and run git pull origin main.",
    "Create an assignment-5 branch and a week-5/assignment-5/ folder.",
    "Write your Read First answers in read_first.txt in that folder. Explain why each bug happens, and write your fix.",
    "Finish the two warmups and the Number Cruncher in that folder.",
    "Add, commit, and push your work, and open a pull request from assignment-5 into main on your own fork.",
    "Record your 3 to 5 minute video reflection.",
    "Submit both links (the pull request and the video) in CTD Learns.",
    "If you are stuck, post your error message in your class discussion channel on Slack."
  ],

  // ------------------------------------------------------------------
  // SUGGESTED PLANS (60 minutes, in 5-minute steps). Block ids: checkin, teach-<section id>,
  // predict, errorDetective, aiReview, bugClinic, wrapup.
  // early = Wed/Thu, mid = Fri–Sun, late = Mon/Tue
  // ------------------------------------------------------------------
  plans: {
    early: [
      ["checkin", 5], ["teach-patterns", 10], ["predict", 10], ["teach-nested", 10],
      ["teach-debugging", 10], ["errorDetective", 10], ["wrapup", 5]
    ],
    mid: [
      ["checkin", 5], ["teach-algorithms", 10], ["teach-assignment", 10],
      ["aiReview", 15], ["bugClinic", 15], ["wrapup", 5]
    ],
    late: [
      ["checkin", 5], ["teach-assignment", 10], ["bugClinic", 35], ["wrapup", 10]
    ]
  },

  // ------------------------------------------------------------------
  // TEACH: concept slides. Each section can be its own block in the plan.
  // code = starter code for the live editor (every snippet was run in Python 3.12)
  // ------------------------------------------------------------------
  slides: [
    {
      id: "patterns",
      title: "Loop patterns",
      slides: [
        {
          title: "The counter pattern",
          points: [
            "A <strong>counter</strong> counts how many times something happens.",
            "Create the counter and set it to 0 <strong>before</strong> the loop.",
            "Inside the loop, add 1 when the condition is True.",
            "After the loop, use the result."
          ],
          code: 'rsvps = ["yes", "no", "yes", "maybe", "yes", "no"]\nyes_count = 0\nfor answer in rsvps:\n    if answer == "yes":\n        yes_count += 1\nprint("Coming:", yes_count)',
          ask: "Change the code so it also counts the \"maybe\" answers in a second counter.",
          answer: "Add <code>maybe_count = 0</code> before the loop. Inside the loop, add <code>elif answer == \"maybe\":</code> and <code>maybe_count += 1</code>. Then print <code>maybe_count</code> after the loop. The result is 1."
        },
        {
          title: "The accumulator pattern",
          points: [
            "An <strong>accumulator</strong> builds a result while the loop runs.",
            "The start value depends on the result: <code>0</code> for a number, <code>[]</code> for a list, and <code>\"\"</code> for a string.",
            "Inside the loop, add to the accumulator with <code>+=</code> or <code>.append()</code>."
          ],
          code: 'tips = [4.50, 6.25, 3.00, 8.75]\ntotal = 0\nfor tip in tips:\n    total += tip\nprint(f"Tips: ${total:.2f}")\n\nwords = ["data", "loops", "lists"]\nshouted = []\nfor word in words:\n    shouted.append(word.upper())\nprint(shouted)',
          ask: "What is the difference between a counter and an accumulator?",
          answer: "A counter always adds 1, so it tells you <em>how many</em>. An accumulator adds the item itself, or something made from it, so it builds a total, a list, or a string."
        },
        {
          title: "The search pattern",
          points: [
            "A <strong>search</strong> looks through the data for one item.",
            "Set <code>found = False</code> before the loop. When you find the item, set it to <code>True</code> and use <code>break</code>.",
            "<code>break</code> stops the loop, because the program does not need to check the rest of the list.",
            "Decide what to print <strong>after</strong> the loop, when you know the answer."
          ],
          code: 'guests = ["Kwame", "Lucia", "Ravi", "Noor"]\ntarget = input("Name to find: ")\nfound = False\nfor guest in guests:\n    print("Checking", guest)\n    if guest == target:\n        found = True\n        break\n\nif found:\n    print(target, "is on the list.")\nelse:\n    print(target, "is not on the list.")',
          inputs: "Ravi",
          ask: "Run it with Ravi, and then change the input to Omar. How many names does the loop check each time?",
          answer: "For Ravi, it checks 3 names, because <code>break</code> stops the loop when it finds Ravi. For Omar, it checks all 4 names and then prints the not-found message."
        },
        {
          title: "Finding the index",
          points: [
            "<code>range(len(temps))</code> gives every index of the list: 0, 1, 2, and so on.",
            "<code>temps[i]</code> is the item at index <code>i</code>.",
            "Programmers often start with <code>index = -1</code> to mean \"not found yet,\" because a search result is always 0 or higher."
          ],
          code: 'temps = [21, 24, 19, 30, 26]\ntarget = 30\nindex = -1\nfor i in range(len(temps)):\n    if temps[i] == target:\n        index = i\n        break\n\nif index == -1:\n    print(target, "was not found")\nelse:\n    print(target, "is at index", index)',
          ask: "Change <code>target</code> to 50 and run the code. Which line decides what to print?",
          answer: "Line 9 decides. The loop never finds 50, so <code>index</code> stays -1, and the program prints \"50 was not found\"."
        },
        {
          title: "Tracking the smallest value",
          points: [
            "Start with the <strong>first item</strong> of the list. Then the start value is a real value from the data.",
            "Compare each item with the smallest value so far. If the item is smaller, store it.",
            "To track the largest value, use <code>&gt;</code> instead of <code>&lt;</code>."
          ],
          code: 'prices = [8.99, 4.25, 6.50, 3.75, 9.10]\nlowest = prices[0]\nfor price in prices:\n    if price < lowest:\n        lowest = price\nprint("Lowest price:", lowest)',
          ask: "Change line 2 to <code>lowest = 0</code> and run the code. Why is the result wrong?",
          answer: "The program prints 0. No price is smaller than 0, so <code>lowest</code> never changes. Starting with <code>prices[0]</code> avoids this problem."
        }
      ]
    },
    {
      id: "nested",
      title: "Nested loops and list comprehensions",
      slides: [
        {
          title: "Nested loops",
          points: [
            "A <strong>nested loop</strong> is a loop inside another loop.",
            "The inner loop runs <strong>completely</strong> each time the outer loop runs once.",
            "<code>print(..., end=\" | \")</code> prints <code> | </code> instead of starting a new line. <code>print()</code> with nothing inside starts a new line.",
            "Try to keep nesting to two levels. Deeper nesting is hard to read and debug."
          ],
          code: 'for day in ["Mon", "Tue"]:\n    for slot in ["9:00", "13:00", "16:00"]:\n        print(day, slot, end=" | ")\n    print()',
          ask: "How many times does line 3 run? How many times does line 4 run?",
          answer: "Line 3 runs 6 times: 2 days times 3 time slots. Line 4 runs 2 times, once for each day, because it belongs to the outer loop."
        },
        {
          title: "Nested loops with a list of dictionaries",
          points: [
            "A dictionary value can be a list. Then you can loop over that list inside a loop over the dictionaries.",
            "The outer loop picks one team. The inner loop visits each member of that team."
          ],
          code: 'teams = [\n    {"name": "Falcons", "members": ["Aisha", "Bruno"]},\n    {"name": "Otters", "members": ["Chen", "Dalia", "Emeka"]}\n]\nfor team in teams:\n    print(team["name"])\n    for member in team["members"]:\n        print("  -", member)',
          ask: "Add a counter that prints the total number of members after both loops end.",
          answer: "Add <code>total = 0</code> before the outer loop, <code>total += 1</code> inside the inner loop, and <code>print(\"Members:\", total)</code> after both loops, with no indentation. The result is 5."
        },
        {
          title: "List comprehensions",
          points: [
            "A <strong>list comprehension</strong> builds a new list in one line.",
            "The pattern is <code>[expression for item in a_list]</code>.",
            "It does the same work as an accumulator loop that uses <code>.append()</code>."
          ],
          code: 'prices = [10, 25, 40]\n\nwith_shipping = []\nfor p in prices:\n    with_shipping.append(p + 3)\nprint(with_shipping)\n\nwith_shipping = [p + 3 for p in prices]\nprint(with_shipping)',
          ask: "Write a comprehension that gives each price in cents (multiplied by 100).",
          answer: "<code>[p * 100 for p in prices]</code> gives <code>[1000, 2500, 4000]</code>."
        },
        {
          title: "Filtering with if",
          points: [
            "Add <code>if</code> at the end to keep only some items: <code>[expression for item in a_list if condition]</code>.",
            "Python checks the condition for each item. It keeps the item only when the condition is True."
          ],
          code: 'ages = [15, 22, 17, 30, 19, 12]\nadults = [a for a in ages if a >= 18]\nprint(adults)\n\nnames = ["ana", "bo", "carmen", "di"]\nlong_names = [n.title() for n in names if len(n) > 2]\nprint(long_names)',
          ask: "Rewrite line 2 as a regular <code>for</code> loop.",
          answer: "<code>adults = []</code>, then <code>for a in ages:</code>, then <code>if a &gt;= 18:</code>, and then <code>adults.append(a)</code>, with each line indented one more level than the line before it."
        },
        {
          title: "When to use a loop instead",
          points: [
            "Use a comprehension when the work is simple: one change to each item, and at most one condition.",
            "If the comprehension does not fit on one line, or it takes more than a few seconds to read, use a regular loop.",
            "A comprehension always builds a list. A counter, a search with <code>break</code>, or a running total needs a regular loop."
          ],
          ask: "Which task fits a comprehension? (a) Make a list of every name in uppercase. (b) Stop at the first negative number in a list.",
          answer: "Task (a) fits a comprehension: <code>[n.upper() for n in names]</code>. Task (b) needs a regular loop, because it uses <code>break</code> to stop early."
        }
      ]
    },
    {
      id: "algorithms",
      title: "Searching and sorting",
      slides: [
        {
          title: "Linear search and binary search",
          points: [
            "An <strong>algorithm</strong> is a step-by-step procedure that solves a problem.",
            "<strong>Linear search</strong> checks each item, one by one, from the start. It works on any list.",
            "<strong>Binary search</strong> checks the middle item, and then ignores the half that cannot contain the target. It works only on a <strong>sorted</strong> list."
          ],
          table: {
            head: ["", "Linear search", "Binary search"],
            rows: [
              ["The list must be sorted", "No", "Yes"],
              ["Checks for 1,000 items (worst case)", "1,000", "About 10"],
              ["Checks for 1,000,000 items (worst case)", "1,000,000", "About 20"]
            ]
          },
          ask: "You have an unsorted list of 500 names. Which search can you use?",
          answer: "Only linear search works. Binary search depends on the order of the list, so it gives wrong answers on an unsorted list."
        },
        {
          title: "Binary search, step by step",
          points: [
            "<code>low</code> and <code>high</code> mark the part of the list that is still possible.",
            "<code>mid = (low + high) // 2</code> picks the middle index.",
            "If the middle value is too small, move <code>low</code> to <code>mid + 1</code>. If it is too big, move <code>high</code> to <code>mid - 1</code>.",
            "When <code>low</code> becomes greater than <code>high</code>, the target is not in the list."
          ],
          code: 'prices = [3, 8, 12, 19, 25, 31, 40, 52]\ntarget = 31\nlow = 0\nhigh = len(prices) - 1\nfound_at = -1\nwhile low <= high:\n    mid = (low + high) // 2\n    print(f"low={low} high={high} mid={mid} value={prices[mid]}")\n    if prices[mid] == target:\n        found_at = mid\n        break\n    elif prices[mid] < target:\n        low = mid + 1\n    else:\n        high = mid - 1\nprint("Found at index:", found_at)',
          ask: "Change <code>target</code> to 33. Predict how many debug lines appear and what the last line says. Then run it.",
          answer: "Three debug lines appear, and the last line says <code>Found at index: -1</code>. After the third check, <code>high</code> becomes smaller than <code>low</code>, so the loop ends."
        },
        {
          title: "Selection sort",
          points: [
            "Selection sort finds the <strong>smallest</strong> item in the unsorted part and swaps it into the next position.",
            "The outer loop picks the position to fill. The inner loop finds the smallest item for that position.",
            "<code>a[i], a[j] = a[j], a[i]</code> swaps two items in one line. It uses tuple unpacking from Week 4.",
            "Selection sort makes at most <strong>one swap per pass</strong>."
          ],
          code: 'heights = [152, 147, 160, 139, 155]\nfor i in range(len(heights)):\n    min_index = i\n    for j in range(i + 1, len(heights)):\n        if heights[j] < heights[min_index]:\n            min_index = j\n    heights[i], heights[min_index] = heights[min_index], heights[i]\n    print(f"After pass {i + 1}: {heights}")',
          ask: "Look at the output for pass 1. Which two numbers changed places, and why?",
          answer: "139 and 152 changed places. 139 is the smallest number in the whole list, so it moves to index 0, and 152 moves to where 139 was."
        },
        {
          title: "Bubble sort",
          points: [
            "Bubble sort compares each pair of <strong>neighbors</strong> and swaps them if the left one is bigger.",
            "One pass goes through every pair. After the first pass, the largest number is at the end.",
            "The <code>swapped</code> flag records whether a pass made any swap. The program repeats passes until a pass makes <strong>zero</strong> swaps.",
            "Use <code>range(len(nums) - 1)</code>, because the loop also reads <code>nums[i + 1]</code>."
          ],
          code: 'nums = [9, 4, 7, 1]\nswapped = True\npasses = 0\nwhile swapped:\n    swapped = False\n    for i in range(len(nums) - 1):\n        if nums[i] > nums[i + 1]:\n            nums[i], nums[i + 1] = nums[i + 1], nums[i]\n            swapped = True\n    passes += 1\n    print(f"After pass {passes}: {nums}")',
          ask: "The last pass prints the same list as the pass before it. Why does the program need that pass?",
          answer: "The last pass checks every pair and makes no swaps, so <code>swapped</code> stays False and the <code>while</code> loop ends. Without that pass, the program cannot know that the list is sorted."
        },
        {
          title: "Built-in tools",
          points: [
            "In real projects, use Python's built-in tools. They are faster and already tested.",
            "<code>sorted(a_list)</code> gives a new sorted list. <code>a_list.sort()</code> sorts the original list.",
            "<code>min()</code>, <code>max()</code>, <code>in</code>, and <code>.index()</code> also do this week's jobs.",
            "This week's assignment does not allow these tools. Writing the loops yourself teaches you how they work."
          ],
          code: 'scores = [72, 95, 61, 88]\nprint(sorted(scores))\nprint(scores)\n\nscores.sort()\nprint(scores)\nprint(min(scores), max(scores))\nprint(88 in scores, scores.index(88))',
          ask: "Lines 2 and 5 both sort. What is the difference between them?",
          answer: "<code>sorted(scores)</code> makes a new list, so line 3 still prints the original order. <code>scores.sort()</code> changes the original list."
        }
      ]
    },
    {
      id: "debugging",
      title: "Debugging loops",
      slides: [
        {
          title: "Off-by-one errors",
          points: [
            "An <strong>off-by-one error</strong> means the loop runs one time too many or one time too few. It is the most common loop bug.",
            "<code>range(stop)</code> always starts at 0, and the stop number is never included.",
            "To count from 1 to <code>n</code>, use <code>range(1, n + 1)</code>."
          ],
          code: '# Goal: print the numbers 1 to 5\nfor n in range(1, 5):\n    print(n)',
          ask: "The goal is 1 to 5. Run the code, find the bug, and fix it.",
          answer: "The loop prints only 1 to 4. Change it to <code>range(1, 6)</code>, because the stop number is not included."
        },
        {
          title: "An IndexError inside a loop",
          points: [
            "When you see an <code>IndexError</code> inside a loop, check the <code>range()</code> first.",
            "The last index of a list is <code>len(a_list) - 1</code>, so <code>range(len(a_list))</code> is the right range for every index."
          ],
          code: 'readings = [3, 8, 5]\nfor i in range(len(readings) + 1):\n    print(i, readings[i])',
          ask: "Run the code. Which value of <code>i</code> causes the error?",
          answer: "<code>i</code> is 3 when the error happens. The list has indexes 0, 1, and 2 only. Remove <code>+ 1</code> from line 2."
        },
        {
          title: "Accumulator mistakes",
          table: {
            head: ["Mistake", "What happens"],
            rows: [
              ["The total starts at the wrong value, such as 1", "Every total is wrong by the same amount, and Python does not raise an error."],
              ["<code>total = 0</code> is inside the loop", "The total resets every time, so only the last item counts."],
              ["The list is never created before the loop", "Python raises a <code>NameError</code> on the first <code>.append()</code>."]
            ]
          },
          code: 'sales = [120, 80, 45]\nfor sale in sales:\n    total = 0\n    total += sale\nprint("Total sales:", total)',
          ask: "The total should be 245. Move one line to fix the code.",
          answer: "Move <code>total = 0</code> above the <code>for</code> line, with no indentation. Then the total starts at 0 only once."
        },
        {
          title: "Infinite loops",
          points: [
            "An <strong>infinite loop</strong> is a <code>while</code> loop whose condition never becomes False.",
            "Common causes: you forgot to change the loop variable, or you changed it in the wrong direction.",
            "In bubble sort, forgetting <code>swapped = False</code> at the start of each pass also makes the loop run forever.",
            "In the terminal, press <kbd>Ctrl</kbd>+<kbd>C</kbd> to stop the program. Do not run this example on this page, because it would freeze the page."
          ],
          code: 'countdown = 5\nwhile countdown > 0:\n    print(countdown)\n    countdown += 1',
          run: false,
          ask: "Which change makes this loop print 5, 4, 3, 2, 1 and then stop?",
          answer: "Change line 4 to <code>countdown -= 1</code>. Then <code>countdown</code> gets smaller each time and reaches 0, so the condition becomes False."
        },
        {
          title: "Tracing a loop with a trace table",
          points: [
            "A <strong>trace table</strong> shows the value of each variable after each repetition of a loop.",
            "Make one column for each variable and one row for each repetition. Fill in each row by reading the code, before you run it.",
            "Then run the code. If the real output is different from your table, the first row that is different shows where your reading of the code was wrong."
          ],
          table: {
            head: ["Repetition", "<code>n</code>", "<code>count</code>", "<code>n &lt; 20</code> after the repetition"],
            rows: [
              ["Before the loop", "1", "0", "True"],
              ["1", "3", "1", "True"],
              ["2", "9", "2", "True"],
              ["3", "27", "3", "False, so the loop ends"]
            ]
          },
          code: 'n = 1\ncount = 0\nwhile n < 20:\n    n = n * 3\n    count += 1\nprint(n, count)',
          ask: "Change line 3 to <code>while n &lt; 30:</code>. Add one row to the trace table if you need it, and predict the output. Then run the code.",
          answer: "The output is <code>81 4</code>. After repetition 3, <code>n</code> is 27, and 27 &lt; 30 is True, so the loop runs a fourth time. In row 4, <code>n</code> is 81 and <code>count</code> is 4. Then 81 &lt; 30 is False, so the loop ends."
        },
        {
          title: "Tracing a loop with print()",
          points: [
            "Add a labeled debug line inside the loop to see each step, such as <code>print(\"DEBUG checking\", word)</code>.",
            "This example changes a list while it loops over the same list. Python does not raise an error, but the debug lines show that the loop skips an item."
          ],
          code: 'words = ["hi", "#tag", "#news", "ok"]\nfor word in words:\n    print("DEBUG checking", word)\n    if word[0] == "#":\n        words.remove(word)\nprint(words)',
          ask: "The goal is to remove every word that starts with <code>#</code>. Which word did the loop never check, and how can you avoid this bug?",
          answer: "The loop never checked <code>#news</code>. When the loop removed <code>#tag</code>, every later item moved one position to the left, so the loop skipped <code>#news</code>. Build a new list instead: <code>kept = [w for w in words if w[0] != \"#\"]</code>."
        }
      ]
    },
    {
      id: "assignment",
      title: "This week's assignment",
      slides: [
        {
          title: "Iteration and Algorithms",
          points: [
            "This week, you write <strong>four separate files</strong> in your <code>week-5/assignment-5/</code> folder.",
            "Start with Read First. You read two loops that someone else wrote, and you find why each one gives a wrong answer.",
            "Run each Python file in the terminal after each change."
          ],
          table: {
            head: ["File", "What it does"],
            rows: [
              ["<code>read_first.txt</code>", "Your Read First answers: a trace table, predictions, real output, explanations, and fixes for two loops"],
              ["<code>warmup1.py</code>", "Ask for a positive integer with a <code>while</code> loop until the user types a valid one."],
              ["<code>warmup2.py</code>", "FizzBuzz from 1 to 30. Check the \"both 3 and 5\" case first."],
              ["<code>mini_project.py</code>", "The Number Cruncher: a menu with minimum, maximum, search, bubble sort, and quit"]
            ]
          },
          note: "The mini-project does not allow <code>min()</code>, <code>max()</code>, <code>sorted()</code>, <code>.sort()</code>, <code>.index()</code>, or a check like <code>if target in numbers</code>. A loop such as <code>for n in numbers:</code> is allowed.",
          ask: "In Read First, your prediction is different from the real output. Do you lose points?",
          answer: "No. Read First grades your explanations and your fixes. A wrong prediction is useful, because it shows where your reading of the code was different from what Python does. Explain that difference."
        },
        {
          title: "A menu with a while loop",
          points: [
            "<code>while True:</code> shows the menu again after every choice.",
            "Compare the choice with strings such as <code>\"1\"</code>, because <code>input()</code> returns a string.",
            "The quit option uses <code>break</code> to end the loop.",
            "When an option changes the list, the change stays for the next options, because there is only one list."
          ],
          code: 'numbers = [15, 4, 23]\nwhile True:\n    print("1. Show the list")\n    print("2. Add 10 to every number")\n    print("3. Quit")\n    choice = input("Choose an option (1-3): ")\n    if choice == "1":\n        print(numbers)\n    elif choice == "2":\n        for i in range(len(numbers)):\n            numbers[i] += 10\n        print("Done.")\n    elif choice == "3":\n        print("Goodbye!")\n        break\n    else:\n        print("Please choose 1, 2, or 3.")',
          inputs: "1\n2\n1\n3",
          ask: "Add the answer 7 at the start of the Input box and run it again. What happens, and why does the program not crash?",
          answer: "The program prints \"Please choose 1, 2, or 3.\" and shows the menu again. The <code>else</code> branch handles any answer that does not match an option."
        },
        {
          title: "Checking input with .isdigit()",
          points: [
            "<code>text.isdigit()</code> is True only when every character is a digit from 0 to 9.",
            "<code>\"-3\"</code> and <code>\"hello\"</code> give False. <code>\"0\"</code> gives True, so you also need to check that the number is greater than 0.",
            "With <code>and</code>, Python checks the right side only when the left side is True. So <code>int(text)</code> runs only for digits, and it cannot crash."
          ],
          code: 'text = input("Enter a positive integer: ")\nprint("isdigit:", text.isdigit())\nif text.isdigit() and int(text) > 0:\n    print("Valid:", int(text))\nelse:\n    print("Not a positive integer.")',
          inputs: "-3",
          ask: "Run the code with -3, hello, 0, and 7. Which answers are valid?",
          answer: "Only 7 is valid. -3 and hello are not all digits, and 0 is not greater than 0. In Warmup 1, put this check inside a <code>while</code> loop that asks again after each invalid answer."
        },
        {
          title: "Starting your assignment branch",
          points: [
            "Start from an up-to-date <code>main</code> branch, and then create the new branch.",
            "Commit after each warmup, so you have a saved version to return to."
          ],
          lang: "bash",
          code: 'git checkout main\ngit pull origin main\ngit checkout -b assignment-5\n\n# after you make changes:\ngit status\ngit add .\ngit commit -m "Add FizzBuzz warmup"\ngit push origin assignment-5',
          ask: "You pushed a fix after you opened your pull request. Do you need a new pull request?",
          answer: "No. When you push to the same branch, the open pull request shows the new commits automatically. Submit the same pull request link."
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
      title: "Hot days",
      concept: "Counter and accumulator",
      code: 'temps = [18, 25, 31, 22, 29]\nhot_days = 0\nhot_total = 0\nfor t in temps:\n    if t > 24:\n        hot_days += 1\n        hot_total += t\nprint(hot_days, hot_total)',
      output: "3 85",
      explain: [
        "Three temperatures are greater than 24: 25, 31, and 29.",
        "<code>hot_days</code> is a counter, so it adds 1 each time: the result is 3.",
        "<code>hot_total</code> is an accumulator, so it adds the temperature itself: 25 + 31 + 29 = 85."
      ]
    },
    {
      title: "Seat numbers",
      concept: "Nested loops",
      code: 'for row in range(2):\n    for seat in ["A", "B", "C"]:\n        print(f"{row + 1}{seat}", end=" ")\n    print()',
      output: "1A 1B 1C\n2A 2B 2C",
      explain: [
        "The inner loop runs completely for each row: A, B, and C.",
        "<code>end=\" \"</code> keeps the seats on one line, with a space between them.",
        "<code>print()</code> on line 4 belongs to the outer loop, so it starts a new line after each row.",
        "<code>row</code> starts at 0, so <code>row + 1</code> gives row numbers 1 and 2."
      ]
    },
    {
      title: "Filter, then change",
      concept: "List comprehensions",
      code: 'codes = ["ab", "xyz", "q", "mnop"]\nprint([c.upper() for c in codes if len(c) >= 3])',
      output: "['XYZ', 'MNOP']",
      explain: [
        "The <code>if</code> part keeps only the codes with 3 or more characters: \"xyz\" and \"mnop\".",
        "The expression at the start, <code>c.upper()</code>, changes each kept item to uppercase.",
        "Python checks the condition first. It does not change the items that the condition removes."
      ]
    },
    {
      title: "Which 95?",
      concept: "Search without break",
      code: 'scores = [70, 95, 88, 95, 60]\nposition = -1\nfor i in range(len(scores)):\n    if scores[i] == 95:\n        position = i\nprint(position)',
      output: "3",
      explain: [
        "The value 95 appears at index 1 and at index 3.",
        "The loop has no <code>break</code>, so it continues after the first match.",
        "At index 3, the loop finds 95 again and replaces 1 with 3. To keep the first match, add <code>break</code> after line 5."
      ]
    },
    {
      title: "Adding up to four",
      concept: "Off-by-one with range()",
      code: 'total = 0\nfor n in range(1, 5):\n    total += n\nprint(total)',
      output: "10",
      explain: [
        "<code>range(1, 5)</code> gives 1, 2, 3, and 4. It does not include 5.",
        "1 + 2 + 3 + 4 = 10.",
        "If the goal is 1 to 5, use <code>range(1, 6)</code>. Then the total is 15."
      ]
    },
    {
      title: "Three guesses",
      concept: "Binary search",
      code: 'data = [2, 4, 6, 8, 10, 12, 14]\ntarget = 14\nlow = 0\nhigh = len(data) - 1\nsteps = 0\nwhile low <= high:\n    mid = (low + high) // 2\n    steps += 1\n    if data[mid] == target:\n        break\n    elif data[mid] < target:\n        low = mid + 1\n    else:\n        high = mid - 1\nprint(steps, mid)',
      output: "3 6",
      explain: [
        "Step 1: <code>low</code> is 0 and <code>high</code> is 6, so <code>mid</code> is 3. The value is 8, which is too small, so <code>low</code> becomes 4.",
        "Step 2: <code>mid</code> is (4 + 6) // 2 = 5. The value is 12, which is too small, so <code>low</code> becomes 6.",
        "Step 3: <code>mid</code> is 6. The value is 14, so <code>break</code> ends the loop.",
        "A linear search would need 7 checks to find the last item."
      ]
    },
    {
      title: "One pass only",
      concept: "Bubble sort",
      code: 'nums = [5, 1, 4, 2]\nfor i in range(len(nums) - 1):\n    if nums[i] > nums[i + 1]:\n        nums[i], nums[i + 1] = nums[i + 1], nums[i]\nprint(nums)',
      output: "[1, 4, 2, 5]",
      explain: [
        "This code makes <strong>one</strong> pass of bubble sort. It compares 5 and 1, then 5 and 4, and then 5 and 2. Each time, it swaps them.",
        "After one pass, the largest number, 5, is at the end.",
        "The list is not sorted yet, because 4 and 2 are still in the wrong order. Bubble sort repeats passes until a pass makes no swaps."
      ]
    }
  ],

  // ------------------------------------------------------------------
  // ERROR DETECTIVE
  // traceback: real Python 3.12 output (file renamed to main.py)
  // where:     the line number the error points to
  // what:      the error type
  // why:       the cause, in plain language
  // fix:       corrected code
  // fixInput:  answers for input() when checking the fix (tools/check_week.py)
  // silent:    true means no error message; the output is wrong
  // ------------------------------------------------------------------
  errorDetective: [
    {
      title: "The last pair",
      code: 'nums = [7, 3, 9, 1]\nswapped = True\nwhile swapped:\n    swapped = False\n    for i in range(len(nums)):\n        if nums[i] > nums[i + 1]:\n            nums[i], nums[i + 1] = nums[i + 1], nums[i]\n            swapped = True\nprint(nums)',
      traceback: 'Traceback (most recent call last):\n  File "main.py", line 6, in <module>\n    if nums[i] > nums[i + 1]:\n                 ~~~~^^^^^^^\nIndexError: list index out of range',
      where: 6,
      what: "IndexError",
      why: "The error is on line 6, but the cause is on line 5. <code>range(len(nums))</code> goes up to <code>i = 3</code>. Then <code>nums[i + 1]</code> is <code>nums[4]</code>, and the list has no index 4. The <code>~~~~^^^^^^^</code> marker points to <code>nums[i + 1]</code>.",
      fix: 'nums = [7, 3, 9, 1]\nswapped = True\nwhile swapped:\n    swapped = False\n    for i in range(len(nums) - 1):\n        if nums[i] > nums[i + 1]:\n            nums[i], nums[i + 1] = nums[i + 1], nums[i]\n            swapped = True\nprint(nums)',
      takeaway: "When a loop reads <code>i + 1</code>, it must stop one index early. A list of 4 items has only 3 neighbor pairs."
    },
    {
      title: "Looping over a number",
      code: 'guests = ["Ama", "Bilal", "Carla"]\nfor i in len(guests):\n    print(i, guests[i])',
      traceback: 'Traceback (most recent call last):\n  File "main.py", line 2, in <module>\n    for i in len(guests):\nTypeError: \'int\' object is not iterable',
      where: 2,
      what: "TypeError",
      why: "This message is confusing at first. \"Iterable\" means \"something that a <code>for</code> loop can take items from, one at a time.\" <code>len(guests)</code> is the number 3, and a <code>for</code> loop cannot take items from a single number.",
      fix: 'guests = ["Ama", "Bilal", "Carla"]\nfor i in range(len(guests)):\n    print(i, guests[i])',
      takeaway: "To loop over the indexes, wrap the length in <code>range()</code>: <code>range(len(guests))</code> gives 0, 1, and 2."
    },
    {
      title: "The missing list",
      code: 'prices = [4.5, 12.0, 7.25]\nfor price in prices:\n    with_fee.append(price + 1.5)\nprint(with_fee)',
      traceback: 'Traceback (most recent call last):\n  File "main.py", line 3, in <module>\n    with_fee.append(price + 1.5)\n    ^^^^^^^^\nNameError: name \'with_fee\' is not defined',
      where: 3,
      what: "NameError",
      why: "The code adds items to <code>with_fee</code>, but the list was never created. Python does not know the name <code>with_fee</code>.",
      fix: 'prices = [4.5, 12.0, 7.25]\nwith_fee = []\nfor price in prices:\n    with_fee.append(price + 1.5)\nprint(with_fee)',
      takeaway: "Every accumulator needs a start value before the loop. For a list, the start value is <code>[]</code>."
    },
    {
      title: "A search that never finds",
      silent: true,
      code: 'numbers = [14, 3, 27, 8, 42]\ntarget = input("Number to find: ")\nindex = -1\nfor i in range(len(numbers)):\n    if numbers[i] == target:\n        index = i\n        break\nif index == -1:\n    print(f"{target} was not found.")\nelse:\n    print(f"Found {target} at index {index}.")',
      input: "27",
      traceback: 'Number to find: 27\n27 was not found.',
      expected: "27 is in the list at index 2, so the output should be \"Found 27 at index 2.\"",
      where: 2,
      what: "No error, but the answer is wrong",
      why: "<code>input()</code> returns the string <code>\"27\"</code>, and the list stores the number <code>27</code>. A string and a number are never equal, so <code>==</code> is always False, and Python does not raise an error.",
      fix: 'numbers = [14, 3, 27, 8, 42]\ntarget = int(input("Number to find: "))\nindex = -1\nfor i in range(len(numbers)):\n    if numbers[i] == target:\n        index = i\n        break\nif index == -1:\n    print(f"{target} was not found.")\nelse:\n    print(f"Found {target} at index {index}.")',
      fixInput: "27",
      takeaway: "When a search never finds anything, print both values and their types: <code>print(\"DEBUG\", numbers[i], type(numbers[i]), target, type(target))</code>."
    },
    {
      title: "The shrinking average",
      silent: true,
      code: 'minutes = [30, 45, 20, 25]\nfor m in minutes:\n    total = 0\n    total += m\naverage = total / len(minutes)\nprint(f"Average: {average} minutes")',
      traceback: 'Average: 6.25 minutes',
      expected: "The total is 120 minutes, so the average should be 30.0 minutes.",
      where: 3,
      what: "No error, but the answer is wrong",
      why: "<code>total = 0</code> is inside the loop, so the total resets for every item. After the loop, <code>total</code> is only the last item, 25, and 25 / 4 = 6.25.",
      fix: 'minutes = [30, 45, 20, 25]\ntotal = 0\nfor m in minutes:\n    total += m\naverage = total / len(minutes)\nprint(f"Average: {average} minutes")',
      takeaway: "Create the accumulator once, before the loop. A debug line such as <code>print(\"DEBUG\", m, total)</code> inside the loop shows the total resetting."
    },
    {
      title: "Not found, not found, found",
      silent: true,
      code: 'pets = ["cat", "dog", "fish", "bird"]\ntarget = input("Pet to find: ")\nfor i in range(len(pets)):\n    if pets[i] == target:\n        print(f"Found {target} at index {i}.")\n        break\n    else:\n        print(f"{target} was not found.")',
      input: "fish",
      traceback: 'Pet to find: fish\nfish was not found.\nfish was not found.\nFound fish at index 2.',
      expected: "The program should print one line: \"Found fish at index 2.\"",
      where: 7,
      what: "No error, but the output is wrong",
      why: "The <code>else</code> on line 7 belongs to the <code>if</code>, so it runs for every pet that does not match. The program cannot know that the pet is missing until it checks <strong>every</strong> pet.",
      fix: 'pets = ["cat", "dog", "fish", "bird"]\ntarget = input("Pet to find: ")\nindex = -1\nfor i in range(len(pets)):\n    if pets[i] == target:\n        index = i\n        break\nif index == -1:\n    print(f"{target} was not found.")\nelse:\n    print(f"Found {target} at index {index}.")',
      fixInput: "fish",
      takeaway: "Print the not-found message once, <strong>after</strong> the loop ends. Use a variable such as <code>index = -1</code> or <code>found = False</code> to remember the result."
    },
    {
      title: "One equals sign",
      code: 'values = [3, 8, 11, 14, 20]\nevens = [n for n in values if n % 2 = 0]\nprint(evens)',
      traceback: '  File "main.py", line 2\n    evens = [n for n in values if n % 2 = 0]\n                                        ^\nSyntaxError: invalid syntax',
      where: 2,
      what: "SyntaxError",
      why: "The message \"invalid syntax\" does not say what is wrong. The <code>^</code> marker points to the single <code>=</code>. One <code>=</code> assigns a value, but a condition needs <code>==</code> to compare two values.",
      fix: 'values = [3, 8, 11, 14, 20]\nevens = [n for n in values if n % 2 == 0]\nprint(evens)',
      takeaway: "When the message only says \"invalid syntax,\" look closely at the character that the <code>^</code> marker points to and at the characters right before it."
    }
  ],

  // ------------------------------------------------------------------
  // AI CODE REVIEW
  // request:      what someone typed into an AI chatbot
  // requirements: from the assignment (the code is judged against these)
  // issues.lines: 1-based line numbers to highlight when the issue appears
  // Every example must run without an error but miss real requirements.
  // ------------------------------------------------------------------
  aiReview: [
    {
      title: "The Number Cruncher",
      section: "Mini-Project: Number Cruncher",
      request: "Write a Python menu program for a list of numbers with these options: find the minimum, find the maximum, search for a number, sort the list, and quit.",
      requirements: [
        "A <code>while</code> loop shows the menu again after each option, until the user chooses Quit",
        "Minimum and maximum are tracked in loops, without <code>min()</code> or <code>max()</code>",
        "Search is a linear search loop that prints the index, without <code>in</code> or <code>.index()</code>",
        "Sort is <strong>bubble sort</strong> with a <code>swapped</code> flag, without <code>sorted()</code> or <code>.sort()</code>"
      ],
      code: 'numbers = [42, 7, 93, 18, 61, 3, 55, 29]\n\nwhile True:\n    print("=== Number Cruncher ===")\n    print("1. Find minimum")\n    print("2. Find maximum")\n    print("3. Search for a number")\n    print("4. Sort the list")\n    print("5. Quit")\n    choice = input("Choose an option (1-5): ")\n\n    if choice == "1":\n        print(f"Minimum: {min(numbers)}")\n    elif choice == "2":\n        print(f"Maximum: {max(numbers)}")\n    elif choice == "3":\n        target = int(input("Number to find: "))\n        if target in numbers:\n            print(f"Found at index {numbers.index(target)}")\n        else:\n            print("Not found")\n    elif choice == "4":\n        numbers.sort()\n        print(f"Sorted: {numbers}")\n    elif choice == "5":\n        print("Goodbye!")\n        break\n    else:\n        print("Please choose 1-5.")',
      testInput: "1\n4\n5",
      sampleInput: "1\n4\n5",
      sampleOutput: "=== Number Cruncher ===\n1. Find minimum\n2. Find maximum\n3. Search for a number\n4. Sort the list\n5. Quit\nChoose an option (1-5): 1\nMinimum: 3\n=== Number Cruncher ===\n1. Find minimum\n2. Find maximum\n3. Search for a number\n4. Sort the list\n5. Quit\nChoose an option (1-5): 4\nSorted: [3, 7, 18, 29, 42, 55, 61, 93]\n=== Number Cruncher ===\n1. Find minimum\n2. Find maximum\n3. Search for a number\n4. Sort the list\n5. Quit\nChoose an option (1-5): 5\nGoodbye!",
      issues: [
        {
          lines: [13, 15],
          title: "It uses min() and max()",
          detail: "The assignment asks you to track the smallest and largest values in a loop. Start with <code>numbers[0]</code> and compare each number with it."
        },
        {
          lines: [18, 19],
          title: "The search uses in and .index()",
          detail: "Both tools are not allowed. Write a loop with <code>for i in range(len(numbers)):</code>, store the index when you find a match, and print the not-found message after the loop."
        },
        {
          lines: [23],
          title: "It uses .sort() instead of bubble sort",
          detail: "The output is correct, but the assignment asks for bubble sort: passes over neighbor pairs, swaps, and a <code>swapped</code> flag that ends the passes."
        }
      ],
      strengths: [
        "The <code>while True</code> menu shows again after each option, and option 5 ends it with <code>break</code>.",
        "It compares the choice with strings such as <code>\"1\"</code>, so it does not need <code>int()</code> for the menu.",
        "The <code>else</code> branch handles answers that are not 1 to 5."
      ],
      followUp: "Every option gives the right answer. Why would this code still fail the assignment? What could you add to the request so the AI writes the loops itself?"
    },
    {
      title: "FizzBuzz",
      section: "Warmup 2: FizzBuzz",
      request: "Write FizzBuzz in Python for the numbers 1 to 30.",
      requirements: [
        "A loop goes from 1 to 30, and 30 is included",
        "Prints one word or number per line",
        "Prints <code>FizzBuzz</code> for numbers divisible by both 3 and 5, <code>Fizz</code> for 3 only, <code>Buzz</code> for 5 only, and the number otherwise",
        "Checks the combined case <strong>first</strong>, so 15 and 30 print <code>FizzBuzz</code>"
      ],
      code: 'for n in range(1, 30):\n    if n % 3 == 0:\n        print("Fizz")\n    elif n % 5 == 0:\n        print("Buzz")\n    elif n % 3 == 0 and n % 5 == 0:\n        print("FizzBuzz")\n    else:\n        print(n)',
      sampleOutput: "1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizz\n16\n17\nFizz\n19\nBuzz\nFizz\n22\n23\nFizz\nBuzz\n26\nFizz\n28\n29",
      issues: [
        {
          lines: [2, 6],
          title: "It never prints FizzBuzz",
          detail: "15 is divisible by 3, so line 2 is True and the program prints <code>Fizz</code>. Python never reaches line 6. Move the combined check to the top of the chain."
        },
        {
          lines: [1],
          title: "It stops at 29",
          detail: "<code>range(1, 30)</code> does not include 30. Use <code>range(1, 31)</code>. This is an off-by-one error."
        }
      ],
      strengths: [
        "It uses <code>%</code> correctly to test whether a number is divisible.",
        "It prints one word or number per line, with the exact strings <code>Fizz</code>, <code>Buzz</code>, and <code>FizzBuzz</code>.",
        "The <code>if</code>/<code>elif</code>/<code>else</code> chain makes sure that each number prints only one line."
      ],
      followUp: "The first 14 lines are all correct. Which two lines of output would you check first, and why?"
    },
    {
      title: "Only positive numbers",
      section: "Warmup 1: Input Validation",
      request: "Write Python that keeps asking the user for a positive integer until they type one, without crashing on words.",
      requirements: [
        "A <code>while</code> loop asks again after every invalid answer",
        "Words such as <code>hello</code> do not crash the program",
        "Negative numbers <strong>and zero</strong> are rejected",
        "Prints the number once the answer is valid"
      ],
      code: 'number = input("Enter a positive integer: ")\nwhile not number.isdigit():\n    print("That is not a positive integer. Try again.")\n    number = input("Enter a positive integer: ")\nprint(f"Got it: {number}")',
      testInput: "-3\nhello\n0",
      sampleInput: "-3\nhello\n0",
      sampleOutput: "Enter a positive integer: -3\nThat is not a positive integer. Try again.\nEnter a positive integer: hello\nThat is not a positive integer. Try again.\nEnter a positive integer: 0\nGot it: 0",
      issues: [
        {
          lines: [2],
          title: "It accepts 0",
          detail: "<code>\"0\".isdigit()</code> is True, so the loop ends when the user types 0. Zero is not a positive integer. The condition also needs <code>int(number) &gt; 0</code>."
        }
      ],
      strengths: [
        "It checks <code>.isdigit()</code> before it converts, so words such as <code>hello</code> do not crash the program.",
        "It rejects <code>-3</code>, because the minus sign is not a digit.",
        "The loop asks again after every invalid answer."
      ],
      followUp: "The sample run looks correct until the last line. Which test inputs would you always try for \"positive integer\"? How would you change line 2?"
    }
  ],

  // ------------------------------------------------------------------
  // BUG CLINIC: common problems this week and a submission checklist
  // ------------------------------------------------------------------
  bugClinic: {
    commonProblems: [
      { q: "Did you explain <em>why</em> each bug happens, and not only <em>what</em> the output was? Your prediction is not graded. Your explanation and your fix are graded.", tag: "Read First" },
      { q: "Does your trace table come from reading the code, with one row for each time the loop runs? If it does not match the real output, explain the difference.", tag: "Read First" },
      { q: "Does your validation loop reject 0 and negative numbers, and does it ask again after every invalid answer?", tag: "Warmup 1" },
      { q: "Does your program crash when someone types a word? Check <code>.isdigit()</code> before you call <code>int()</code>.", tag: "ValueError" },
      { q: "Does your search print the not-found message only once, <em>after</em> the loop ends?", tag: "Mini-project" },
      { q: "Does your search compare a string from <code>input()</code> with a number in the list? Convert it with <code>int()</code> first.", tag: "Mini-project" },
      { q: "Does FizzBuzz check the \"divisible by 3 and 5\" case first, so 15 and 30 print FizzBuzz?", tag: "Warmup 2" },
      { q: "Does your bubble sort set <code>swapped = False</code> at the start of <em>every</em> pass?", tag: "Infinite loop" },
      { q: "Does your sort raise an <code>IndexError</code>? Use <code>range(len(numbers) - 1)</code> when you compare <code>numbers[i + 1]</code>.", tag: "IndexError" },
      { q: "Are you using <code>min()</code>, <code>max()</code>, <code>in</code>, <code>.index()</code>, <code>sorted()</code>, or <code>.sort()</code> in the mini-project? Write the loop yourself.", tag: "Mini-project" },
      { q: "Does your menu show again after each option, and does the Quit option end the loop with <code>break</code>?", tag: "Menu" }
    ],
    submitChecklist: [
      "Your local main is up to date (git pull origin main), and you created the assignment-5 branch from it.",
      "The four files are in week-5/assignment-5/: read_first.txt, warmup1.py, warmup2.py, and mini_project.py.",
      "read_first.txt has all five answers for Task A, including the trace table, and all five answers for Task B.",
      "In read_first.txt, each explanation says why the bug happens, and each fix is written out.",
      "Warmup 1 asks again until the answer is a positive integer, rejects 0 and negatives, and does not crash on words.",
      "Warmup 2 prints FizzBuzz, Fizz, Buzz, or the number for 1 to 30, and 15 and 30 print FizzBuzz.",
      "The mini-project menu has all five options and shows again until the user chooses Quit.",
      "The minimum, maximum, and search use loops, and the sort is bubble sort with a swapped flag. The mini-project does not use min(), max(), in, .index(), sorted(), or .sort().",
      "You ran every Python file in the terminal with several test inputs.",
      "You added, committed, and pushed, and you opened a pull request from assignment-5 into main on your own fork (URL1).",
      "You recorded your video reflection and copied its link (URL2)."
    ]
  }
});
