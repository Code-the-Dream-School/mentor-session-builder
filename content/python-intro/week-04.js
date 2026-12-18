/*
  Python Intro — Week 4: Data Structures and Loops
  ------------------------------------------------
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
  - Set order is not guaranteed. Do not record output that prints a whole set.
  - Never put an infinite loop in runnable code. It freezes the browser tab.

  Taught by the end of Week 4: everything from Weeks 1-3 (types, input(),
  conversion, operators, f-strings, string methods, five error types, print
  debugging; terminal and VS Code, running python file.py; if/elif/else,
  and/or/not, truthy/falsy, the Git branch -> commit -> push -> PR workflow),
  plus: lists (indexing, negative indexes, changing items, append, insert,
  remove, pop, sort, len()), slicing [start:end], tuples and unpacking,
  mutable vs. immutable, dictionaries ([] access, KeyError, get(), add/update,
  del, pop(), keys(), values(), items()), sets (set(), add(), union,
  intersection, difference, the in operator), list(), for loops over lists and
  strings, range() with 1-3 arguments, while loops, += and -=, break,
  continue, while True with break, enumerate(), looping over dictionaries,
  lists of dictionaries and nested access such as books[0]["title"].
  Also used here: [::-1] to reverse a list (Warmup 1 needs it; see the
  "Slicing" slide) and .title() (used in the lessons).
  NOT taught yet: list comprehensions, functions (def/return), try/except,
  sorted(), sum(), min(), max() (max() is not allowed in the assignment),
  nested loops as a topic, reading files.
  Taught in the lessons and on the slides: two names for one list (aliasing)
  and copying with [:] (Lesson 4.1 "Two Names for One List"), and that
  dictionary keys are case-sensitive (Lesson 4.2).
  The assignment now opens with two graded "Read First" tasks in
  read_first.txt (predict, run, explain, and fix someone else's code):
  Task A is roommate_list = my_list, then .append() changes both lists
  (fixed with [:]); Task B is scores[name] with the key "Luis" and the
  input "luis", which raises KeyError (fixed for lowercase and unknown
  names), and asks why a dictionary is better than two parallel lists.
  The lessons now teach both ideas before Read First, so the slides may teach
  them too, but never with Read First's code, data, or scenario: no
  roommate or my_list examples, no "Luis"/"luis" lookups, and no
  name-to-score lookup scenarios.
*/
CTD.registerWeek({
  course: "python-intro",
  week: 4,
  title: "Data Structures and Loops",
  environment: "VS Code and the terminal",

  objectives: [
    "Create and change lists and tuples, and explain why mutability matters",
    "Create and use dictionaries and sets, and choose the right structure for a problem",
    "Predict what happens when two variables refer to the same list, and read a KeyError message",
    "Write for loops and while loops, and use break and continue",
    "Loop over a list of dictionaries to read and display structured data"
  ],

  beforeNextSession: [
    "Merge last week's pull request if it was successful, and run git pull origin main.",
    "Create an assignment-4 branch and a week-4/assignment-4/ folder.",
    "Start with the two Read First tasks. Write your predictions, the real output, your explanations, and your fixes in read_first.txt.",
    "Finish the three warmups and the Student Roster Analyzer in that folder.",
    "Add, commit, and push your work, and open a pull request from assignment-4 into main on your own fork.",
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
      ["checkin", 5], ["teach-lists", 10], ["predict", 10], ["teach-dicts", 10],
      ["teach-loops", 10], ["errorDetective", 10], ["wrapup", 5]
    ],
    mid: [
      ["checkin", 5], ["teach-structured", 15],
      ["aiReview", 15], ["bugClinic", 20], ["wrapup", 5]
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
      id: "lists",
      title: "Lists and tuples",
      slides: [
        {
          title: "Lists",
          points: [
            "A <strong>list</strong> stores many values in order. You write it with square brackets: <code>[ ]</code>.",
            "Each item has a position number called an <strong>index</strong>. The first index is <code>0</code>.",
            "A negative index counts from the end. <code>-1</code> is the last item.",
            "Lists are <strong>mutable</strong>, which means you can change them after you create them."
          ],
          code: 'playlist = ["Intro", "Sunrise", "Rain", "Night Drive"]\nprint(playlist[0])\nprint(playlist[-1])\n\nplaylist[1] = "Sunset"\nprint(playlist)\nprint(len(playlist))',
          ask: "Which index does \"Night Drive\" have? Give two answers: one positive and one negative.",
          answer: "It has index <code>3</code> and index <code>-1</code>. The list has 4 items, so the last positive index is 3, which is one less than <code>len(playlist)</code>."
        },
        {
          title: "Changing a list",
          table: {
            head: ["Code", "What it does"],
            rows: [
              ["<code>items.append(x)</code>", "Adds <code>x</code> to the end"],
              ["<code>items.insert(i, x)</code>", "Puts <code>x</code> at index <code>i</code>"],
              ["<code>items.remove(x)</code>", "Removes the first <code>x</code> it finds"],
              ["<code>items.pop()</code>", "Removes the last item and gives it back"],
              ["<code>items.sort()</code>", "Puts the list in order and changes the original list"],
              ["<code>len(items)</code>", "Counts the items. It is a function, so it does not use a dot."]
            ]
          },
          code: 'groceries = ["rice", "beans"]\ngroceries.append("onions")\ngroceries.insert(0, "garlic")\nprint(groceries)\n\ngroceries.remove("beans")\nlast = groceries.pop()\nprint(last)\nprint(groceries)',
          ask: "Before you run the code, predict what line 8 prints.",
          answer: "Line 8 prints <code>onions</code>. <code>pop()</code> removed the last item and gave it back, so the variable <code>last</code> stores it."
        },
        {
          title: "Slicing",
          points: [
            "<code>items[start:end]</code> gives a new list from <code>start</code> up to <code>end</code>. The item at <code>end</code> is <strong>not</strong> included.",
            "Leave out <code>start</code> to begin at the first item. Leave out <code>end</code> to go to the last item.",
            "A slice makes a new list. The original list does not change.",
            "A slice can also have a third number, the <strong>step</strong>, like <code>range()</code>. A step of <code>-1</code> moves backward, so <code>items[::-1]</code> gives the list in reverse order."
          ],
          code: 'months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]\nprint(months[1:4])\nprint(months[:2])\nprint(months[3:])\nprint(months[::-1])\nprint(months)',
          ask: "Write a slice that gives only \"Mar\" and \"Apr\". Then run it.",
          answer: "<code>months[2:4]</code> works. \"Mar\" is at index 2, and the slice stops before index 4."
        },
        {
          title: "Two names for one list",
          points: [
            "<code>party_mix = playlist</code> does <strong>not</strong> copy the list. It gives the same list a second name.",
            "Both names refer to one list. A change through either name, such as <code>append()</code>, shows up in both.",
            "To get a separate list, make a real copy with a slice: <code>party_mix = playlist[:]</code>."
          ],
          code: 'playlist = ["Intro", "Sunrise"]\nparty_mix = playlist\nparty_mix.append("Thunder")\nprint(playlist)\nprint(party_mix)',
          ask: "Run the code. Both lists have three songs. Change line 2 so that <code>playlist</code> keeps only two songs.",
          answer: "Write <code>party_mix = playlist[:]</code>. The slice makes a new list, so <code>append()</code> changes only <code>party_mix</code>, and <code>playlist</code> prints <code>['Intro', 'Sunrise']</code>."
        },
        {
          title: "Tuples",
          points: [
            "A <strong>tuple</strong> is an ordered collection, like a list. You write it with parentheses: <code>( )</code>.",
            "Tuples are <strong>immutable</strong>, which means you cannot change, add, or remove items after you create the tuple.",
            "Use a tuple for data that should stay fixed, such as a screen size or a map location.",
            "<strong>Unpacking</strong> puts each item into its own variable in one line: <code>width, height = screen</code>."
          ],
          code: 'screen = (1280, 720)\nwidth, height = screen\nprint(width)\nprint(width * height)\n\nscreen[0] = 1920',
          ask: "Run the code. Which line fails, and why?",
          answer: "Line 6 fails with a <code>TypeError</code>. A tuple is immutable, so you cannot give one of its items a new value. If the data needs to change, use a list."
        }
      ]
    },
    {
      id: "dicts",
      title: "Dictionaries and sets",
      slides: [
        {
          title: "Dictionaries",
          points: [
            "A <strong>dictionary</strong> stores <strong>key-value pairs</strong> inside curly braces: <code>{\"key\": value}</code>.",
            "You look up a value by its key, not by its position: <code>bike[\"brand\"]</code>.",
            "Assigning to a key adds a new pair, or updates the value if the key already exists.",
            "<code>del bike[\"gears\"]</code> removes a pair. Each key appears only once in a dictionary."
          ],
          code: 'bike = {"brand": "Trek", "gears": 21, "color": "blue"}\nprint(bike["brand"])\n\nbike["color"] = "green"\nbike["price"] = 350\ndel bike["gears"]\nprint(bike)',
          ask: "Lines 4 and 5 use the same syntax. Why does one line change a value and the other line add a new pair?",
          answer: "The key <code>\"color\"</code> already exists, so Python updates its value. The key <code>\"price\"</code> does not exist yet, so Python adds a new pair."
        },
        {
          title: "Missing keys and get()",
          points: [
            "If you use <code>[ ]</code> with a key that does not exist, Python raises a <code>KeyError</code>.",
            "Keys must match exactly, including capital letters. <code>\"Sun\"</code> and <code>\"sun\"</code> are two different keys.",
            "<code>.get(key)</code> returns <code>None</code> when the key is missing, and it does not raise an error.",
            "<code>.get(key, default)</code> returns your default value when the key is missing."
          ],
          code: 'hours = {"Mon": "9-5", "Tue": "9-5", "Sat": "10-2"}\nprint(hours.get("Sat"))\nprint(hours.get("Sun"))\nprint(hours.get("Sun", "Closed"))\nprint(hours["Sun"])',
          ask: "Run the code. Which line raises an error, and what does the last line of the error message say?",
          answer: "Line 5 raises <code>KeyError: 'Sun'</code>. Lines 3 and 4 ask for the same missing key, but <code>get()</code> does not raise an error."
        },
        {
          title: "Sets",
          points: [
            "A <strong>set</strong> stores <strong>unique</strong> items. Python ignores duplicates.",
            "Sets have no order. When you print a set, the order can be different from the order you expect.",
            "<code>set(a_list)</code> makes a set from a list. <code>.add(x)</code> adds one item.",
            "To make an empty set, use <code>set()</code>. Empty braces <code>{}</code> make an empty <strong>dictionary</strong>.",
            "<code>x in a_set</code> checks whether an item is in the set and gives <code>True</code> or <code>False</code>."
          ],
          code: 'sign_ins = ["Ali", "Mei", "Ali", "Juan", "Mei", "Ali"]\nvisitors = set(sign_ins)\nprint(len(sign_ins))\nprint(len(visitors))\nprint("Juan" in visitors)\n\nvisitors.add("Zoe")\nnames = list(visitors)\nnames.sort()\nprint(names)',
          ask: "Why does line 4 print a smaller number than line 3?",
          answer: "The list has duplicates: \"Ali\" appears three times and \"Mei\" appears twice. The set keeps only one copy of each name, so it has 3 items. Lines 8 and 9 change the set into a sorted list so the output always appears in the same order."
        },
        {
          title: "Comparing two sets",
          table: {
            head: ["Method", "What it gives"],
            rows: [
              ["<code>a.union(b)</code>", "Every item from both sets, with no duplicates"],
              ["<code>a.intersection(b)</code>", "Only the items that are in both sets"],
              ["<code>a.difference(b)</code>", "The items in <code>a</code> that are not in <code>b</code>"]
            ]
          },
          code: 'ana = {"Mon", "Wed", "Fri"}\nben = {"Wed", "Thu", "Fri"}\n\nboth = list(ana.intersection(ben))\nboth.sort()\nprint("Both free:", both)\n\neither = list(ana.union(ben))\neither.sort()\nprint("Either free:", either)\n\nprint("Only Ana:", list(ana.difference(ben)))',
          ask: "What does <code>ben.difference(ana)</code> give? Predict first, and then change line 12 and run it.",
          answer: "It gives <code>['Thu']</code>. For <code>difference()</code>, the order matters: <code>a.difference(b)</code> keeps the items in <code>a</code> that are not in <code>b</code>."
        },
        {
          title: "Choosing the right structure",
          table: {
            head: ["Structure", "Ordered?", "Can change?", "Duplicates?", "Use it when"],
            rows: [
              ["List <code>[ ]</code>", "Yes", "Yes", "Yes", "You have items in order that can change, such as a to-do list"],
              ["Tuple <code>( )</code>", "Yes", "No", "Yes", "The data is fixed, such as a location"],
              ["Dictionary <code>{k: v}</code>", "Keeps the order you add", "Yes", "No duplicate keys", "You look up a value by a label, such as a price by product name"],
              ["Set <code>{ }</code>", "No", "Yes", "No", "You need unique items or want to compare groups"]
            ]
          },
          ask: "Two friends each have a list of the countries they visited. You want to find the countries that they both visited. Which structure fits best?",
          answer: "A set fits best. Change each list into a set, and then <code>intersection()</code> gives the countries that are in both sets. A set also removes any country that appears twice."
        }
      ]
    },
    {
      id: "loops",
      title: "for and while loops",
      slides: [
        {
          title: "for loops",
          points: [
            "A <code>for</code> loop runs its block once for each item in a list or string.",
            "The loop variable stores the current item. It gets a new value every time the loop repeats.",
            "The block inside the loop starts with a colon and is indented by 4 spaces, like an <code>if</code> block."
          ],
          code: 'for city in ["Accra", "Quito", "Hanoi"]:\n    print("Next stop:", city)\n\nfor letter in "CTD":\n    print(letter)\nprint("Done")',
          ask: "How many times does line 2 run? How many times does line 6 run?",
          answer: "Line 2 runs 3 times, once for each city. Line 6 runs once, because it is not indented, so it is outside the loop."
        },
        {
          title: "range()",
          table: {
            head: ["Code", "Numbers it gives"],
            rows: [
              ["<code>range(4)</code>", "0, 1, 2, 3"],
              ["<code>range(1, 4)</code>", "1, 2, 3"],
              ["<code>range(10, 0, -3)</code>", "10, 7, 4, 1"]
            ]
          },
          points: [
            "The stop number is <strong>never included</strong>. <code>range(4)</code> gives 4 numbers, starting at 0.",
            "The third number is the step. A negative step counts down."
          ],
          code: 'for n in range(4):\n    print(n)\n\nfor lap in range(1, 4):\n    print("Lap", lap)',
          ask: "Change line 4 so the program prints Lap 1 through Lap 5.",
          answer: "Use <code>range(1, 6)</code>. The stop number is not included, so it must be one more than the last number you want."
        },
        {
          title: "while loops",
          points: [
            "A <code>while</code> loop repeats as long as its condition is <code>True</code>.",
            "Something inside the loop must change the condition. If nothing changes it, the loop never ends. This is called an <strong>infinite loop</strong>.",
            "In the terminal, press <kbd>Ctrl</kbd>+<kbd>C</kbd> to stop an infinite loop.",
            "<code>savings += 30</code> adds 30 to <code>savings</code>. <code>-=</code> subtracts in the same way."
          ],
          code: 'savings = 0\nweeks = 0\nwhile savings < 100:\n    savings += 30\n    weeks += 1\nprint(f"{weeks} weeks, ${savings} saved")',
          ask: "What would happen if you deleted line 4? Answer without running it.",
          answer: "<code>savings</code> would stay 0, so <code>savings &lt; 100</code> would always be True, and the loop would never end. Do not run that version on this page, because an infinite loop freezes the page."
        },
        {
          title: "break and continue",
          points: [
            "<code>break</code> stops the whole loop immediately.",
            "<code>continue</code> skips the rest of this repetition and moves to the next item."
          ],
          code: 'orders = [12, 0, 7, -1, 30]\nfor qty in orders:\n    if qty == 0:\n        continue\n    if qty < 0:\n        break\n    print("Packing", qty)\nprint("Done")',
          ask: "Why does the program never pack 30?",
          answer: "When <code>qty</code> is -1, <code>break</code> stops the loop. The loop never reaches 30. When <code>qty</code> is 0, <code>continue</code> skips only that one order."
        },
        {
          title: "Asking until the answer is valid",
          points: [
            "<code>while True:</code> repeats forever, so it needs a <code>break</code> inside.",
            "This pattern is useful when you do not know how many tries the user needs."
          ],
          code: 'while True:\n    answer = input("Type yes or no: ").lower()\n    if answer == "yes" or answer == "no":\n        break\n    print("Please type yes or no.")\nprint("You chose", answer)',
          inputs: "maybe\nYES",
          ask: "The user typed two answers. Why did the loop stop after the second answer?",
          answer: "<code>.lower()</code> changed \"YES\" to \"yes\", so the <code>if</code> condition was True and <code>break</code> ran. The first answer, \"maybe\", did not match, so the loop asked again."
        }
      ]
    },
    {
      id: "structured",
      title: "Looping over structured data",
      slides: [
        {
          title: "enumerate()",
          points: [
            "<code>enumerate()</code> gives you the index and the item together.",
            "Write two loop variables: the first stores the index, and the second stores the item.",
            "The index starts at 0, so add 1 when you show positions to people."
          ],
          code: 'podium = ["Lina", "Marco", "Sade"]\nfor place, runner in enumerate(podium):\n    print(place + 1, runner)',
          ask: "Remove <code>+ 1</code> from line 3 and run the code. What changes?",
          answer: "The places become 0, 1, and 2. <code>enumerate()</code> counts from 0, like list indexes."
        },
        {
          title: "Looping over a dictionary",
          table: {
            head: ["Loop", "What the loop variable stores"],
            rows: [
              ["<code>for key in pantry:</code>", "Each key"],
              ["<code>for value in pantry.values():</code>", "Each value"],
              ["<code>for key, value in pantry.items():</code>", "Each key and its value, as a tuple that Python unpacks"]
            ]
          },
          code: 'pantry = {"flour": 2, "sugar": 0, "eggs": 6}\nfor item in pantry:\n    print(item)\n\nfor item, count in pantry.items():\n    if count == 0:\n        print("Buy more", item)',
          ask: "Add a line inside the second loop so it prints every item with its count.",
          answer: "Add <code>print(item, count)</code> or <code>print(f\"{item}: {count}\")</code> inside the loop, at the same indentation as the <code>if</code>."
        },
        {
          title: "A list of dictionaries",
          points: [
            "A <strong>list of dictionaries</strong> works like a table. Each dictionary is one row, and each key is a column name.",
            "<code>books[0]</code> gives the first dictionary. <code>books[0][\"title\"]</code> gives the title from that dictionary.",
            "Read the brackets from left to right: first the index, and then the key.",
            "You will see this pattern again with CSV files in Week 7 and with APIs in Week 9."
          ],
          code: 'books = [\n    {"title": "Kindred", "pages": 264},\n    {"title": "Beloved", "pages": 324},\n    {"title": "Parable of the Sower", "pages": 345}\n]\nprint(books[0])\nprint(books[0]["title"])\nprint(books[-1]["pages"])',
          ask: "Write the expression that gives \"Beloved\". Add it to the code and run it.",
          answer: "<code>books[1][\"title\"]</code> gives \"Beloved\". Index 1 picks the second dictionary, and the key <code>\"title\"</code> picks the value."
        },
        {
          title: "Filtering and totaling",
          points: [
            "To <strong>filter</strong>, start with an empty list. Inside the loop, use <code>if</code> and <code>.append()</code>.",
            "To <strong>total</strong>, start with 0 before the loop. Inside the loop, add each value with <code>+=</code>.",
            "Divide the total by <code>len()</code> after the loop to get the average."
          ],
          code: 'books = [\n    {"title": "Kindred", "pages": 264},\n    {"title": "Beloved", "pages": 324},\n    {"title": "Parable of the Sower", "pages": 345}\n]\nlong_books = []\ntotal = 0\nfor book in books:\n    total += book["pages"]\n    if book["pages"] > 300:\n        long_books.append(book["title"])\n\nprint("Long books:", long_books)\nprint("Average pages:", total / len(books))',
          ask: "Why does <code>total = 0</code> come before the loop and not inside it?",
          answer: "If <code>total = 0</code> were inside the loop, it would reset to 0 for every book. The total would only include the last book."
        },
        {
          title: "Finding the top value without max()",
          points: [
            "Before the loop, create two variables: the best value so far and the name that goes with it.",
            "Inside the loop, compare each value with the best value so far.",
            "When you find a bigger value, update <strong>both</strong> variables inside the same <code>if</code> block.",
            "After the loop, the two variables store the top value and its name."
          ],
          code: 'runners = [\n    {"name": "Ines", "km": 8.5},\n    {"name": "Tomas", "km": 12.0},\n    {"name": "Yara", "km": 10.2}\n]\nbest_km = 0\nbest_name = ""\nfor runner in runners:\n    if runner["km"] > best_km:\n        best_km = runner["km"]\n        best_name = runner["name"]\nprint(f"Longest run: {best_name} ({best_km} km)")',
          ask: "Suppose every value in the list were negative, such as -3. Would a start value of 0 still work? What start value always works?",
          answer: "A start value of 0 would not work. No value would be bigger than 0, so <code>best_name</code> would stay empty. Starting with the first item always works: <code>best_km = runners[0][\"km\"]</code> and <code>best_name = runners[0][\"name\"]</code>."
        }
      ]
    },
    {
      id: "assignment",
      title: "This week's assignment",
      slides: [
        {
          title: "Core Data Structures",
          points: [
            "This week, you write <strong>four separate Python files</strong> and one text file in your <code>week-4/assignment-4/</code> folder.",
            "Start with the two Read First tasks. You read someone else's code, predict what it prints, run it, explain the result, and fix it. Your explanations and fixes are graded, and your predictions are not.",
            "Run each file in the terminal with <code>python warmup1.py</code> (or <code>python3</code>), and run it again after each change."
          ],
          table: {
            head: ["File", "What it does"],
            rows: [
              ["<code>read_first.txt</code>", "Your answers to Read First Task A and Task B: predictions, real output, explanations, and fixes"],
              ["<code>warmup1.py</code>", "A list of 8 numbers: the first item, the last item with a negative index, the middle four items, and the list in reverse. No loops."],
              ["<code>warmup2.py</code>", "A student dictionary with <code>name</code>, <code>grade</code>, and <code>subjects</code> (a list). Print each pair with <code>.items()</code>, add <code>\"graduated\": False</code>, and print the dictionary again."],
              ["<code>warmup3.py</code>", "Two lists of programming languages, converted to sets. Print the union, the intersection, and the difference."],
              ["<code>mini_project.py</code>", "The Student Roster Analyzer"]
            ]
          },
          ask: "Which file must not use any loops?",
          answer: "<code>warmup1.py</code> must not use loops. Use indexes and slices only. A slice with a step of <code>-1</code> gives the list in reverse order."
        },
        {
          title: "The Student Roster Analyzer",
          points: [
            "Copy the <code>students</code> list from <code>week-4/data/roster.py</code> into <code>mini_project.py</code>. Each dictionary has <code>name</code>, <code>score</code>, and <code>subject</code>.",
            "The assignment asks for loops, so some built-in functions are not allowed."
          ],
          table: {
            head: ["Result", "How to compute it"],
            rows: [
              ["Top scorer", "A loop that tracks the highest score and its name. Do not use <code>max()</code>."],
              ["Class average", "A loop that adds each score to a total, and then a division. Do not use <code>sum()</code>."],
              ["Unique subjects", "A set that collects each subject inside the loop"],
              ["High scorers", "A loop with <code>.append()</code> for every student who scored <strong>above</strong> 75"]
            ]
          },
          ask: "A student scored exactly 75. Is that student a high scorer?",
          answer: "No. \"Above 75\" means greater than 75, so use <code>score &gt; 75</code>, not <code>score &gt;= 75</code>."
        },
        {
          title: "Starting your assignment branch",
          points: [
            "Start from an up-to-date <code>main</code> branch, and then create the new branch.",
            "Commit and push often. Your open pull request updates every time you push."
          ],
          lang: "bash",
          code: 'git checkout main\ngit pull origin main\ngit checkout -b assignment-4\n\n# after you make changes:\ngit status\ngit add .\ngit commit -m "Add warmup 1 list operations"\ngit push origin assignment-4',
          ask: "Why do you run <code>git pull origin main</code> before you create the new branch?",
          answer: "It copies your merged Week 3 work from GitHub to your computer. Then the new branch starts from the latest version of <code>main</code>."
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
      title: "Where does the slice stop?",
      concept: "Slicing",
      code: 'days = ["Mon", "Tue", "Wed", "Thu", "Fri"]\nprint(days[1:3])\nprint(days[-2:])\nprint(len(days))',
      output: "['Tue', 'Wed']\n['Thu', 'Fri']\n5",
      explain: [
        "<code>days[1:3]</code> starts at index 1 and stops <strong>before</strong> index 3, so it gives two items.",
        "<code>days[-2:]</code> starts at the second item from the end and goes to the end.",
        "Slices make new lists. The original list still has 5 items."
      ]
    },
    {
      title: "Counting by threes",
      concept: "range() with a step",
      code: 'for n in range(2, 10, 3):\n    print(n)',
      output: "2\n5\n8",
      explain: [
        "<code>range(2, 10, 3)</code> starts at 2 and adds 3 each time: 2, 5, 8.",
        "The next number would be 11. It is past the stop number, 10, so the loop ends.",
        "The stop number is never included, even when the count would land on it exactly."
      ]
    },
    {
      title: "Unique visits",
      concept: "Sets remove duplicates",
      code: 'visits = ["park", "museum", "park", "zoo", "museum", "park"]\nplaces = set(visits)\nprint(len(visits))\nprint(len(places))\nprint("zoo" in places)',
      output: "6\n3\nTrue",
      explain: [
        "The list keeps every item, including duplicates, so it has 6 items.",
        "The set keeps one copy of each place: park, museum, and zoo.",
        "<code>in</code> checks whether an item is in the set, so the result is <code>True</code>."
      ]
    },
    {
      title: "Same key, new value",
      concept: "Updating a dictionary",
      code: 'stock = {"pens": 10}\nstock["pens"] = 4\nstock["tape"] = 2\nstock["pens"] = stock["pens"] + 1\nprint(stock)\nprint(len(stock))',
      output: "{'pens': 5, 'tape': 2}\n2",
      explain: [
        "Line 2 replaces the value 10 with 4. A dictionary key appears only once.",
        "Line 3 adds a new key, <code>\"tape\"</code>.",
        "Line 4 reads the current value (4), adds 1, and stores 5.",
        "The dictionary has 2 keys, so <code>len()</code> gives 2."
      ]
    },
    {
      title: "Skip or stop?",
      concept: "break and continue",
      code: 'for word in ["red", "skip", "blue", "stop", "green"]:\n    if word == "skip":\n        continue\n    if word == "stop":\n        break\n    print(word)',
      output: "red\nblue",
      explain: [
        "When <code>word</code> is \"skip\", <code>continue</code> skips the <code>print()</code> and moves to the next word.",
        "When <code>word</code> is \"stop\", <code>break</code> ends the whole loop.",
        "The loop never reaches \"green\"."
      ]
    },
    {
      title: "A safe lookup",
      concept: "get() and missing keys",
      code: 'prices = {"tea": 2.5, "cake": 4}\nprint(prices.get("coffee"))\nprint(prices.get("coffee", 0))\nprint(prices.get("tea", 0))',
      output: "None\n0\n2.5",
      explain: [
        "<code>\"coffee\"</code> is not a key, so <code>get()</code> returns <code>None</code> and does not raise an error.",
        "With a default value, <code>get()</code> returns the default, 0, when the key is missing.",
        "<code>\"tea\"</code> is a key, so Python returns its real value and ignores the default."
      ]
    },
    {
      title: "Index first, key second",
      concept: "A list of dictionaries",
      code: 'trips = [\n    {"city": "Lima", "days": 4},\n    {"city": "Oslo", "days": 2}\n]\nprint(trips[1]["city"])\nprint(trips[0]["days"] + trips[1]["days"])\nprint(len(trips))',
      output: "Oslo\n6\n2",
      explain: [
        "<code>trips[1]</code> is the second dictionary. <code>[\"city\"]</code> then gives its city: Oslo.",
        "Line 6 adds the days from both dictionaries: 4 + 2 = 6.",
        "<code>len(trips)</code> counts the dictionaries in the list, not the keys, so the result is 2."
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
      title: "One past the end",
      code: 'colors = ["red", "green", "blue"]\nprint("Colors:", len(colors))\nprint("Last color:", colors[len(colors)])',
      traceback: 'Traceback (most recent call last):\n  File "main.py", line 3, in <module>\n    print("Last color:", colors[len(colors)])\n                         ~~~~~~^^^^^^^^^^^^^\nIndexError: list index out of range',
      where: 3,
      what: "IndexError",
      why: "The list has 3 items, so its indexes are 0, 1, and 2. <code>len(colors)</code> is 3, and there is no item at index 3.",
      fix: 'colors = ["red", "green", "blue"]\nprint("Colors:", len(colors))\nprint("Last color:", colors[-1])',
      takeaway: "The last index is always one less than the length. The simplest way to get the last item is <code>colors[-1]</code>."
    },
    {
      title: "A different name for the key",
      code: 'contact = {"name": "Lena", "phone": "555-0102"}\nprint("Name:", contact["name"])\nprint("Phone:", contact["phone_number"])',
      traceback: 'Traceback (most recent call last):\n  File "main.py", line 3, in <module>\n    print("Phone:", contact["phone_number"])\n                    ~~~~~~~^^^^^^^^^^^^^^^^\nKeyError: \'phone_number\'',
      where: 3,
      what: "KeyError",
      why: "The dictionary stores the phone number under the key <code>\"phone\"</code>. Line 3 asks for <code>\"phone_number\"</code>, and the dictionary has no key with that name.",
      fix: 'contact = {"name": "Lena", "phone": "555-0102"}\nprint("Name:", contact["name"])\nprint("Phone:", contact["phone"])',
      takeaway: "When you are not sure which keys a dictionary has, print them with a debug line: <code>print(\"DEBUG\", contact.keys())</code>. Then use the exact key name."
    },
    {
      title: "Moving a fixed point",
      code: 'home = (35.99, -78.90)\nprint("Old latitude:", home[0])\nhome[0] = 36.05\nprint("New latitude:", home[0])',
      traceback: 'Traceback (most recent call last):\n  File "main.py", line 3, in <module>\n    home[0] = 36.05\n    ~~~~^^^\nTypeError: \'tuple\' object does not support item assignment',
      where: 3,
      what: "TypeError",
      why: "<code>home</code> is a tuple, because it uses parentheses. Tuples are immutable, so you cannot give one item a new value. \"Item assignment\" means <code>home[0] = ...</code>.",
      fix: 'home = (35.99, -78.90)\nprint("Old latitude:", home[0])\nhome = (36.05, home[1])\nprint("New latitude:", home[0])',
      takeaway: "You can make a new tuple and store it in the same variable. If the data changes often, use a list instead."
    },
    {
      title: "Which book?",
      code: 'books = [\n    {"title": "Kindred", "author": "Butler"},\n    {"title": "Beloved", "author": "Morrison"}\n]\nprint("First title:", books["title"])',
      traceback: 'Traceback (most recent call last):\n  File "main.py", line 5, in <module>\n    print("First title:", books["title"])\n                          ~~~~~^^^^^^^^^\nTypeError: list indices must be integers or slices, not str',
      where: 5,
      what: "TypeError",
      why: "This message is confusing at first. <code>books</code> is a <strong>list</strong>, and a list needs a number as its index. <code>\"title\"</code> is a string (<code>str</code>). The key belongs to a dictionary inside the list, so you must choose a dictionary first.",
      fix: 'books = [\n    {"title": "Kindred", "author": "Butler"},\n    {"title": "Beloved", "author": "Morrison"}\n]\nprint("First title:", books[0]["title"])',
      takeaway: "With a list of dictionaries, use the index first and the key second: <code>books[0][\"title\"]</code>."
    },
    {
      title: "An empty set that is not a set",
      code: 'tags = {}\ntags.add("python")\ntags.add("loops")\nprint(len(tags))',
      traceback: 'Traceback (most recent call last):\n  File "main.py", line 2, in <module>\n    tags.add("python")\n    ^^^^^^^^\nAttributeError: \'dict\' object has no attribute \'add\'',
      where: 2,
      what: "AttributeError",
      why: "The error is on line 2, but the cause is on line 1. Empty braces <code>{}</code> make an empty <strong>dictionary</strong>, and dictionaries do not have an <code>.add()</code> method. An <code>AttributeError</code> means the value does not have the method you called.",
      fix: 'tags = set()\ntags.add("python")\ntags.add("loops")\nprint(len(tags))',
      takeaway: "Use <code>set()</code> to make an empty set. When an error message names an unexpected type, such as <code>'dict'</code>, look at the line where you created the variable."
    },
    {
      title: "Remove the first item",
      code: 'cart = ["Milk", "Bread", "Eggs"]\n# Remove the first item in the cart\ncart.remove(0)\nprint(cart)',
      traceback: 'Traceback (most recent call last):\n  File "main.py", line 3, in <module>\n    cart.remove(0)\nValueError: list.remove(x): x not in list',
      where: 3,
      what: "ValueError",
      why: "This message is confusing, because the list is not empty. <code>.remove()</code> looks for a <strong>value</strong>, not an index. Python searched the list for the number <code>0</code> and did not find it. In the message, <code>x</code> means \"the value you asked to remove.\"",
      fix: 'cart = ["Milk", "Bread", "Eggs"]\n# Remove the first item in the cart\ncart.remove(cart[0])\nprint(cart)',
      takeaway: "Give <code>.remove()</code> the item itself, such as <code>\"Milk\"</code> or <code>cart[0]</code>. Use an index only inside square brackets."
    },
    {
      title: "The wrong winner",
      silent: true,
      code: 'players = [\n    {"name": "Ana", "points": 12},\n    {"name": "Ben", "points": 19},\n    {"name": "Chi", "points": 15}\n]\nbest_points = 0\nbest_name = ""\nfor player in players:\n    if player["points"] > best_points:\n        best_points = player["points"]\n    best_name = player["name"]\nprint(f"Top player: {best_name} ({best_points})")',
      traceback: 'Top player: Chi (19)',
      expected: "Ben has the most points, so the output should be \"Top player: Ben (19)\".",
      where: 11,
      what: "No error, but the answer is wrong",
      why: "Line 11 is indented only once, so it is inside the loop but outside the <code>if</code> block. It runs for every player, so <code>best_name</code> always ends as the last player's name. The score is correct, which makes the bug harder to see.",
      fix: 'players = [\n    {"name": "Ana", "points": 12},\n    {"name": "Ben", "points": 19},\n    {"name": "Chi", "points": 15}\n]\nbest_points = 0\nbest_name = ""\nfor player in players:\n    if player["points"] > best_points:\n        best_points = player["points"]\n        best_name = player["name"]\nprint(f"Top player: {best_name} ({best_points})")',
      takeaway: "Update the best value and its name together, inside the same <code>if</code> block. To check, add <code>print(\"DEBUG\", player[\"name\"], best_name)</code> inside the loop."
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
      title: "The roster analyzer",
      section: "Mini-Project: Student Roster Analyzer",
      request: "I have a Python list of student dictionaries with name, score, and subject. Print the top scorer, the class average, the subjects, and the students who scored above 75.",
      requirements: [
        "Finds the top scorer with a loop that tracks the highest score and its name, without <code>max()</code>",
        "Adds up the scores in a loop and then divides to get the average, without <code>sum()</code>",
        "Uses a <strong>set</strong> to collect the unique subjects",
        "Uses a loop and <code>.append()</code> to list the students who scored <strong>above</strong> 75"
      ],
      code: 'students = [\n    {"name": "Lucia", "score": 88, "subject": "Python"},\n    {"name": "Omar", "score": 75, "subject": "Web"},\n    {"name": "Hana", "score": 95, "subject": "Data"},\n    {"name": "Teo", "score": 64, "subject": "Python"},\n    {"name": "Rosa", "score": 81, "subject": "Web"}\n]\n\nscores = []\ntotal = 0\nfor student in students:\n    scores.append(student["score"])\n    total += student["score"]\n\ntop_score = max(scores)\nfor student in students:\n    if student["score"] == top_score:\n        top_name = student["name"]\n\naverage = total / len(students)\n\nsubjects = []\nfor student in students:\n    if student["subject"] not in subjects:\n        subjects.append(student["subject"])\n\nhigh_scorers = []\nfor student in students:\n    if student["score"] >= 75:\n        high_scorers.append(student["name"])\n\nprint(f"Top scorer:       {top_name} ({top_score})")\nprint(f"Class average:    {average:.2f}")\nprint(f"Subjects offered: {subjects}")\nprint(f"High scorers:     {high_scorers}")',
      sampleOutput: "Top scorer:       Hana (95)\nClass average:    80.60\nSubjects offered: ['Python', 'Web', 'Data']\nHigh scorers:     ['Lucia', 'Omar', 'Hana', 'Rosa']",
      issues: [
        {
          lines: [15],
          title: "It uses max()",
          detail: "The assignment says not to use <code>max()</code>. Write one loop that tracks <code>best_score</code> and <code>best_name</code> together, and update both inside the same <code>if</code> block."
        },
        {
          lines: [22, 23, 24, 25],
          title: "It uses a list for the subjects, not a set",
          detail: "This code removes duplicates by hand with <code>not in</code>. The assignment asks you to use a set: start with <code>subjects = set()</code> and call <code>subjects.add(...)</code> in the loop."
        },
        {
          lines: [29],
          title: "It includes a score of exactly 75",
          detail: "Omar scored 75, and he appears in the list. The assignment asks for students who scored <strong>above</strong> 75, so the condition should be <code>&gt; 75</code>."
        }
      ],
      strengths: [
        "The class average is correct: it adds the scores in a loop and then divides by <code>len(students)</code>.",
        "It uses nested access, such as <code>student[\"score\"]</code>, correctly.",
        "The labels in the output line up neatly."
      ],
      followUp: "The output looks correct, and the code runs. Which requirement would you check first if you were the reviewer? Which test data would show the <code>&gt;= 75</code> problem?"
    },
    {
      title: "The student dictionary",
      section: "Warmup 2: Dictionary Operations",
      request: "Write Python that makes a student dictionary with a name, grade, and subjects, prints it, and then adds a graduated key set to false.",
      requirements: [
        "The dictionary has the keys <code>name</code>, <code>grade</code>, and <code>subjects</code>",
        "<code>subjects</code> stores a <strong>list</strong> of strings",
        "A <code>for</code> loop prints each key-value pair using <code>.items()</code>",
        "Adds the key <code>\"graduated\"</code> with the value <code>False</code>, and then prints the updated dictionary"
      ],
      code: 'student = {\n    "name": "Dmitri",\n    "grade": 10,\n    "subjects": "Math, Art, Python"\n}\n\nfor key in student:\n    print(f"{key}: {student[key]}")\n\nstudent["graduated"] = "False"\nprint(student)',
      sampleOutput: "name: Dmitri\ngrade: 10\nsubjects: Math, Art, Python\n{'name': 'Dmitri', 'grade': 10, 'subjects': 'Math, Art, Python', 'graduated': 'False'}",
      issues: [
        {
          lines: [4],
          title: "subjects is one string, not a list",
          detail: "<code>\"Math, Art, Python\"</code> is a single string. A list looks like <code>[\"Math\", \"Art\", \"Python\"]</code>, and then each subject is its own item."
        },
        {
          lines: [7, 8],
          title: "The loop does not use .items()",
          detail: "This loop goes over the keys and looks up each value. It prints the same thing, but the assignment asks for <code>for key, value in student.items():</code>."
        },
        {
          lines: [10],
          title: "\"False\" is a string, not a boolean",
          detail: "With quotation marks, <code>\"False\"</code> is text, and text that is not empty counts as True. In the printed dictionary, look for <code>'False'</code> with quotation marks. The value should be <code>False</code> without quotation marks."
        }
      ],
      strengths: [
        "It uses the exact key names that the assignment asks for.",
        "It adds the new key after the loop and prints the updated dictionary.",
        "The f-string output is easy to read."
      ],
      followUp: "The output looks almost right. How can you tell from the printed dictionary that <code>\"graduated\"</code> stores a string? What would you add to the request so the AI uses a list and <code>.items()</code>?"
    },
    {
      title: "First, last, middle, reversed",
      section: "Warmup 1: List Operations",
      request: "Make a list of 8 numbers in Python and print the first, last, middle four, and the list reversed.",
      requirements: [
        "A hardcoded list of 8 numbers",
        "<strong>No loops</strong> in the file",
        "The last item uses a <strong>negative index</strong>",
        "A slice with the middle four items"
      ],
      code: 'numbers = [42, 14, 47, 78, 3, 59, 22, 40]\n\nprint(f"First:    {numbers[0]}")\nprint(f"Last:     {numbers[7]}")\nprint(f"Middle:   {numbers[3:7]}")\n\nbackwards = []\nfor i in range(7, -1, -1):\n    backwards.append(numbers[i])\nprint(f"Reversed: {backwards}")',
      sampleOutput: "First:    42\nLast:     40\nMiddle:   [78, 3, 59, 22]\nReversed: [40, 22, 59, 3, 78, 47, 14, 42]",
      issues: [
        {
          lines: [4],
          title: "The last item uses a positive index",
          detail: "<code>numbers[7]</code> works only when the list has exactly 8 items. The assignment asks for a negative index: <code>numbers[-1]</code>."
        },
        {
          lines: [5],
          title: "The middle slice is off by one",
          detail: "The slice has four items, but they are not the middle four. In a list of 8, two items come before the middle and two come after, so the slice is <code>numbers[2:6]</code>."
        },
        {
          lines: [7, 8, 9],
          title: "It uses a loop",
          detail: "This warmup does not allow loops. A slice with a step of -1, <code>numbers[::-1]</code>, gives the reversed list in one step."
        }
      ],
      strengths: [
        "The first item uses index 0 correctly.",
        "The reversed list is correct, and the loop does not raise an error.",
        "The labels line up."
      ],
      followUp: "Every line of output has a value, and nothing crashes. How would you check that \"Middle\" really shows the middle four items?"
    }
  ],

  // ------------------------------------------------------------------
  // BUG CLINIC: common problems this week and a submission checklist
  // ------------------------------------------------------------------
  bugClinic: {
    commonProblems: [
      { q: "In <code>read_first.txt</code>, did you explain <em>why</em> the code prints what it prints, and not only <em>what</em> it prints? Your predictions are not graded.", tag: "Read First" },
      { q: "Did you test your Read First fixes? Run each fixed program again and check the output.", tag: "Read First" },
      { q: "In your top-scorer loop, do you update the best score <em>and</em> the best name inside the same <code>if</code> block?", tag: "Top scorer" },
      { q: "Did you create the best score and the best name <em>before</em> the loop, and not inside it?", tag: "Top scorer" },
      { q: "Are you using <code>max()</code> or <code>sum()</code> in the mini-project? The assignment asks for a loop instead.", tag: "Mini-project" },
      { q: "Do your high scorers use <code>&gt; 75</code>? \"Above 75\" does not include 75.", tag: "Mini-project" },
      { q: "Did you make an empty set with <code>set()</code>? Empty braces <code>{}</code> make a dictionary.", tag: "AttributeError" },
      { q: "Do you see a <code>KeyError</code>? Print the dictionary's keys with a debug line, and compare them with the key in the message.", tag: "KeyError" },
      { q: "Does the error say \"list indices must be integers\"? Choose a dictionary from the list first, such as <code>students[0][\"name\"]</code>.", tag: "TypeError" },
      { q: "Is your index one too high? The last index is <code>len(items) - 1</code>, or simply <code>-1</code>.", tag: "IndexError" },
      { q: "Does your middle slice have exactly four items? The end index of a slice is not included.", tag: "Warmup 1" },
      { q: "Does your program never stop? Check that the <code>while</code> loop changes its condition, and press <kbd>Ctrl</kbd>+<kbd>C</kbd> in the terminal to stop it.", tag: "Infinite loop" }
    ],
    submitChecklist: [
      "Your local main is up to date (git pull origin main), and you created the assignment-4 branch from it.",
      "The five files are in week-4/assignment-4/: read_first.txt, warmup1.py, warmup2.py, warmup3.py, and mini_project.py.",
      "read_first.txt answers every question in Task A and Task B: the prediction, the real output, your explanations, and your fixes.",
      "Warmup 1 has 8 numbers and no loops. It prints the first item, the last item with a negative index, the middle four items, and the reversed list.",
      "Warmup 2 has the keys name, grade, and subjects (a list). It prints each pair with .items() in a for loop, adds \"graduated\": False, and prints the dictionary again.",
      "Warmup 3 turns two lists into sets and prints the union, the intersection, and the difference (first set minus second set).",
      "The mini-project finds the top scorer with a loop and no max(), and finds the average with a loop total and no sum().",
      "The mini-project collects subjects in a set and collects students who scored above 75 with .append().",
      "You ran every file in the terminal, and none of them raises an error.",
      "You added, committed, and pushed, and you opened a pull request from assignment-4 into main on your own fork (URL1).",
      "You recorded your video reflection and copied its link (URL2)."
    ]
  }
});
