/*
  Python Intro — Week 6: Functions and Scope
  ------------------------------------------
  Everything students see during this week's sessions lives in this file.
  MAINTAINING.md and week-01.js explain the structure and the rules.

  Rules for writing content (MAINTAINING.md has more detail):
  - Follow WRITING_STYLE.md. Most students are adults, and many are English
    language learners: use complete sentences, literal language, and full
    verb forms ("do not", not "don't") in explanations.
  - Only use Python that students have been taught by THIS week.
  - Run every snippet in real Python and paste the real output or traceback.
  - Write to students ("you"), because mentors share this screen.
  - Do not reuse the lesson's own examples. Students should apply ideas to new code.

  Taught by the end of Week 6 (cumulative):
  Week 1: int/float/str/bool, type(), print(), input(), conversions, operators,
  f-strings and :.2f, string methods, five error types, print debugging.
  Week 2: terminal (pwd, ls, cd, mkdir, touch), python file.py, venv, VS Code,
  Git setup, fork and clone.
  Week 3: indentation and blocks, if/elif/else, logical operators, truthy/falsy,
  Git branches, add, commit, push, pull requests.
  Week 4: lists (indexing, slicing, append, remove, sort, pop, insert, len),
  tuples and unpacking, dictionaries (get, keys, values, items), sets,
  for/while loops, range(), break/continue, enumerate(), lists of dictionaries.
  Week 5: counter/accumulator/search patterns, nested loops, list
  comprehensions, linear and binary search, selection sort and bubble sort,
  sum(), min(), max(), sorted(), tracing a loop with a trace table, silent
  loop bugs (off-by-one, changing a list while looping over it).
  Week 6: def, calling functions, parameters and arguments, return, None,
  default parameter values, keyword arguments (used in the assignment),
  local and global scope, the global keyword (shown, then discouraged),
  refactoring, docstrings, help(), main(), if __name__ == "__main__":,
  assert statements that test a function, and reading an AssertionError.
  NOT taught yet: try/except, file I/O (open, with), import of modules,
  *args/**kwargs, lambda, classes, pytest (Week 8).
  Read First (graded, read_first.txt): Task A is an average() function that
  prints instead of returning, tested with assert; Task B is a level_up(level)
  function that changes only its local parameter. Do not reuse that code,
  data, or scenario anywhere in this file.
*/
CTD.registerWeek({
  course: "python-intro",
  week: 6,
  title: "Functions and Scope",
  environment: "VS Code and the terminal",

  objectives: [
    "Define a function with parameters, default values, and a return value",
    "Explain the difference between return and print(), and recognize a function that prints a value instead of returning it",
    "Write assert statements that test your own functions, and fix the function when a test fails",
    "Explain the difference between local and global variables, and find scope bugs",
    "Refactor a script into named functions and explain why the result is easier to read and reuse"
  ],

  beforeNextSession: [
    "Make sure your main branch is up to date: merge last week's pull request, and then run git pull origin main.",
    "Create an assignment-6 branch, and do your work in a week-6/assignment-6/ folder.",
    "Write your Read First answers in read_first.txt. Explain why each bug happens, paste the last line of the error message, and write your fixes.",
    "Finish the three warmups (warmup1.py to warmup3.py) and the refactored mini_project.py. Warmup 3 needs at least four assert tests.",
    "Record your 3 to 5 minute video reflection.",
    "Submit both links in CTD Learns: your pull request (URL1) and your video (URL2).",
    "If you are stuck, post your error message in your class discussion channel on Slack."
  ],

  // ------------------------------------------------------------------
  // SUGGESTED PLANS (60 minutes, in 5-minute steps). Block ids: checkin, teach-<section id>,
  // predict, errorDetective, aiReview, bugClinic, wrapup.
  // early = Wed/Thu, mid = Fri–Sun, late = Mon/Tue
  // ------------------------------------------------------------------
  plans: {
    early: [
      ["checkin", 5], ["teach-define", 10], ["teach-return", 10], ["predict", 10],
      ["teach-testing", 10], ["errorDetective", 10], ["wrapup", 5]
    ],
    mid: [
      ["checkin", 5], ["teach-scope", 10], ["teach-refactor", 10],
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
      id: "define",
      title: "Defining and calling functions",
      slides: [
        {
          title: "Why use functions?",
          points: [
            "A <strong>function</strong> is a block of code with a name.",
            "You write the code once. Then you <strong>call</strong> the function every time you need that code.",
            "When the code needs to change, you change it in one place. Copied code has to be changed in every copy, and it is easy to miss one."
          ],
          code: 'def print_banner():\n    print("==============")\n    print("  DAILY MENU  ")\n    print("==============")\n\nprint_banner()\nprint("Soup of the day: lentil")\nprint_banner()',
          ask: "You want the banner to use <code>*</code> instead of <code>=</code>. How many lines do you need to change?",
          answer: "You change two lines, and both are inside the function. Both calls on lines 6 and 8 then use the new version."
        },
        {
          title: "Defining a function and calling it",
          points: [
            "Define a function with the keyword <code>def</code>, a name, parentheses, and a colon.",
            "The <strong>body</strong> of the function is indented by four spaces.",
            "Defining a function does <strong>not</strong> run the body. Python runs the body only when you call the function by its name, with parentheses: <code>say_goodbye()</code>."
          ],
          code: 'print("Step 1")\n\ndef say_goodbye():\n    print("Goodbye!")\n\nprint("Step 2")',
          ask: "Run the code. Why does \"Goodbye!\" not appear? Add one line so that it appears after Step 2.",
          answer: "The code defines the function but never calls it. Add <code>say_goodbye()</code> at the end, with no indentation."
        },
        {
          title: "Parameters and arguments",
          points: [
            "A <strong>parameter</strong> is a variable name inside the parentheses of the <code>def</code> line. Here, <code>animal</code> and <code>name</code> are parameters.",
            "An <strong>argument</strong> is the value you give the function when you call it. Here, <code>\"cat\"</code> and <code>\"Mochi\"</code> are arguments.",
            "Python matches the arguments to the parameters <strong>in order</strong>: the first argument goes to the first parameter."
          ],
          code: 'def describe_pet(animal, name):\n    print(f"{name} is a {animal}.")\n\ndescribe_pet("cat", "Mochi")\ndescribe_pet("Rex", "dog")',
          ask: "Line 5 prints a strange sentence. Why? How do you fix it?",
          answer: "The arguments are in the wrong order, so <code>animal</code> gets \"Rex\" and <code>name</code> gets \"dog\". Swap them: <code>describe_pet(\"dog\", \"Rex\")</code>."
        },
        {
          title: "Default values and keyword arguments",
          points: [
            "A <strong>default value</strong> makes a parameter optional: <code>milk=\"none\"</code>. If the call does not give a value, Python uses the default.",
            "Parameters with default values must come <strong>after</strong> the parameters without them.",
            "A <strong>keyword argument</strong> names the parameter in the call: <code>milk=\"almond\"</code>. It makes the call easier to read. Warmup 1 asks you to use one."
          ],
          code: 'def order_coffee(size, milk="none"):\n    print(f"One {size} coffee, milk: {milk}")\n\norder_coffee("small")\norder_coffee("large", "oat")\norder_coffee("medium", milk="almond")',
          ask: "Which call uses the default value? Which call uses a keyword argument?",
          answer: "Line 4 uses the default value, so the milk is \"none\". Line 6 uses a keyword argument, <code>milk=\"almond\"</code>."
        }
      ]
    },
    {
      id: "return",
      title: "Return values",
      slides: [
        {
          title: "return sends a value back",
          points: [
            "The <code>return</code> statement sends a value back to the line that called the function.",
            "You can store that value in a variable, print it, or use it in more math.",
            "This is the main reason to use <code>return</code>: the rest of the program can use the result."
          ],
          code: 'def rectangle_area(width, height):\n    return width * height\n\nkitchen = rectangle_area(3, 4)\nbedroom = rectangle_area(4, 5)\nprint(f"Total floor area: {kitchen + bedroom} square meters")',
          ask: "Which value does <code>rectangle_area(3, 4)</code> send back to line 4?",
          answer: "It sends back <code>12</code>, so <code>kitchen</code> stores 12. Then <code>bedroom</code> stores 20, and the total is 32."
        },
        {
          title: "print() and return do different jobs",
          points: [
            "<code>print()</code> shows a value on the screen. After that, the program cannot use the value.",
            "<code>return</code> gives the value back to the program, so you can keep using it.",
            "A function with no <code>return</code> statement returns <code>None</code>. <code>None</code> is the Python value for \"nothing\".",
            "If you see <code>None</code> where you expected a value, check the function for a missing <code>return</code>."
          ],
          code: 'def tip_print(bill):\n    print(bill * 1.2)\n\ndef tip_return(bill):\n    return bill * 1.2\n\na = tip_print(50)\nb = tip_return(50)\nprint("a is", a)\nprint("b is", b)',
          ask: "Both functions do the same math. Why does <code>a</code> store <code>None</code>?",
          answer: "<code>tip_print()</code> only prints the result. It has no <code>return</code> statement, so it returns <code>None</code>, and <code>a</code> stores <code>None</code>."
        },
        {
          title: "return ends the function",
          points: [
            "Python stops running a function as soon as a <code>return</code> statement runs.",
            "A function can have several <code>return</code> statements, for example one in each branch of an <code>if</code>.",
            "Any line after a <code>return</code> in the same block never runs."
          ],
          code: 'def ticket_price(age):\n    if age < 12:\n        return 5\n    if age >= 65:\n        return 7\n    return 10\n    print("This line never runs.")\n\nprint(ticket_price(8))\nprint(ticket_price(70))\nprint(ticket_price(30))',
          ask: "This function has no <code>elif</code> or <code>else</code>. Why does <code>ticket_price(8)</code> still return only 5?",
          answer: "When the age is less than 12, line 3 returns 5 and the function stops. Python never reaches line 4 or line 6."
        },
        {
          title: "Functions that return True or False",
          points: [
            "A function can return a boolean. Names that start with <code>is_</code> or <code>has_</code> show that the function returns True or False.",
            "Call the function inside an <code>if</code> statement to make a decision.",
            "Warmup 3 uses this pattern."
          ],
          code: 'def is_long_enough(password):\n    return len(password) >= 8\n\nattempt = input("Choose a password: ")\nif is_long_enough(attempt):\n    print("Password saved.")\nelse:\n    print("Use at least 8 characters.")',
          inputs: "sunflower",
          ask: "Line 2 has no <code>if</code> statement. How does the function return True or False?",
          answer: "The comparison <code>len(password) &gt;= 8</code> is already True or False. The <code>return</code> statement sends that value back."
        }
      ]
    },
    {
      id: "testing",
      title: "Testing functions with assert",
      slides: [
        {
          title: "Checking a function with assert",
          points: [
            "An <code>assert</code> statement checks a condition. If the condition is True, nothing happens, and the program continues.",
            "If the condition is False, Python stops the program and raises an <code>AssertionError</code>.",
            "Each <code>assert</code> line is a small <strong>test</strong>. It calls the function with a value that you choose and compares the result with the answer that you expect.",
            "Calculate each expected value by hand before you write the test."
          ],
          code: 'def to_minutes(hours, minutes):\n    return hours * 60 + minutes\n\nassert to_minutes(1, 30) == 90\nassert to_minutes(0, 45) == 45\nassert to_minutes(2, 0) == 120\nprint("All checks passed.")',
          ask: "Add the test <code>assert to_minutes(3, 15) == 195</code> before the last line. What do you expect to happen? Then change 195 to 200 and run the code again.",
          answer: "With 195, the test passes, and the program prints \"All checks passed.\" With 200, the test fails. Python raises an <code>AssertionError</code> on that line, and the last line never runs."
        },
        {
          title: "When a test fails",
          points: [
            "The traceback shows the line of the test that failed.",
            "The program stops at the first failed test, so the tests after it do not run.",
            "Choose test values that a wrong function would get wrong. Values at an <strong>edge</strong>, such as exactly 100, often find bugs."
          ],
          code: 'def sale_price(price):\n    # 10% off for orders of $100 or more\n    if price > 100:\n        return price * 0.9\n    return price\n\nassert sale_price(50) == 50\nassert sale_price(200) == 180.0\nassert sale_price(100) == 90.0\nprint("All checks passed.")',
          ask: "Run the code. Which test fails? Why did the first two tests pass, even though the function has a bug?",
          answer: "The test on line 9 fails, because <code>sale_price(100)</code> returns 100. The comment says $100 or more, but line 3 uses <code>&gt;</code>. The values 50 and 200 are far from the edge, so the bug does not change their results."
        },
        {
          title: "Fix the function, not the test",
          points: [
            "A failing test means that the function or the test has a mistake. First, check the expected value by hand.",
            "If the expected value is correct, fix the function. Do not change the expected value only to make the test pass.",
            "For a function that returns True or False, compare the result with True or False: <code>assert is_even(4) == True</code>.",
            "Put your tests above the code that asks for <code>input()</code>. Then the tests run first, every time you run the file."
          ],
          code: 'def sale_price(price):\n    # 10% off for orders of $100 or more\n    if price > 100:\n        return price * 0.9\n    return price\n\nassert sale_price(50) == 50\nassert sale_price(200) == 180.0\nassert sale_price(100) == 90.0\nprint("All checks passed.")',
          ask: "A classmate changes line 9 to <code>assert sale_price(100) == 100</code>. Now every test passes. What is wrong with this change, and what is the correct fix?",
          answer: "The test now agrees with the bug. An order of $100 should get 10% off, so 90.0 is the correct expected value. The correct fix is to change line 3 to <code>if price &gt;= 100:</code>. Then all three tests pass."
        }
      ]
    },
    {
      id: "scope",
      title: "Variable scope",
      slides: [
        {
          title: "Local variables",
          points: [
            "<strong>Scope</strong> is the part of a program where a variable exists.",
            "A variable that you create inside a function is <strong>local</strong>. It exists only while the function runs.",
            "Code outside the function cannot use a local variable. To use the value outside, return it."
          ],
          code: 'def trip_hours(miles):\n    hours = miles / 60\n    return hours\n\ntrip = trip_hours(150)\nprint(trip)\nprint(hours)',
          ask: "Run the code. Line 7 raises a NameError. How can you print the number of hours outside the function?",
          answer: "Print <code>trip</code>. The function returns the value of <code>hours</code>, and line 5 stores it in <code>trip</code>. The name <code>hours</code> exists only inside the function."
        },
        {
          title: "The same name in two places",
          points: [
            "A variable that you create outside every function is <strong>global</strong>.",
            "When a function assigns a value to a name, Python creates a new local variable, even if a global variable has the same name.",
            "The global variable keeps its value."
          ],
          code: 'city = "Atlanta"\n\ndef move():\n    city = "Denver"\n    print("Inside:", city)\n\nmove()\nprint("Outside:", city)',
          ask: "Predict the last line of output before you run the code.",
          answer: "It prints <code>Outside: Atlanta</code>. Line 4 creates a local variable named <code>city</code>, and the global <code>city</code> does not change."
        },
        {
          title: "Changing a parameter does not change your variable",
          points: [
            "When you pass a variable to a function, the parameter gets the same value.",
            "If the function assigns a new value to the parameter, only the local variable changes.",
            "To keep the result, store the return value: <code>city = tidy(city)</code>."
          ],
          code: 'def tidy(text):\n    text = text.strip().title()\n    return text\n\ncity = "  san jose "\ntidy(city)\nprint(f"[{city}]")\n\ncity = tidy(city)\nprint(f"[{city}]")',
          ask: "Lines 6 and 9 call the same function. Why does only line 9 change <code>city</code>?",
          answer: "Line 6 does not use the return value, so the result is lost. Line 9 stores the return value in <code>city</code>. The square brackets in the output show where the extra spaces are."
        },
        {
          title: "Lists can change inside a function",
          points: [
            "When you pass a list to a function, the function works on the <strong>same</strong> list.",
            "List methods such as <code>.append()</code>, and swapping items by index, change the original list.",
            "To leave the original list unchanged, copy it first with a slice: <code>new_list = old_list[:]</code>."
          ],
          code: 'def add_drink(order):\n    order.append("tea")\n\ndef add_drink_copy(order):\n    new_order = order[:]\n    new_order.append("tea")\n    return new_order\n\nlunch = ["soup", "bread"]\ndinner = ["rice", "beans"]\n\nadd_drink(lunch)\nbigger_dinner = add_drink_copy(dinner)\nprint("lunch:", lunch)\nprint("dinner:", dinner)\nprint("bigger_dinner:", bigger_dinner)',
          ask: "Which original list changed? Why does this matter for <code>bubble_sort()</code> in the assignment?",
          answer: "<code>lunch</code> changed, and <code>dinner</code> did not. <code>bubble_sort()</code> must return a new sorted list, so it needs to copy the list before it swaps any items."
        },
        {
          title: "Pass values in, return values out",
          points: [
            "A function can read a global variable, but the code is clearer when you pass the value in as a parameter.",
            "The <code>global</code> keyword lets a function change a global variable. Avoid it, because it makes functions harder to test.",
            "The clearest pattern is this: pass values in as arguments, and return the result."
          ],
          code: 'def add_points(score, points):\n    return score + points\n\nscore = 0\nscore = add_points(score, 10)\nscore = add_points(score, 5)\nprint(score)\n\nprint(add_points(3, 4))',
          ask: "Line 9 tests the function by itself. Why is this test easy to write?",
          answer: "The function uses only its parameters and returns a result. You call it with any values and check the answer: <code>add_points(3, 4)</code> must return 7."
        }
      ]
    },
    {
      id: "refactor",
      title: "Refactoring and program structure",
      slides: [
        {
          title: "Refactoring: find the tasks",
          points: [
            "<strong>Refactoring</strong> means changing how code is organized without changing what it does.",
            "First, read the script and find each separate task.",
            "If you can describe a block of code in one sentence, that block is a good function."
          ],
          code: 'hours = float(input("Hours worked: "))\nrate = float(input("Hourly rate: "))\n\npay = hours * rate\nif hours > 40:\n    pay = pay + (hours - 40) * rate * 0.5\n\nprint("--- Pay Stub ---")\nprint(f"Hours: {hours}")\nprint(f"Pay:   ${pay:.2f}")',
          inputs: "45\n20",
          ask: "This script has no functions. Which tasks do you see? Give each task a function name.",
          answer: "There are three tasks: collect the input (lines 1 and 2), calculate the pay (lines 4 to 6), and print the pay stub (lines 8 to 10). Possible names are <code>get_hours_and_rate</code>, <code>calculate_pay</code>, and <code>print_stub</code>."
        },
        {
          title: "Docstrings",
          points: [
            "A <strong>docstring</strong> is a string in triple quotes on the first line inside a function.",
            "It describes what the function does, in one clear sentence.",
            "Editors show the docstring when you hover over the function name. <code>help()</code> shows it too."
          ],
          code: 'def miles_to_km(miles):\n    """Return the distance in kilometers."""\n    return miles * 1.609\n\nprint(miles_to_km(10))\nhelp(miles_to_km)',
          ask: "Write a docstring for this function: <code>def is_weekend(day):</code>",
          answer: "One good answer is <code>\"\"\"Return True if the day is Saturday or Sunday.\"\"\"</code>. It says what the function returns."
        },
        {
          title: "main() and the __name__ check",
          points: [
            "Put the code that runs the program inside a function named <code>main()</code>.",
            "Python sets the special variable <code>__name__</code> to <code>\"__main__\"</code> when you run a file directly.",
            "When another file imports your file, <code>__name__</code> is the file name instead, so <code>main()</code> does not run. You will learn about imports in Week 7."
          ],
          code: 'def calculate_pay(hours, rate):\n    """Return the weekly pay, with extra pay after 40 hours."""\n    pay = hours * rate\n    if hours > 40:\n        pay = pay + (hours - 40) * rate * 0.5\n    return pay\n\n\ndef print_stub(hours, pay):\n    """Print a short pay stub."""\n    print("--- Pay Stub ---")\n    print(f"Hours: {hours}")\n    print(f"Pay:   ${pay:.2f}")\n\n\ndef main():\n    hours = float(input("Hours worked: "))\n    rate = float(input("Hourly rate: "))\n    pay = calculate_pay(hours, rate)\n    print_stub(hours, pay)\n\n\nif __name__ == "__main__":\n    main()',
          inputs: "45\n20",
          ask: "Compare this output with the output on the first slide of this section. Is it the same? What happens if you delete the last two lines?",
          answer: "The output is the same, so the refactoring did not change what the program does. Without the last two lines, Python defines the functions but never calls them, so nothing happens."
        }
      ]
    },
    {
      id: "assignment",
      title: "This week's assignment",
      slides: [
        {
          title: "Assignment 6 at a glance",
          points: [
            "Save each part as a separate file in your <code>week-6/assignment-6/</code> folder.",
            "Start with Read First. You read two functions that someone else wrote, you find why each one gives a wrong result, and you write your first test."
          ],
          table: {
            head: ["File", "What it does"],
            rows: [
              ["<code>read_first.txt</code>", "Your Read First answers: predictions, real output, explanations, a test, and fixes for two functions"],
              ["<code>warmup1.py</code>", "<code>greet(name, greeting=\"Hello\")</code>, called three ways. The third call uses a keyword argument."],
              ["<code>warmup2.py</code>", "Two temperature functions that <strong>return</strong> their results. Print the results with one decimal place."],
              ["<code>warmup3.py</code>", "<code>is_valid_score(score)</code> returns True for 0 to 100, including 0 and 100. At least four <code>assert</code> tests come before the <code>input()</code> line."],
              ["<code>mini_project.py</code>", "Your Week 5 Number Cruncher, refactored into six functions"]
            ]
          },
          ask: "In Warmup 3, which four values must your <code>assert</code> tests check?",
          answer: "Test the edge values 0 and 100, which are valid, and one value just outside each edge, such as -1 and 101, which are not valid. If a test fails, fix your function, not the test."
        },
        {
          title: "Refactor the Number Cruncher",
          points: [
            "Create a <strong>new</strong> <code>mini_project.py</code> in <code>week-6</code>. Do not change your Week 5 file.",
            "Except for the <code>numbers</code> list and the call to <code>main()</code>, all of your code goes inside functions."
          ],
          table: {
            head: ["Function", "What it returns"],
            rows: [
              ["<code>find_min(numbers)</code>", "The smallest value, found with a loop and without <code>min()</code>"],
              ["<code>find_max(numbers)</code>", "The largest value, found with a loop and without <code>max()</code>"],
              ["<code>search(numbers, target)</code>", "The index of <code>target</code>, or <code>-1</code>. It does not print anything."],
              ["<code>bubble_sort(numbers)</code>", "A <strong>new</strong> sorted list. The original list stays the same."],
              ["<code>show_menu()</code>", "Prints the menu and returns the user's choice as a string"],
              ["<code>main()</code>", "Nothing. It runs the menu loop and prints the results."]
            ]
          },
          ask: "Which function prints \"Found at index 3\"?",
          answer: "<code>main()</code> prints it. <code>search()</code> only returns the index, and <code>main()</code> decides what message to print."
        },
        {
          title: "Submitting Assignment 6",
          steps: [
            "Merge last week's pull request if it was successful. Then run <code>git checkout main</code> and <code>git pull origin main</code>.",
            "Run <code>git checkout -b assignment-6</code> to create your branch.",
            "Create the <code>week-6/assignment-6/</code> folder and save your five files there: <code>read_first.txt</code>, <code>warmup1.py</code>, <code>warmup2.py</code>, <code>warmup3.py</code>, and <code>mini_project.py</code>.",
            "Run <code>git add .</code>, <code>git commit -m \"your message\"</code>, and <code>git push origin assignment-6</code>.",
            "On GitHub, open a pull request from <code>assignment-6</code> into <code>main</code> on your own fork.",
            "Submit the pull request link (URL1) and your video link (URL2) in CTD Learns."
          ],
          ask: "Which link is URL1: your repository home page or your pull request?",
          answer: "URL1 is your pull request. It looks like <code>github.com/your-username/python-intro-homework/pull/6</code>."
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
      title: "Double it",
      concept: "print() and return",
      code: 'def double(n):\n    print(n * 2)\n\nresult = double(4)\nprint(result)',
      output: "8\nNone",
      explain: [
        "Line 4 calls <code>double(4)</code>. The function prints <code>8</code>.",
        "The function has no <code>return</code> statement, so it returns <code>None</code>.",
        "<code>result</code> stores <code>None</code>, so line 5 prints <code>None</code>."
      ]
    },
    {
      title: "The loud greeting",
      concept: "Reassigning a parameter",
      code: 'def shout(word):\n    word = word.upper() + "!"\n    return word\n\ngreeting = "hello"\nshout(greeting)\nprint(greeting)',
      output: "hello",
      explain: [
        "Inside the function, <code>word</code> is a local variable. Line 2 changes only the local variable.",
        "The function returns <code>\"HELLO!\"</code>, but line 6 does not store the return value.",
        "The variable <code>greeting</code> is still <code>\"hello\"</code>. To keep the result, write <code>greeting = shout(greeting)</code>."
      ]
    },
    {
      title: "Adult or minor",
      concept: "return ends the function",
      code: 'def age_group(age):\n    if age >= 18:\n        return "adult"\n    return "minor"\n    print("Done checking")\n\nprint(age_group(20))\nprint(age_group(12))',
      output: "adult\nminor",
      explain: [
        "For 20, line 3 returns <code>\"adult\"</code>, and the function stops.",
        "For 12, the <code>if</code> is False, so line 4 returns <code>\"minor\"</code>.",
        "Line 5 never runs, because a <code>return</code> always comes first."
      ]
    },
    {
      title: "Tea order",
      concept: "Default values and keyword arguments",
      code: 'def make_tea(kind, sugar=0, size="small"):\n    return f"{size} {kind} tea, {sugar} sugar"\n\nprint(make_tea("green"))\nprint(make_tea("black", 2))\nprint(make_tea("mint", size="large"))',
      output: "small green tea, 0 sugar\nsmall black tea, 2 sugar\nlarge mint tea, 0 sugar",
      explain: [
        "Line 4 gives only <code>kind</code>, so <code>sugar</code> and <code>size</code> use their default values.",
        "Line 5 gives two arguments. They go to <code>kind</code> and <code>sugar</code>, in order.",
        "Line 6 uses the keyword argument <code>size=\"large\"</code>. It skips <code>sugar</code>, so <code>sugar</code> keeps its default value, 0."
      ]
    },
    {
      title: "When does it run?",
      concept: "Defining and calling",
      code: 'print("Start")\n\ndef announce():\n    print("Doors are open")\n\nprint("Middle")\nannounce()\nprint("End")',
      output: "Start\nMiddle\nDoors are open\nEnd",
      explain: [
        "Lines 3 and 4 define the function, but they do not run its body.",
        "The body runs only when line 7 calls <code>announce()</code>.",
        "So \"Doors are open\" appears after \"Middle\", not after \"Start\"."
      ]
    },
    {
      title: "The shared cart",
      concept: "Lists inside functions",
      code: 'def add_item(cart, item):\n    cart.append(item)\n\nmy_cart = ["rice"]\nadd_item(my_cart, "beans")\nprint(my_cart)',
      output: "['rice', 'beans']",
      explain: [
        "The parameter <code>cart</code> and the variable <code>my_cart</code> are two names for the <strong>same</strong> list.",
        "<code>.append()</code> changes that list, so the change is visible outside the function.",
        "Compare this with \"The loud greeting\". Assigning a new value to a parameter changes only the local variable, but a list method changes the original list."
      ]
    },
    {
      title: "What is my name?",
      concept: "The __name__ variable",
      code: 'def main():\n    print("Running main")\n\nprint(__name__)\nif __name__ == "__main__":\n    main()',
      output: "__main__\nRunning main",
      explain: [
        "When you run a file directly, Python sets <code>__name__</code> to <code>\"__main__\"</code>.",
        "The <code>if</code> condition is True, so <code>main()</code> runs.",
        "If another file imported this file, <code>__name__</code> would be the file name, and <code>main()</code> would not run."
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
      title: "The missing subtotal",
      code: 'def receipt_total(price, quantity):\n    subtotal = price * quantity\n    return subtotal + 2.50\n\ntotal = receipt_total(4.00, 3)\nprint(f"Subtotal: ${subtotal:.2f}")\nprint(f"Total: ${total:.2f}")',
      traceback: 'Traceback (most recent call last):\n  File "main.py", line 6, in <module>\n    print(f"Subtotal: ${subtotal:.2f}")\n                        ^^^^^^^^\nNameError: name \'subtotal\' is not defined',
      where: 6,
      what: "NameError",
      why: "<code>subtotal</code> is a local variable inside <code>receipt_total()</code>. It stops existing when the function returns, so line 6 cannot use it.",
      fix: 'def get_subtotal(price, quantity):\n    return price * quantity\n\nsubtotal = get_subtotal(4.00, 3)\ntotal = subtotal + 2.50\nprint(f"Subtotal: ${subtotal:.2f}")\nprint(f"Total: ${total:.2f}")',
      takeaway: "Only the returned value leaves a function. If you need a value outside the function, return it and store it in a variable."
    },
    {
      title: "The shipping label",
      code: 'def shipping_label(name, city, zip_code):\n    return f"{name}\\n{city} {zip_code}"\n\nprint(shipping_label("Lena Ortiz", "Fresno"))',
      traceback: 'Traceback (most recent call last):\n  File "main.py", line 4, in <module>\n    print(shipping_label("Lena Ortiz", "Fresno"))\n          ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\nTypeError: shipping_label() missing 1 required positional argument: \'zip_code\'',
      where: 4,
      what: "TypeError",
      why: "The function has three parameters, but the call gives only two arguments. Python fills <code>name</code> and <code>city</code>, and nothing is left for <code>zip_code</code>.",
      fix: 'def shipping_label(name, city, zip_code):\n    return f"{name}\\n{city} {zip_code}"\n\nprint(shipping_label("Lena Ortiz", "Fresno", "93721"))',
      takeaway: "The message names the missing parameter. Compare the call with the <code>def</code> line and count the arguments."
    },
    {
      title: "The missing share",
      silent: true,
      code: 'def split_bill(total, people):\n    share = total / people\n\nprint(f"Each person pays: {split_bill(60, 4)}")',
      traceback: 'Each person pays: None',
      expected: "A bill of 60 split between 4 people is 15.0 for each person.",
      where: 2,
      what: "No error, but the answer is wrong",
      why: "Line 2 calculates the share and stores it in a local variable, but the function never returns it. A function with no <code>return</code> statement returns <code>None</code>.",
      fix: 'def split_bill(total, people):\n    return total / people\n\nprint(f"Each person pays: {split_bill(60, 4)}")',
      takeaway: "When you see <code>None</code> where you expected a value, check the function for a missing <code>return</code>."
    },
    {
      title: "The delivery fee",
      code: 'def delivery_fee(miles):\n    print(miles * 1.5)\n\norder_total = 24 + delivery_fee(4)\nprint(f"Order total: ${order_total:.2f}")',
      traceback: 'Traceback (most recent call last):\n  File "main.py", line 4, in <module>\n    order_total = 24 + delivery_fee(4)\n                  ~~~^~~~~~~~~~~~~~~~~\nTypeError: unsupported operand type(s) for +: \'int\' and \'NoneType\'',
      where: 4,
      what: "TypeError",
      why: "This message is confusing. <code>NoneType</code> is the type of <code>None</code>. <code>delivery_fee()</code> prints <code>6.0</code> but returns <code>None</code>, so line 4 tries to calculate <code>24 + None</code>.",
      fix: 'def delivery_fee(miles):\n    return miles * 1.5\n\norder_total = 24 + delivery_fee(4)\nprint(f"Order total: ${order_total:.2f}")',
      takeaway: "When an error message mentions <code>NoneType</code>, a value is <code>None</code>. Often a function prints its result instead of returning it."
    },
    {
      title: "Tax on the price",
      code: 'def add_tax(price):\n    return price * 1.08\n\ncost = input("Price of the item? ")\nprint(f"With tax: ${add_tax(cost):.2f}")',
      input: "20",
      traceback: 'Traceback (most recent call last):\n  File "main.py", line 5, in <module>\n    print(f"With tax: ${add_tax(cost):.2f}")\n                        ^^^^^^^^^^^^^\n  File "main.py", line 2, in add_tax\n    return price * 1.08\n           ~~~~~~^~~~~~\nTypeError: can\'t multiply sequence by non-int of type \'float\'',
      where: 2,
      what: "TypeError",
      why: "The error happens on line 2, inside the function. The cause is on line 4: <code>input()</code> returns a string, so <code>price</code> is <code>\"20\"</code>, and Python cannot multiply text by 1.08.",
      fix: 'def add_tax(price):\n    return price * 1.08\n\ncost = float(input("Price of the item? "))\nprint(f"With tax: ${add_tax(cost):.2f}")',
      fixInput: "20",
      takeaway: "This error message has two frames. The last frame shows where the error happened. The frame above it shows which call sent the bad value."
    },
    {
      title: "Booking a room",
      code: 'def book_room(nights=1, guest_name):\n    return f"{guest_name}: {nights} night(s)"\n\nprint(book_room(2, "Omar"))',
      traceback: '  File "main.py", line 1\n    def book_room(nights=1, guest_name):\n                            ^^^^^^^^^^\nSyntaxError: parameter without a default follows parameter with a default',
      where: 1,
      what: "SyntaxError",
      why: "A parameter with a default value (<code>nights=1</code>) comes before a parameter without one (<code>guest_name</code>). Parameters with default values must come last.",
      fix: 'def book_room(guest_name, nights=1):\n    return f"{guest_name}: {nights} night(s)"\n\nprint(book_room("Omar", 2))',
      takeaway: "When you change the order of parameters, also change the order of the arguments in every call."
    },
    {
      title: "Selling from stock",
      code: 'stock = 12\n\ndef sell(quantity):\n    stock = stock - quantity\n\nsell(3)\nprint(stock)',
      traceback: 'Traceback (most recent call last):\n  File "main.py", line 6, in <module>\n    sell(3)\n  File "main.py", line 4, in sell\n    stock = stock - quantity\n            ^^^^^\nUnboundLocalError: cannot access local variable \'stock\' where it is not associated with a value',
      where: 4,
      what: "UnboundLocalError",
      why: "This message is confusing. Line 4 assigns to <code>stock</code>, so Python treats <code>stock</code> as a local variable for the whole function. The local variable has no value yet when Python reads it on the right side of <code>=</code>.",
      fix: 'def sell(stock, quantity):\n    return stock - quantity\n\nstock = 12\nstock = sell(stock, 3)\nprint(stock)',
      takeaway: "Do not use <code>global</code> to fix this. Pass the value in as an argument, return the new value, and store it."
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
      title: "The refactored Number Cruncher",
      section: "Assignment Part 2",
      request: "Refactor my number menu program into functions: find_min, find_max, search, bubble_sort, show_menu, and main.",
      requirements: [
        "<code>find_min</code> and <code>find_max</code> use loops, without <code>min()</code> or <code>max()</code>",
        "<code>search(numbers, target)</code> <strong>returns</strong> the index or -1, and <code>main()</code> prints the message",
        "<code>bubble_sort(numbers)</code> returns a <strong>new</strong> sorted list and does not change the original",
        "No logic outside functions, except the <code>numbers</code> list and the call to <code>main()</code>"
      ],
      code: 'numbers = [42, 7, 19, 3, 88, 25]\n\ndef find_min(numbers):\n    smallest = numbers[0]\n    for n in numbers:\n        if n < smallest:\n            smallest = n\n    return smallest\n\ndef find_max(numbers):\n    largest = numbers[0]\n    for n in numbers:\n        if n > largest:\n            largest = n\n    return largest\n\ndef search(numbers, target):\n    for i in range(len(numbers)):\n        if numbers[i] == target:\n            print(f"Found at index {i}")\n            return i\n    print("Not found")\n    return -1\n\ndef bubble_sort(numbers):\n    swapped = True\n    while swapped:\n        swapped = False\n        for i in range(len(numbers) - 1):\n            if numbers[i] > numbers[i + 1]:\n                numbers[i], numbers[i + 1] = numbers[i + 1], numbers[i]\n                swapped = True\n    return numbers\n\ndef show_menu():\n    print("1. Min  2. Max  3. Search  4. Sort  5. Quit")\n    return input("Choose: ")\n\ndef main():\n    while True:\n        choice = show_menu()\n        if choice == "1":\n            print("Minimum:", find_min(numbers))\n        elif choice == "2":\n            print("Maximum:", find_max(numbers))\n        elif choice == "3":\n            target = int(input("Number to find: "))\n            search(numbers, target)\n        elif choice == "4":\n            print("Sorted:", bubble_sort(numbers))\n        elif choice == "5":\n            print("Goodbye!")\n            break\n\nmain()',
      testInput: "3\n88\n4\n3\n88\n5",
      sampleInput: "3\n88\n4\n3\n88\n5",
      sampleOutput: "1. Min  2. Max  3. Search  4. Sort  5. Quit\nChoose: 3\nNumber to find: 88\nFound at index 4\n1. Min  2. Max  3. Search  4. Sort  5. Quit\nChoose: 4\nSorted: [3, 7, 19, 25, 42, 88]\n1. Min  2. Max  3. Search  4. Sort  5. Quit\nChoose: 3\nNumber to find: 88\nFound at index 5\n1. Min  2. Max  3. Search  4. Sort  5. Quit\nChoose: 5\nGoodbye!",
      issues: [
        {
          lines: [20, 22, 48],
          title: "search() prints the message itself",
          detail: "The assignment says that <code>search()</code> only returns the index. <code>main()</code> should store the result and print \"Found at index X\" or \"Not found\". Line 48 ignores the return value completely."
        },
        {
          lines: [31, 33],
          title: "bubble_sort() changes the original list",
          detail: "Line 31 swaps items in the list that was passed in, so the global <code>numbers</code> list is sorted too. Look at the sample output: 88 was at index 4 before the sort and at index 5 after it. Copy the list first with <code>numbers[:]</code>, and then sort and return the copy."
        }
      ],
      strengths: [
        "All six required functions exist, with the exact names and parameters.",
        "<code>find_min</code> and <code>find_max</code> use loops instead of <code>min()</code> and <code>max()</code>.",
        "The bubble sort uses the <code>swapped</code> flag, so it stops when a pass makes no swaps.",
        "<code>show_menu()</code> returns the choice instead of storing it in a global variable."
      ],
      followUp: "The output looks correct for every single option. Which test showed the bubble sort problem? What would you add to your request so the AI returns a new list?"
    },
    {
      title: "The temperature converter",
      section: "Assignment Warmup 2",
      request: "Write two Python functions that convert Celsius to Fahrenheit and Fahrenheit to Celsius.",
      requirements: [
        "<code>celsius_to_fahrenheit(c)</code> uses <code>(c * 9/5) + 32</code>",
        "<code>fahrenheit_to_celsius(f)</code> uses <code>(f - 32) * 5/9</code>",
        "Both functions <strong>return</strong> their result",
        "The results are printed with f-strings and rounded to one decimal place"
      ],
      code: 'def celsius_to_fahrenheit(c):\n    print(f"{c}°C = {(c * 9/5) + 32}°F")\n\ndef fahrenheit_to_celsius(f):\n    print(f"{f}°F = {(f - 32) * 5/9}°C")\n\ncelsius_to_fahrenheit(0)\ncelsius_to_fahrenheit(100)\nfahrenheit_to_celsius(72)',
      sampleOutput: "0°C = 32.0°F\n100°C = 212.0°F\n72°F = 22.22222222222222°C",
      issues: [
        {
          lines: [2, 5],
          title: "The functions print instead of returning",
          detail: "Both functions print the result and return <code>None</code>. The rest of the program cannot use the converted value. Each function should <code>return</code> the result, and the code outside should print it."
        },
        {
          lines: [5],
          title: "The result is not rounded to one decimal place",
          detail: "The sample output shows <code>22.22222222222222</code>. Use <code>:.1f</code> in the f-string to show <code>22.2</code>."
        }
      ],
      strengths: [
        "Both formulas are exactly the ones the assignment gives.",
        "The function names match the assignment.",
        "The f-strings make the output easy to read."
      ],
      followUp: "The first two lines of output look correct. How could you test whether a function returns its result or only prints it?"
    },
    {
      title: "The score checker",
      section: "Assignment Warmup 3",
      request: "Write a Python function is_valid_score that checks if a score is valid, add some assert tests, and ask the user for a score.",
      requirements: [
        "<code>is_valid_score(score)</code> returns True for a whole number from 0 to 100, <strong>including</strong> 0 and 100",
        "At least four <code>assert</code> tests come before the <code>input()</code> line. They test 0 and 100 and one value just outside each edge.",
        "The input is converted with <code>int()</code> and checked by the function inside an <code>if</code> statement",
        "It prints exactly <code>Valid score.</code> or <code>Invalid score — must be between 0 and 100.</code>"
      ],
      code: 'def is_valid_score(score):\n    if score > 0 and score < 100:\n        return True\n    else:\n        return False\n\nassert is_valid_score(50) == True\nassert is_valid_score(150) == False\n\nscore = int(input("Enter a score: "))\nif is_valid_score(score):\n    print("Valid score.")\nelse:\n    print("Invalid score.")',
      testInput: "100",
      sampleInput: "100",
      sampleOutput: "Enter a score: 100\nInvalid score.",
      issues: [
        {
          lines: [2],
          title: "0 and 100 are rejected",
          detail: "<code>&gt;</code> and <code>&lt;</code> leave out the end values, so a perfect score of 100 is \"invalid\". Use <code>score &gt;= 0 and score &lt;= 100</code>."
        },
        {
          lines: [7, 8],
          title: "The tests do not check the edges",
          detail: "There are only two tests, and 50 and 150 are far from the edges, so both tests pass even though the function has a bug. Test 0, 100, -1, and 101. The test <code>assert is_valid_score(100) == True</code> would fail and show the bug."
        },
        {
          lines: [14],
          title: "The invalid message is different",
          detail: "The assignment gives the exact message: <code>Invalid score — must be between 0 and 100.</code>"
        }
      ],
      strengths: [
        "The function returns True or False instead of printing, so it can be tested with <code>assert</code>.",
        "The tests come before the <code>input()</code> line, so they run first.",
        "It calls the function inside an <code>if</code> statement, as the assignment asks."
      ],
      followUp: "Every test passes, but the function has a bug. What does that tell you about the tests? Which four values would you test, and why?"
    }
  ],

  // ------------------------------------------------------------------
  // BUG CLINIC: common problems this week and a submission checklist
  // ------------------------------------------------------------------
  bugClinic: {
    commonProblems: [
      { q: "Did you explain <em>why</em> each bug happens, and not only <em>what</em> the output was? Your predictions are not graded. Your explanations, your test, and your fixes are graded.", tag: "Read First" },
      { q: "Did a test fail, and did you change the expected value so that it passes? Check the expected value by hand. If it is correct, fix the function, not the test.", tag: "assert" },
      { q: "Does a variable show <code>None</code>? Check whether the function uses <code>print()</code> where it should use <code>return</code>.", tag: "return vs print" },
      { q: "Does every path through your function reach a <code>return</code> statement?", tag: "None" },
      { q: "Did you store the return value? <code>total = add(total, 5)</code> keeps the result, and <code>add(total, 5)</code> loses it.", tag: "Scope" },
      { q: "Are you using a variable outside the function where you created it? Return the value instead.", tag: "NameError" },
      { q: "Does your <code>bubble_sort()</code> copy the list with <code>[:]</code> before it swaps items? Print <code>numbers</code> after a sort to check.", tag: "Mini-project" },
      { q: "Does <code>search()</code> only return the index? The \"Found\" or \"Not found\" message belongs in <code>main()</code>.", tag: "Mini-project" },
      { q: "Is there any code outside your functions, except the <code>numbers</code> list and the call to <code>main()</code>?", tag: "Mini-project" },
      { q: "Does your third <code>greet()</code> call use a keyword argument, such as <code>greeting=\"Hi\"</code>?", tag: "Warmup 1" },
      { q: "Does <code>is_valid_score()</code> accept 0 and 100? Do your four <code>assert</code> tests check 0, 100, and one value just outside each edge, such as -1 and 101?", tag: "Warmup 3" },
      { q: "Do your <code>assert</code> tests come <em>before</em> the <code>input()</code> line, so they run first?", tag: "Warmup 3" },
      { q: "Are you using <code>global</code>? Pass the value in as an argument and return the new value instead.", tag: "Scope" }
    ],
    submitChecklist: [
      "read_first.txt has all five answers for Task A, including the last line of the error message, and all four answers for Task B.",
      "In read_first.txt, each explanation says why the bug happens, and each fix is written out. The Task B fix uses return, not global.",
      "warmup1.py defines greet(name, greeting=\"Hello\") and calls it three ways, including once with a keyword argument.",
      "warmup2.py has two functions that return their results, and the results print with one decimal place.",
      "warmup3.py has is_valid_score() that returns True or False, converts the input with int(), and prints the exact messages.",
      "warmup3.py has at least four assert tests before the input() line (0, 100, and one value just outside each edge), and no test fails.",
      "mini_project.py is a new file with find_min, find_max, search, bubble_sort, show_menu, and main.",
      "In mini_project.py, search() returns the index or -1, bubble_sort() returns a new list, and there is no min() or max().",
      "Every file runs from the terminal with python, from top to bottom, without an error.",
      "Your files are in week-6/assignment-6/ on the assignment-6 branch, and you pushed your last commit.",
      "The pull request is open, and you copied its link (URL1).",
      "You recorded your video reflection and copied its link (URL2)."
    ]
  }
});
