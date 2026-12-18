/*
  Python Intro — Week 9: External Libraries and APIs
  --------------------------------------------------
  Everything students see during this week's sessions lives in this file.
  Rules for writing content are in week-01.js and MAINTAINING.md.

  Source: python-intro-v1, branch engineering_judgement (commit 3807fb2).

  Taught by the end of Week 9 (cumulative):
  Weeks 1–7: types, input()/print(), conversion, operators, f-strings, string
  methods; the terminal, venv basics, local Git (branch, add, commit, push, PR);
  if/elif/else, truthy/falsy; lists, tuples, dicts (.get(), .items()), sets;
  for/while, break/continue, range(), enumerate(), list comprehensions,
  sorted()/min()/max()/sum()/len(); functions, return, default parameters,
  scope, docstrings, if __name__ == "__main__"; assert; open() and with, csv,
  os, datetime, import styles.
  Week 8: try/except/else/finally, "as e", raise, logging, defensive
  programming, guard clauses, None checks, assert, safe defaults, pip, venv,
  requirements.txt, pytest (test_ files and functions, running pytest,
  reading pass/fail reports, success and failure paths, keeping input() out of
  imported code with the main guard).
  Week 9: pip install requests, requests.get(), the Response object,
  status codes (200/400/401/404/429/500), .text vs .json(), the JSON-to-Python
  type mapping, query parameters with params={}, headers, API keys read with
  os.environ.get() and sent as "Authorization: Bearer <key>",
  requests.exceptions.RequestException, raise_for_status(), nested JSON
  (["data"]["objects"], ["names"]["common"], ["capitals"][0]["name"]),
  .get() with a default, the "A if condition else B" expression, the transform
  pattern (raw JSON to a clean list of dicts), a fetch-and-return function,
  separating fetching from parsing, json.load() with encoding="utf-8",
  testing a parser with pytest and a saved response, sorted(key=lambda ...,
  reverse=True), the :, number format (both used in the lesson code), and paging
  with offset and ["data"]["meta"]["more"] (the mini-project fetch requires it).
  NOT taught yet: POST requests, .env files and python-dotenv, classes, pandas, matplotlib.

  Offline practice: the live editor has no requests library, no pytest, and
  no network. Code that calls requests.get() uses run: false, with output
  copied from the lessons or produced locally. pytest files use run: false,
  and their reports (lang: "bash") come from real pytest 9.2.0 runs on
  Python 3.12 against the same sample_books.json shown here. Only the folder
  paths in those reports were changed to /Users/you/... Runnable practice
  reads SAVED JSON from "files" with json.load / json.loads.

  Read First (graded) uses sample_countries.json and an AI-written
  country_data.py. Do not reuse that data or solve those tasks here. The
  nested-JSON practice uses sample_books.json, a made-up library API
  response written for these examples.
*/
CTD.registerWeek({
  course: "python-intro",
  week: 9,
  title: "External Libraries and APIs",
  environment: "VS Code and the terminal",

  objectives: [
    "Make a GET request with requests.get() and parse the JSON response",
    "Read API documentation and a saved JSON response before you write code, and handle common HTTP status codes",
    "Navigate nested JSON and build a clean list of dictionaries from API data",
    "Test a parsing function with pytest and a saved response, without calling the API"
  ],

  beforeNextSession: [
    "If your Assignment 8 pull request was successful, merge it. Then run git pull origin main.",
    "Sign up for a free REST Countries API key, and store it in the REST_COUNTRIES_API_KEY environment variable. Do not put the key in your code.",
    "Create an assignment-9 branch, and do your work in a week-9/assignment-9 folder.",
    "Copy week-9/data/sample_countries.json into your assignment-9 folder, and write your Read First answers in read_first.txt.",
    "Finish the three warmups, the Country Explorer CLI (mini_project.py), and its tests (test_mini_project.py).",
    "Push your branch and open a pull request into main in your own fork. This link is URL1.",
    "Record your 3 to 5 minute video reflection (URL2), and submit both links in CTD Learns."
  ],

  // ------------------------------------------------------------------
  // SUGGESTED PLANS (60 minutes, in 5-minute steps). Block ids: checkin, teach-<section id>,
  // predict, errorDetective, aiReview, bugClinic, wrapup.
  // early = Wed/Thu, mid = Fri–Sun, late = Mon/Tue
  // ------------------------------------------------------------------
  plans: {
    early: [
      ["checkin", 5], ["teach-requests", 10], ["predict", 10], ["teach-calling", 10],
      ["teach-nested", 10], ["errorDetective", 10], ["wrapup", 5]
    ],
    mid: [
      ["checkin", 5], ["teach-transform", 10], ["teach-testing", 10],
      ["aiReview", 15], ["bugClinic", 15], ["wrapup", 5]
    ],
    late: [
      ["checkin", 5], ["teach-testing", 10], ["bugClinic", 35], ["wrapup", 10]
    ]
  },

  // ------------------------------------------------------------------
  // TEACH: concept slides. Each section can be its own block in the plan.
  // code = starter code for the live editor (every snippet was run in Python 3.12)
  // run: false = shown but not run (requests and pytest are not in the browser editor)
  // ------------------------------------------------------------------
  slides: [
    {
      id: "requests",
      title: "requests and responses",
      slides: [
        {
          title: "Your first GET request",
          points: [
            "Install the library first. With your virtual environment active, run <code>pip install requests</code>, and then <code>pip freeze &gt; requirements.txt</code>.",
            "A <strong>GET request</strong> asks a server to send data. Your browser sends one every time you open a web page.",
            "<code>requests.get()</code> returns a <strong>Response object</strong>. When you print the object, you see only the status code.",
            "<code>response.json()</code> gives you the data. The age and count change over time, because the data is live."
          ],
          code: 'import requests\n\nresponse = requests.get("https://api.agify.io/?name=michael")\nprint(response)\nprint("Status code:", response.status_code)\nprint(response.json())',
          run: false,
          output: "<Response [200]>\nStatus code: 200\n{'name': 'michael', 'age': 40, 'count': 112758}",
          ask: "Line 4 prints <code>&lt;Response [200]&gt;</code>. Why does it not print the data?",
          answer: "<code>response</code> is a Response object, which holds the status code, the body, and more. To get the data, call <code>response.json()</code>, as line 6 does."
        },
        {
          title: "HTTP status codes",
          points: [
            "Every response has a three-digit <strong>status code</strong>. Check it before you use the data.",
            "Codes that start with 4 mean that something is wrong with your request. Codes that start with 5 mean that the server has a problem."
          ],
          table: {
            head: ["Code", "Meaning", "What it tells you"],
            rows: [
              ["<code>200</code>", "OK", "The request worked. The data is in the response."],
              ["<code>400</code>", "Bad Request", "Something in your request is wrong, such as a parameter."],
              ["<code>401</code>", "Unauthorized", "The server needs an API key, or the key is wrong."],
              ["<code>404</code>", "Not Found", "The URL does not exist."],
              ["<code>429</code>", "Too Many Requests", "You sent too many requests in a short time."],
              ["<code>500</code>", "Internal Server Error", "Something went wrong on the server."]
            ]
          },
          code: 'def describe(status_code):\n    if status_code == 200:\n        return "OK: the data is in the response."\n    if status_code == 401:\n        return "Unauthorized: check your API key."\n    if status_code == 404:\n        return "Not found: check the URL."\n    if status_code >= 500:\n        return "Server error: try again later."\n    return f"Unexpected status code: {status_code}"\n\nfor code in [200, 401, 503]:\n    print(code, describe(code))',
          ask: "Your request to REST Countries returns 401. Is the problem in your code or on the server? How can you tell?",
          answer: "The problem is in your request, because the code starts with 4. For REST Countries, 401 usually means that the API key is missing from the request."
        },
        {
          title: ".text or .json()",
          points: [
            "<code>response.text</code> is the body as one long <strong>string</strong>.",
            "<code>response.json()</code> reads that string and returns Python <strong>dicts and lists</strong>. This step is called <strong>parsing</strong>.",
            "The editor on this screen cannot reach the internet. Instead, it uses saved JSON and the <code>json</code> module, which does the same parsing: <code>json.loads(text)</code>."
          ],
          code: 'import json\n\ntext = \'{"name": "michael", "age": 40, "count": 112758}\'\nprint(type(text))\nprint(text[0:12])\n\ndata = json.loads(text)\nprint(type(data))\nprint(data["age"])',
          ask: "Add <code>print(text[\"age\"])</code> at the end, and run the code. What happens, and why?",
          answer: "Python raises <code>TypeError: string indices must be integers, not 'str'</code>. <code>text</code> is a string, so it accepts only positions, such as <code>text[0]</code>. Parse it first, and then use the key."
        },
        {
          title: "JSON and Python types",
          points: [
            "<strong>JSON</strong> is the most common format for data on the web. It looks almost the same as Python dicts and lists.",
            "When Python parses JSON, it converts every value with the table below."
          ],
          table: {
            head: ["JSON", "Python", "Example"],
            rows: [
              ["Object <code>{ }</code>", "<code>dict</code>", "<code>{\"city\": \"Raleigh\"}</code>"],
              ["Array <code>[ ]</code>", "<code>list</code>", "<code>[\"park\", \"free\"]</code>"],
              ["String", "<code>str</code>", "<code>\"Raleigh\"</code>"],
              ["Number", "<code>int</code> or <code>float</code>", "<code>4.5</code>"],
              ["<code>true</code> / <code>false</code>", "<code>True</code> / <code>False</code>", ""],
              ["<code>null</code>", "<code>None</code>", ""]
            ]
          },
          code: 'import json\n\ntext = \'{"city": "Raleigh", "open": true, "rating": 4.5, "tags": ["park", "free"], "closed_on": null}\'\nplace = json.loads(text)\nprint(place)\nprint(place["open"], place["closed_on"])\nprint(place["tags"][0])',
          ask: "Compare the JSON text on line 3 with the printed dict. Which values changed?",
          answer: "<code>true</code> became <code>True</code>, and <code>null</code> became <code>None</code>. Python also prints the strings with single quotes."
        }
      ]
    },
    {
      id: "calling",
      title: "Calling an API",
      slides: [
        {
          title: "APIs and query parameters",
          points: [
            "An <strong>API</strong> is a set of URLs that programs can call to get data in a predictable format.",
            "Read the API documentation first, especially the <strong>example response</strong>. It shows the structure that you will parse.",
            "<strong>Query parameters</strong> come after the <code>?</code> in a URL, and <code>&amp;</code> separates them.",
            "Pass them with <code>params={}</code>. <code>requests</code> builds the URL for you and encodes special characters."
          ],
          code: 'import requests\n\nurl = "https://api.open-meteo.com/v1/forecast"\nparams = {"latitude": 35.99, "longitude": -78.9, "current_weather": True}\nresponse = requests.get(url, params=params)\nprint(response.url)',
          run: false,
          output: "https://api.open-meteo.com/v1/forecast?latitude=35.99&longitude=-78.9&current_weather=True",
          ask: "Which part of the printed URL came from the <code>params</code> dictionary?",
          answer: "Everything after the <code>?</code> came from the dictionary. Each key and value became <code>key=value</code>, with <code>&amp;</code> between them."
        },
        {
          title: "Two ways a request can fail",
          points: [
            "<strong>The request never reaches the server.</strong> The internet is down, or the URL is wrong. <code>requests</code> raises an exception, such as a <code>ConnectionError</code>.",
            "<strong>The server answers with an error code.</strong> The status code tells you what went wrong.",
            "Handle both: catch <code>requests.exceptions.RequestException</code>, and check the status code."
          ],
          code: 'import requests\n\ntry:\n    response = requests.get("https://api.agify.io/", params={"name": "amara"})\n    if response.status_code != 200:\n        print(f"Request failed: status {response.status_code}")\n    else:\n        data = response.json()\n        print(data)\nexcept requests.exceptions.RequestException:\n    print("Error: Could not reach the server. Check your connection and try again.")',
          run: false,
          ask: "Which lines handle a 404 response? Which lines handle a lost internet connection?",
          answer: "Lines 5 and 6 handle a 404, because the server answered. Lines 10 and 11 handle a lost connection, because then there is no response at all."
        },
        {
          title: "raise_for_status()",
          points: [
            "<code>response.raise_for_status()</code> raises an <code>HTTPError</code> for any 4xx or 5xx status code. For 200, it does nothing.",
            "<code>HTTPError</code> is one kind of <code>RequestException</code>, so one <code>except</code> catches network errors and error codes.",
            "This example forgot the API key, so the server answered with 401."
          ],
          code: 'import requests\n\nurl = "https://api.restcountries.com/countries/v5/region/Europe"\ntry:\n    response = requests.get(url)\n    response.raise_for_status()\n    countries = response.json()["data"]["objects"]\nexcept requests.exceptions.RequestException as e:\n    print(f"Error: {e}")',
          run: false,
          output: "Error: 401 Client Error: Unauthorized for url: https://api.restcountries.com/countries/v5/region/Europe",
          ask: "Why is <code>except requests.exceptions.HTTPError</code> alone not enough?",
          answer: "<code>HTTPError</code> covers only error status codes. If the request never reaches the server, <code>requests</code> raises a <code>ConnectionError</code>, and <code>except HTTPError</code> does not catch it. <code>RequestException</code> catches both."
        },
        {
          title: "Keep your API key out of your code",
          points: [
            "The REST Countries API needs a free <strong>API key</strong>. The key identifies your account.",
            "Store the key in an <strong>environment variable</strong>, and read it with <code>os.environ.get()</code>. Your repository is public, so never paste the key into a .py file.",
            "Send the key in an <code>Authorization</code> header. The word <code>Bearer</code> and a space come before the key.",
            "If your key is ever exposed, delete it on the API Keys page and create a new one."
          ],
          table: {
            head: ["Your terminal", "Set the variable (once in each new terminal)"],
            rows: [
              ["macOS or Linux", "<code>export REST_COUNTRIES_API_KEY=\"paste-your-key-here\"</code>"],
              ["Windows PowerShell", "<code>$env:REST_COUNTRIES_API_KEY=\"paste-your-key-here\"</code>"]
            ]
          },
          code: 'import os\n\napi_key = os.environ.get("REST_COUNTRIES_API_KEY")\nif not api_key:\n    print("No API key found. Set REST_COUNTRIES_API_KEY and try again.")\nelse:\n    headers = {"Authorization": f"Bearer {api_key}"}\n    print("The key is ready to send.")',
          run: false,
          output: "No API key found. Set REST_COUNTRIES_API_KEY and try again.",
          ask: "You set the variable yesterday. Today the script prints \"No API key found.\" What happened?",
          answer: "The variable lasts only for one terminal session. Today you opened a new terminal, so set the variable again before you run the script."
        }
      ]
    },
    {
      id: "nested",
      title: "Navigating nested JSON",
      slides: [
        {
          title: "Read the data before you write the code",
          points: [
            "<code>sample_books.json</code> is a saved response from a made-up library API. We wrote it for these examples, so it is short.",
            "<code>json.load(file)</code> reads a JSON file and turns it into Python dicts and lists. It does the same parsing as <code>response.json()</code>.",
            "<code>encoding=\"utf-8\"</code> makes sure that names with accents, such as García Márquez, load correctly on every computer.",
            "Before you write code, ask this question about each value: is it a dict, a list, or a plain value?"
          ],
          code: 'import json\n\nwith open("sample_books.json", encoding="utf-8") as file:\n    data = json.load(file)\n\nprint(type(data))\nprint(data.keys())\nbooks = data["results"]\nprint(type(books), len(books))',
          files: { "sample_books.json": '{\n  "status": "ok",\n  "results": [\n    {"id": 101, "info": {"title": "Things Fall Apart", "language": "English"}, "authors": [{"name": "Chinua Achebe"}], "copies": 4},\n    {"id": 102, "info": {"title": "One Hundred Years of Solitude", "language": "Spanish"}, "authors": [{"name": "Gabriel García Márquez"}], "copies": 2},\n    {"id": 103, "info": {"title": "One Thousand and One Nights", "language": "Arabic"}, "authors": [], "copies": 1},\n    {"id": 104, "info": {"title": "Good Omens", "language": "English"}, "authors": [{"name": "Terry Pratchett"}, {"name": "Neil Gaiman"}], "copies": 5},\n    {"id": 105, "info": {"title": "Beowulf", "language": "Old English"}, "copies": 3}\n  ],\n  "count": 5\n}\n' },
          ask: "Why does <code>for book in data:</code> not loop over the books?",
          answer: "<code>data</code> is a dict with three keys. A loop over a dict gives its keys, so the loop gives the strings <code>\"status\"</code>, <code>\"results\"</code>, and <code>\"count\"</code>."
        },
        {
          title: "Chaining lookups",
          points: [
            "<code>\"info\"</code> is a dict, so you add a key: <code>[\"info\"][\"title\"]</code>.",
            "<code>\"authors\"</code> is a <strong>list of dicts</strong>, because a book can have more than one author. Take an item first, and then the key: <code>[\"authors\"][0][\"name\"]</code>.",
            "Read a chain from left to right. Each step returns a new value, and the next step works on that value."
          ],
          code: 'import json\n\nwith open("sample_books.json", encoding="utf-8") as file:\n    books = json.load(file)["results"]\n\nomens = books[3]\nprint(omens["info"])\nprint(omens["info"]["title"])\nprint(omens["authors"])\nprint(omens["authors"][1]["name"])',
          files: { "sample_books.json": '{\n  "status": "ok",\n  "results": [\n    {"id": 101, "info": {"title": "Things Fall Apart", "language": "English"}, "authors": [{"name": "Chinua Achebe"}], "copies": 4},\n    {"id": 102, "info": {"title": "One Hundred Years of Solitude", "language": "Spanish"}, "authors": [{"name": "Gabriel García Márquez"}], "copies": 2},\n    {"id": 103, "info": {"title": "One Thousand and One Nights", "language": "Arabic"}, "authors": [], "copies": 1},\n    {"id": 104, "info": {"title": "Good Omens", "language": "English"}, "authors": [{"name": "Terry Pratchett"}, {"name": "Neil Gaiman"}], "copies": 5},\n    {"id": 105, "info": {"title": "Beowulf", "language": "Old English"}, "copies": 3}\n  ],\n  "count": 5\n}\n' },
          ask: "What would <code>omens[\"authors\"][1]</code> print without <code>[\"name\"]</code>?",
          answer: "It would print <code>{'name': 'Neil Gaiman'}</code>. That value is a dict. You need <code>[\"name\"]</code> to get the string."
        },
        {
          title: "Missing keys and .get()",
          points: [
            "Real data is often incomplete. In this file, the author is unknown for two books. One book has an empty <code>\"authors\"</code> list, and one book has no <code>\"authors\"</code> key.",
            "<code>book[\"authors\"]</code> raises a <code>KeyError</code> when the key is missing. <code>book.get(\"authors\")</code> returns <code>None</code> instead.",
            "<code>A if condition else B</code> gives A when the condition is true and B when it is false. <code>None</code> and an empty list both count as false."
          ],
          code: 'import json\n\nwith open("sample_books.json", encoding="utf-8") as file:\n    books = json.load(file)["results"]\n\nfor book in books:\n    authors = book.get("authors")\n    author = authors[0]["name"] if authors else "Unknown"\n    print(f"{book[\'info\'][\'title\']}: {author}")',
          files: { "sample_books.json": '{\n  "status": "ok",\n  "results": [\n    {"id": 101, "info": {"title": "Things Fall Apart", "language": "English"}, "authors": [{"name": "Chinua Achebe"}], "copies": 4},\n    {"id": 102, "info": {"title": "One Hundred Years of Solitude", "language": "Spanish"}, "authors": [{"name": "Gabriel García Márquez"}], "copies": 2},\n    {"id": 103, "info": {"title": "One Thousand and One Nights", "language": "Arabic"}, "authors": [], "copies": 1},\n    {"id": 104, "info": {"title": "Good Omens", "language": "English"}, "authors": [{"name": "Terry Pratchett"}, {"name": "Neil Gaiman"}], "copies": 5},\n    {"id": 105, "info": {"title": "Beowulf", "language": "Old English"}, "copies": 3}\n  ],\n  "count": 5\n}\n' },
          ask: "Good Omens has two authors. Which author does this code print for it, and why?",
          answer: "It prints Terry Pratchett, because <code>authors[0]</code> takes only the first item in the list."
        }
      ]
    },
    {
      id: "transform",
      title: "Building a clean list of dicts",
      slides: [
        {
          title: "Transform the raw data",
          points: [
            "Raw API data has nested values and extra fields. <strong>Transform</strong> it into a flat, clean dict for each item.",
            "Keep only the fields that you need. This code leaves out <code>\"id\"</code> and <code>\"language\"</code>.",
            "Use <code>.append()</code> inside the loop to add each new dict to the list. You built the same kind of list of dicts from CSV files in Week 7."
          ],
          code: 'import json\n\nwith open("sample_books.json", encoding="utf-8") as file:\n    data = json.load(file)\n\ncleaned = []\nfor book in data["results"]:\n    authors = book.get("authors")\n    cleaned.append({\n        "title": book["info"]["title"],\n        "author": authors[0]["name"] if authors else "Unknown",\n        "copies": book["copies"]\n    })\n\nprint(len(cleaned))\nprint(cleaned[0])\nprint(cleaned[4])',
          files: { "sample_books.json": '{\n  "status": "ok",\n  "results": [\n    {"id": 101, "info": {"title": "Things Fall Apart", "language": "English"}, "authors": [{"name": "Chinua Achebe"}], "copies": 4},\n    {"id": 102, "info": {"title": "One Hundred Years of Solitude", "language": "Spanish"}, "authors": [{"name": "Gabriel García Márquez"}], "copies": 2},\n    {"id": 103, "info": {"title": "One Thousand and One Nights", "language": "Arabic"}, "authors": [], "copies": 1},\n    {"id": 104, "info": {"title": "Good Omens", "language": "English"}, "authors": [{"name": "Terry Pratchett"}, {"name": "Neil Gaiman"}], "copies": 5},\n    {"id": 105, "info": {"title": "Beowulf", "language": "Old English"}, "copies": 3}\n  ],\n  "count": 5\n}\n' },
          ask: "Suppose line 9 said <code>cleaned = {</code> instead of <code>cleaned.append({</code>. What would <code>cleaned</code> hold at the end?",
          answer: "It would hold only one dict, for the last book. Each time through the loop, the assignment would replace the old value instead of adding to the list."
        },
        {
          title: "Search with a partial match",
          points: [
            "<code>term in name</code> checks whether the text appears anywhere in the name. This is a <strong>partial match</strong>.",
            "Call <code>.lower()</code> on both sides, so that capital letters do not matter.",
            "<code>:,</code> in an f-string adds commas to a large number, such as <code>5,530,719</code>."
          ],
          code: 'countries = [\n    {"name": "Albania", "capital": "Tirana", "region": "Europe", "population": 2335930},\n    {"name": "Andorra", "capital": "Andorra la Vella", "region": "Europe", "population": 89752},\n    {"name": "Finland", "capital": "Helsinki", "region": "Europe", "population": 5530719},\n    {"name": "Iceland", "capital": "Reykjavik", "region": "Europe", "population": 366425}\n]\n\nterm = input("Search: ")\nfor c in countries:\n    if term.lower() in c["name"].lower():\n        print(f"{c[\'name\']} — Capital: {c[\'capital\']} | Population: {c[\'population\']:,}")',
          inputs: "LAND",
          ask: "Remove both <code>.lower()</code> calls on line 10, and search for <code>LAND</code> again. What happens?",
          answer: "Python finds no matches, so nothing prints. The text <code>\"LAND\"</code> does not appear in <code>\"Finland\"</code>, because the capital letters are different."
        },
        {
          title: "Sort by population, largest first",
          points: [
            "<code>sorted()</code> can take <code>key=</code>, a function that chooses the value to sort by.",
            "<code>lambda c: c[\"population\"]</code> is a short function. It receives one dict and returns its population.",
            "<code>reverse=True</code> puts the largest value first."
          ],
          code: 'countries = [\n    {"name": "Albania", "region": "Europe", "population": 2335930},\n    {"name": "Andorra", "region": "Europe", "population": 89752},\n    {"name": "Finland", "region": "Europe", "population": 5530719},\n    {"name": "Iceland", "region": "Europe", "population": 366425}\n]\n\nregion = input("Region: ")\nmatches = [c for c in countries if c["region"].lower() == region.lower()]\nfor c in sorted(matches, key=lambda c: c["population"], reverse=True):\n    print(f"{c[\'name\']}: {c[\'population\']:,}")',
          inputs: "europe",
          ask: "Remove <code>reverse=True</code> from line 10. Which country comes first now?",
          answer: "Andorra comes first, because it has the smallest population. Without <code>reverse=True</code>, <code>sorted()</code> puts the smallest value first."
        },
        {
          title: "Getting every page",
          points: [
            "The REST Countries API sends at most 100 countries in one response (25 if you do not send <code>limit</code>). There are about 250 countries.",
            "Next to <code>\"objects\"</code>, each response has a <code>\"meta\"</code> dict. When <code>\"more\"</code> is <code>true</code>, ask again with a bigger <code>offset</code>.",
            "This editor uses three saved pages with 2 countries each. In your project, each page is a request with <code>params={\"limit\": 100, \"offset\": offset}</code>, and you add 100 to the offset.",
            "Fetch all pages <strong>once</strong>, before your menu loop. The free plan allows 1,000 requests each month."
          ],
          code: 'import json\n\nwith open("saved_pages.json") as f:\n    saved_pages = json.load(f)\n\nall_countries = []\noffset = 0\nmore = True\nwhile more:\n    page = saved_pages[str(offset)]["data"]  # In your project: one API request\n    for country in page["objects"]:\n        all_countries.append(country)\n    more = page["meta"]["more"]\n    print(f"offset {offset}: got {len(page[\'objects\'])}, more = {more}")\n    offset += 2\n\nprint(len(all_countries), "countries in total")',
          files: { "saved_pages.json": '{\n  "0": {"data": {"objects": [{"names": {"common": "Albania"}, "capitals": [{"name": "Tirana"}], "region": "Europe", "population": 2335930}, {"names": {"common": "Andorra"}, "capitals": [{"name": "Andorra la Vella"}], "region": "Europe", "population": 89752}], "meta": {"total": 5, "count": 2, "limit": 2, "offset": 0, "more": true}}},\n  "2": {"data": {"objects": [{"names": {"common": "Estonia"}, "capitals": [{"name": "Tallinn"}], "region": "Europe", "population": 1365884}, {"names": {"common": "Finland"}, "capitals": [{"name": "Helsinki"}], "region": "Europe", "population": 5530719}], "meta": {"total": 5, "count": 2, "limit": 2, "offset": 2, "more": true}}},\n  "4": {"data": {"objects": [{"names": {"common": "Iceland"}, "capitals": [{"name": "Reykjavik"}], "region": "Europe", "population": 366425}], "meta": {"total": 5, "count": 1, "limit": 2, "offset": 4, "more": false}}}\n}\n' },
          ask: "Suppose your program makes only one request, with no loop. It runs without an error. How would you notice that countries are missing?",
          answer: "Search for a country near the end of the alphabet, such as Zimbabwe, or count the list. One request returns at most 100 countries, so the search finds nothing and the count is too small."
        }
      ]
    },
    {
      id: "testing",
      title: "Testing your parser with a saved response",
      slides: [
        {
          title: "Separate fetching from parsing",
          points: [
            "Code that calls an API is hard to test. Split the work into two functions.",
            "The <strong>fetch</strong> function sends the request and returns the data from <code>response.json()</code>.",
            "The <strong>parse</strong> function takes that data and returns a clean list of dicts. It never calls the API.",
            "Put the code that runs the program inside <code>if __name__ == \"__main__\":</code>. Then a test file can import <code>parse_books</code> without sending a request, asking for input, or stopping the program."
          ],
          code: 'import os\nimport requests\n\nURL = "https://library.example.com/api/books"\n\n\ndef parse_books(data):\n    books = []\n    for book in data["results"]:\n        authors = book.get("authors")\n        books.append({\n            "title": book["info"]["title"],\n            "author": authors[0]["name"] if authors else "Unknown",\n            "copies": book["copies"]\n        })\n    return books\n\n\ndef fetch_books(api_key):\n    headers = {"Authorization": f"Bearer {api_key}"}\n    try:\n        response = requests.get(URL, headers=headers)\n        response.raise_for_status()\n    except requests.exceptions.RequestException as e:\n        print(f"Error: {e}")\n        return None\n    return response.json()\n\n\nif __name__ == "__main__":\n    api_key = os.environ.get("LIBRARY_API_KEY")\n    if not api_key:\n        print("No API key found. Set LIBRARY_API_KEY and try again.")\n        exit()\n    data = fetch_books(api_key)\n    if data is not None:\n        for book in parse_books(data):\n            print(book["title"], "by", book["author"])',
          run: false,
          note: "This file is library.py. The library API is made up, so this file does not reach a real server.",
          ask: "Which function can you test without an internet connection or an API key? Why?",
          answer: "You can test <code>parse_books</code>. It reads only the data that you pass to it. <code>fetch_books</code> needs the network and a key."
        },
        {
          title: "Why live data is a poor test input",
          points: [
            "A <strong>saved response</strong> is a copy of real API data in a .json file, such as <code>sample_books.json</code>.",
            "Test your parse function with a saved response. Use the live API only when you run the whole program."
          ],
          table: {
            head: ["Live data from the API", "A saved response file"],
            rows: [
              ["The values change, so you cannot know the expected values ahead of time.", "The values are the same on every run, so a test can check exact values."],
              ["Each test run needs a network connection and an API key.", "The tests run without a network connection or a key."],
              ["Each test run uses requests from your monthly limit.", "The tests use no requests."],
              ["A rare case, such as a book with no author, might not be in the data that you get back.", "You can keep rare cases in the file, so your tests always check them."]
            ]
          },
          ask: "You test your parser with live data, and every test passes today. Next month, one test fails, but you did not change your code. What could cause this?",
          answer: "The live data changed. For example, the number of copies changed, so a test that checks the old exact value now fails."
        },
        {
          title: "Check the parser with a saved file",
          points: [
            "This editor cannot run <code>pytest</code>, but it can run the parse function and plain <code>assert</code> checks.",
            "Load the saved file with <code>json.load()</code>, pass the data to <code>parse_books()</code>, and check the result.",
            "The code never calls the API, so it gives the same result on every run."
          ],
          code: 'import json\n\n\ndef parse_books(data):\n    books = []\n    for book in data["results"]:\n        authors = book.get("authors")\n        books.append({\n            "title": book["info"]["title"],\n            "author": authors[0]["name"] if authors else "Unknown",\n            "copies": book["copies"]\n        })\n    return books\n\n\nwith open("sample_books.json", encoding="utf-8") as file:\n    data = json.load(file)\n\nbooks = parse_books(data)\nassert len(books) == 5\nassert books[0]["author"] == "Chinua Achebe"\nassert books[2]["author"] == "Unknown"\nprint("All checks passed.")',
          files: { "sample_books.json": '{\n  "status": "ok",\n  "results": [\n    {"id": 101, "info": {"title": "Things Fall Apart", "language": "English"}, "authors": [{"name": "Chinua Achebe"}], "copies": 4},\n    {"id": 102, "info": {"title": "One Hundred Years of Solitude", "language": "Spanish"}, "authors": [{"name": "Gabriel García Márquez"}], "copies": 2},\n    {"id": 103, "info": {"title": "One Thousand and One Nights", "language": "Arabic"}, "authors": [], "copies": 1},\n    {"id": 104, "info": {"title": "Good Omens", "language": "English"}, "authors": [{"name": "Terry Pratchett"}, {"name": "Neil Gaiman"}], "copies": 5},\n    {"id": 105, "info": {"title": "Beowulf", "language": "Old English"}, "copies": 3}\n  ],\n  "count": 5\n}\n' },
          ask: "On line 21, change <code>\"Chinua Achebe\"</code> to <code>\"Chinua\"</code>, and run the code. What does Python show? Why is a <code>pytest</code> report more helpful?",
          answer: "Python stops with <code>AssertionError</code>, and the message does not show the value that the function returned. A <code>pytest</code> report shows both the returned value and the expected value, and it runs every test even after one fails."
        },
        {
          title: "Test the parser with pytest",
          points: [
            "In Week 8, you learned to test your functions with <code>pytest</code>. A test file for a parser loads the saved file and calls the parse function.",
            "Save the test file in the same folder as <code>library.py</code> and <code>sample_books.json</code>. Run <code>pytest</code> from that folder.",
            "No test calls <code>fetch_books()</code>, so the tests send no requests and need no key."
          ],
          code: 'import json\nfrom library import parse_books\n\n\ndef load_sample():\n    with open("sample_books.json", encoding="utf-8") as file:\n        return json.load(file)\n\n\ndef test_one_dict_for_each_book():\n    books = parse_books(load_sample())\n    assert len(books) == 5\n\n\ndef test_first_book():\n    books = parse_books(load_sample())\n    assert books[0] == {\n        "title": "Things Fall Apart",\n        "author": "Chinua Achebe",\n        "copies": 4\n    }\n\n\ndef test_empty_author_list():\n    books = parse_books(load_sample())\n    assert books[2]["author"] == "Unknown"',
          run: false,
          output: "============================= test session starts ==============================\nplatform darwin -- Python 3.12.0, pytest-9.2.0, pluggy-1.7.0\nrootdir: /Users/you/library_practice\ncollected 3 items\n\ntest_library.py ...                                                      [100%]\n\n============================== 3 passed in 0.06s ===============================",
          note: "This file is test_library.py. Your report shows a different folder and time.",
          ask: "These tests check a normal book and a book with an empty author list. Which rare case in <code>sample_books.json</code> do they not check yet?",
          answer: "They do not check Beowulf, which has no <code>\"authors\"</code> key. Add a fourth test that checks that its author is <code>\"Unknown\"</code>."
        },
        {
          title: "When pytest cannot run your tests",
          points: [
            "Read a long <code>pytest</code> report from the bottom up, in the same way that you read a traceback.",
            "In the report below, the code file calls <code>exit()</code> at the top level, in the API key check. <code>pytest</code> imports the file, so <code>exit()</code> stops <code>pytest</code> before any test runs."
          ],
          table: {
            head: ["What you see", "What it usually means", "What to do"],
            rows: [
              ["<code>INTERNALERROR</code>, <code>SystemExit</code>, and <code>no tests ran</code>", "Your code file calls <code>exit()</code> at the top level.", "Move the key check, the fetch, and the menu into the <code>if __name__ == \"__main__\":</code> block."],
              ["Every test fails with <code>FileNotFoundError</code>", "You ran <code>pytest</code> from a different folder, so <code>open()</code> looks for the JSON file in the wrong place.", "Use <code>cd</code> to go to the folder with the JSON file, and run <code>pytest</code> again."],
              ["<code>OSError: pytest: reading from stdin while output is captured!</code>", "Your code file calls <code>input()</code> at the top level.", "Move the menu into the <code>if __name__ == \"__main__\":</code> block."]
            ]
          },
          lang: "bash",
          code: "pytest",
          output: "INTERNALERROR>   File \"/Users/you/library_practice/test_library.py\", line 2, in <module>\nINTERNALERROR>     from library import parse_books\nINTERNALERROR>   File \"/Users/you/library_practice/library.py\", line 9, in <module>\nINTERNALERROR>     exit()\nINTERNALERROR>   File \"<frozen _sitebuiltins>\", line 26, in __call__\nINTERNALERROR> SystemExit: None\n\n============================ no tests ran in 0.05s =============================\nmainloop: caught unexpected SystemExit!",
          note: "The full report is about 90 lines long. These are its last lines.",
          ask: "The report says <code>no tests ran</code>, but the test file has three tests. Which line of the report tells you where to look?",
          answer: "The line <code>library.py\", line 9</code>, followed by <code>exit()</code>, tells you. Line 9 of <code>library.py</code> runs when <code>pytest</code> imports the file. Move that code into the <code>if __name__ == \"__main__\":</code> block."
        }
      ]
    }
  ],

  // ------------------------------------------------------------------
  // PREDICT-THEN-CHECK
  // ------------------------------------------------------------------
  predict: [
    {
      title: "JSON becomes Python",
      concept: "JSON to Python types",
      code: 'import json\n\ndata = json.loads(\'{"done": false, "score": null, "tags": []}\')\nprint(data)\nprint(len(data))',
      output: "{'done': False, 'score': None, 'tags': []}\n3",
      explain: [
        "<code>false</code> becomes <code>False</code>, and <code>null</code> becomes <code>None</code>. The empty JSON array becomes an empty list.",
        "<code>data</code> is a dict with three keys, so <code>len(data)</code> is 3."
      ]
    },
    {
      title: "Text or data?",
      concept: ".text vs .json()",
      code: 'import json\n\ntext = \'{"age": 40}\'\nprint(len(text))\ndata = json.loads(text)\nprint(len(data))',
      output: "11\n1",
      explain: [
        "<code>text</code> is a string, so <code>len()</code> counts its 11 characters, including the braces, quotes, and space.",
        "After parsing, <code>data</code> is a dict with one key, so <code>len(data)</code> is 1.",
        "<code>response.text</code> is like <code>text</code>, and <code>response.json()</code> is like <code>data</code>."
      ]
    },
    {
      title: "Birthday unknown",
      concept: ".get() with a default",
      code: 'person = {"name": "michael", "age": 40, "count": 112758}\nprint(person.get("birthday"))\nprint(person.get("birthday", "Not available"))\nprint(person.get("age", 0))',
      output: "None\nNot available\n40",
      explain: [
        "<code>.get()</code> does not raise a <code>KeyError</code> for a missing key. Without a default, it returns <code>None</code>.",
        "With a default, it returns the default: <code>\"Not available\"</code>.",
        "When the key exists, <code>.get()</code> returns the real value, so the default <code>0</code> is not used."
      ]
    },
    {
      title: "Overwrite or append?",
      concept: "Building a list in a loop",
      code: 'raw = [\n    {"names": {"common": "Chile"}},\n    {"names": {"common": "Peru"}},\n    {"names": {"common": "Ghana"}}\n]\nresult = []\nfor item in raw:\n    result = {"name": item["names"]["common"]}\nprint(result)',
      output: "{'name': 'Ghana'}",
      explain: [
        "Line 8 <strong>assigns</strong> a new dict to <code>result</code> each time through the loop. It replaces the old value.",
        "After the loop, <code>result</code> holds only the last dict, and it is no longer a list.",
        "To keep every item, use <code>result.append({\"name\": ...})</code>."
      ]
    },
    {
      title: "One step at a time",
      concept: "Nested lookups",
      code: 'book = {"info": {"title": "Beowulf", "language": "Old English"}, "copies": 3}\nprint(book["info"])\nprint(len(book["info"]))\nprint(book["info"]["title"][0])\nprint(book.get("authors", []))',
      output: "{'title': 'Beowulf', 'language': 'Old English'}\n2\nB\n[]",
      explain: [
        "<code>book[\"info\"]</code> is a whole dict, and it has two keys, so its length is 2.",
        "<code>book[\"info\"][\"title\"]</code> is the string <code>\"Beowulf\"</code>. Then <code>[0]</code> takes its first character.",
        "The dict has no <code>\"authors\"</code> key, so <code>.get()</code> returns the default, an empty list."
      ]
    },
    {
      title: "Empty, missing, or full",
      concept: "Truthy and falsy values",
      code: 'for value in [[], None, [{"name": "Ana"}], {}]:\n    result = "has data" if value else "empty"\n    print(value, "->", result)',
      output: "[] -> empty\nNone -> empty\n[{'name': 'Ana'}] -> has data\n{} -> empty",
      explain: [
        "An empty list, <code>None</code>, and an empty dict all count as false, so the result is \"empty\".",
        "A list with at least one item counts as true.",
        "<code>.get()</code> returns <code>None</code> for a missing key, so one <code>if</code> can handle a missing value and an empty value."
      ]
    },
    {
      title: "Largest first",
      concept: "sorted() with key and reverse",
      code: 'cities = [\n    {"name": "Tirana", "population": 557422},\n    {"name": "Reykjavik", "population": 139875},\n    {"name": "Helsinki", "population": 674500}\n]\nfor city in sorted(cities, key=lambda c: c["population"], reverse=True):\n    print(city["name"])\nprint(cities[0]["name"])',
      output: "Helsinki\nTirana\nReykjavik\nTirana",
      explain: [
        "<code>key=lambda c: c[\"population\"]</code> sorts the dicts by their population. <code>reverse=True</code> puts the largest first.",
        "<code>sorted()</code> returns a <strong>new</strong> list. The original list does not change, so <code>cities[0]</code> is still Tirana."
      ]
    }
  ],

  // ------------------------------------------------------------------
  // ERROR DETECTIVE
  // ------------------------------------------------------------------
  errorDetective: [
    {
      title: "No copies count",
      code: 'import json\n\nwith open("new_books.json", encoding="utf-8") as file:\n    books = json.load(file)["results"]\n\ntotal = 0\nfor book in books:\n    total += book["copies"]\nprint("Copies in the library:", total)',
      files: { "new_books.json": '{\n  "status": "ok",\n  "results": [\n    {"id": 201, "info": {"title": "Purple Hibiscus", "language": "English"}, "authors": [{"name": "Chimamanda Ngozi Adichie"}], "copies": 2},\n    {"id": 202, "info": {"title": "Kindred", "language": "English"}, "authors": [{"name": "Octavia E. Butler"}], "copies": 3},\n    {"id": 203, "info": {"title": "The Alchemist", "language": "Portuguese"}, "authors": [{"name": "Paulo Coelho"}]}\n  ],\n  "count": 3\n}\n' },
      traceback: "Traceback (most recent call last):\n  File \"main.py\", line 8, in <module>\n    total += book[\"copies\"]\n             ~~~~^^^^^^^^^^\nKeyError: 'copies'",
      where: 8,
      what: "KeyError",
      why: "The first two books work. The third book, The Alchemist, has no <code>\"copies\"</code> key, so <code>book[\"copies\"]</code> raises a <code>KeyError</code>. The loop never reaches the <code>print()</code> line, so nothing prints.",
      fix: 'import json\n\nwith open("new_books.json", encoding="utf-8") as file:\n    books = json.load(file)["results"]\n\ntotal = 0\nfor book in books:\n    total += book.get("copies", 0)\nprint("Copies in the library:", total)',
      takeaway: "Real API data is often incomplete. For any key that might be missing, use <code>.get()</code> and choose a sensible default value."
    },
    {
      title: "Forgot to parse",
      code: 'with open("agify.json") as f:\n    data = f.read()\n\nprint("Predicted age:", data["age"])',
      files: { "agify.json": '{"name": "michael", "age": 40, "count": 112758}\n' },
      traceback: "Traceback (most recent call last):\n  File \"main.py\", line 4, in <module>\n    print(\"Predicted age:\", data[\"age\"])\n                            ~~~~^^^^^^^\nTypeError: string indices must be integers, not 'str'",
      where: 4,
      what: "TypeError",
      why: "This message is confusing, because you did not write any indices. <code>f.read()</code> returns a <strong>string</strong>, and a string accepts only number positions, such as <code>data[0]</code>. The JSON was never parsed into a dict.",
      fix: 'import json\n\nwith open("agify.json") as f:\n    data = json.load(f)\n\nprint("Predicted age:", data["age"])',
      takeaway: "<code>string indices must be integers</code> usually means that you have text instead of data. With an API, the same error happens when you use <code>response.text</code> instead of <code>response.json()</code>."
    },
    {
      title: "A list, not a dict",
      code: 'omens = {"info": {"title": "Good Omens"}, "authors": [{"name": "Terry Pratchett"}, {"name": "Neil Gaiman"}]}\nprint("First author:", omens["authors"]["name"])',
      traceback: "Traceback (most recent call last):\n  File \"main.py\", line 2, in <module>\n    print(\"First author:\", omens[\"authors\"][\"name\"])\n                           ~~~~~~~~~~~~~~~~^^^^^^^^\nTypeError: list indices must be integers or slices, not str",
      where: 2,
      what: "TypeError",
      why: "<code>omens[\"authors\"]</code> is a <strong>list</strong>. A list accepts number positions, not a key such as <code>\"name\"</code>. The <code>\"name\"</code> key is inside each item of the list.",
      fix: 'omens = {"info": {"title": "Good Omens"}, "authors": [{"name": "Terry Pratchett"}, {"name": "Neil Gaiman"}]}\nprint("First author:", omens["authors"][0]["name"])',
      takeaway: "When you see <code>list indices must be integers</code>, you skipped a step. Add <code>[0]</code> to choose an item from the list first."
    },
    {
      title: "KeyError: 0",
      code: 'import json\n\nwith open("sample_books.json", encoding="utf-8") as file:\n    books = json.load(file)\n\nfirst = books[0]\nprint(first["info"]["title"])',
      files: { "sample_books.json": '{\n  "status": "ok",\n  "results": [\n    {"id": 101, "info": {"title": "Things Fall Apart", "language": "English"}, "authors": [{"name": "Chinua Achebe"}], "copies": 4},\n    {"id": 102, "info": {"title": "One Hundred Years of Solitude", "language": "Spanish"}, "authors": [{"name": "Gabriel García Márquez"}], "copies": 2},\n    {"id": 103, "info": {"title": "One Thousand and One Nights", "language": "Arabic"}, "authors": [], "copies": 1},\n    {"id": 104, "info": {"title": "Good Omens", "language": "English"}, "authors": [{"name": "Terry Pratchett"}, {"name": "Neil Gaiman"}], "copies": 5},\n    {"id": 105, "info": {"title": "Beowulf", "language": "Old English"}, "copies": 3}\n  ],\n  "count": 5\n}\n' },
      traceback: "Traceback (most recent call last):\n  File \"main.py\", line 6, in <module>\n    first = books[0]\n            ~~~~~^^^\nKeyError: 0",
      where: 6,
      what: "KeyError",
      why: "The message <code>KeyError: 0</code> is short and confusing. <code>books</code> holds the whole response, which is a dict with the keys <code>\"status\"</code>, <code>\"results\"</code>, and <code>\"count\"</code>. With a dict, <code>[0]</code> looks for a <strong>key</strong> named 0, and there is no such key. The list is one level down.",
      fix: 'import json\n\nwith open("sample_books.json", encoding="utf-8") as file:\n    books = json.load(file)["results"]\n\nfirst = books[0]\nprint(first["info"]["title"])',
      takeaway: "When you are not sure what a value is, print <code>type(value)</code>. A <code>KeyError</code> with a number usually means that you have a dict, and you expected a list."
    },
    {
      title: "No matches",
      silent: true,
      code: 'countries = ["Albania", "Andorra", "Finland", "Iceland"]\nterm = input("Search: ")\nmatches = []\nfor name in countries:\n    if term in name:\n        matches.append(name)\nprint(f"Matches: {matches}")',
      input: "finland",
      traceback: "Search: finland\nMatches: []",
      expected: "The search for finland should find Finland.",
      where: 5,
      what: "No error, but the answer is wrong",
      why: "<code>in</code> compares the exact characters, and capital letters count. The text <code>\"finland\"</code> does not appear in <code>\"Finland\"</code>, because <code>f</code> and <code>F</code> are different characters. The assignment asks for a case-insensitive search.",
      fix: 'countries = ["Albania", "Andorra", "Finland", "Iceland"]\nterm = input("Search: ")\nmatches = []\nfor name in countries:\n    if term.lower() in name.lower():\n        matches.append(name)\nprint(f"Matches: {matches}")',
      fixInput: "finland",
      takeaway: "Test a search with lowercase, uppercase, and part of a word. Call <code>.lower()</code> on both sides of the comparison."
    },
    {
      title: "Every test fails",
      lang: "bash",
      code: "cd ~/python-intro-homework\npytest",
      traceback: "____________________________ test_empty_author_list ____________________________\n\n    def test_empty_author_list():\n>       books = parse_books(load_sample())\n                            ^^^^^^^^^^^^^\n\nweek-9/assignment-9/test_library.py:25: \n_ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ \n\n    def load_sample():\n>       with open(\"sample_books.json\", encoding=\"utf-8\") as file:\n             ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\nE       FileNotFoundError: [Errno 2] No such file or directory: 'sample_books.json'\n\nweek-9/assignment-9/test_library.py:6: FileNotFoundError\n=========================== short test summary info ============================\nFAILED week-9/assignment-9/test_library.py::test_one_dict_for_each_book - Fil...\nFAILED week-9/assignment-9/test_library.py::test_first_book - FileNotFoundErr...\nFAILED week-9/assignment-9/test_library.py::test_empty_author_list - FileNotF...\n============================== 3 failed in 0.05s ===============================",
      where: 2,
      what: "FileNotFoundError",
      why: "The test file and <code>sample_books.json</code> are in <code>week-9/assignment-9</code>, and the code is correct. <code>pytest</code> ran from the repository folder, two levels up. <code>pytest</code> still finds the test file, but <code>open(\"sample_books.json\")</code> looks for the file in the folder where you ran the command. This message is confusing, because every test fails for the same reason, and the reason has nothing to do with your parser.",
      fix: "cd ~/python-intro-homework/week-9/assignment-9\npytest",
      takeaway: "When every test fails with <code>FileNotFoundError</code>, check your folder with <code>pwd</code>. Run <code>pytest</code> from the folder that holds the JSON file."
    },
    {
      title: "401 Unauthorized",
      run: false,
      code: 'import requests\n\nurl = "https://api.restcountries.com/countries/v5/region/Europe"\nresponse = requests.get(url, params={"response_fields": "names.common"})\nresponse.raise_for_status()\nfor country in response.json()["data"]["objects"]:\n    print(country["names"]["common"])',
      traceback: 'Traceback (most recent call last):\n  File "main.py", line 5, in <module>\n    response.raise_for_status()\n  File "/Users/you/python_class/.venv/lib/python3.12/site-packages/requests/models.py", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 401 Client Error: Unauthorized for url: https://api.restcountries.com/countries/v5/region/Europe?response_fields=names.common',
      where: 5,
      what: "requests.exceptions.HTTPError",
      why: "The server answered with 401 Unauthorized, because the request has no API key. <code>raise_for_status()</code> turned the 401 into an exception. The traceback also shows a line inside the <code>requests</code> library, but your code is the part to fix.",
      fix: 'import os\nimport requests\n\napi_key = os.environ.get("REST_COUNTRIES_API_KEY")\nheaders = {"Authorization": f"Bearer {api_key}"}\nurl = "https://api.restcountries.com/countries/v5/region/Europe"\nresponse = requests.get(url, headers=headers, params={"response_fields": "names.common"})\nresponse.raise_for_status()\nfor country in response.json()["data"]["objects"]:\n    print(country["names"]["common"])',
      takeaway: "For a 401 from REST Countries, check two things: the <code>Authorization</code> header is in the request, and the environment variable is set in this terminal."
    }
  ],

  // ------------------------------------------------------------------
  // AI CODE REVIEW
  // The first two items practice the Week 9 rules with the made-up library
  // API, so they do not overlap with Read First Task B (country_data.py).
  // ------------------------------------------------------------------
  aiReview: [
    {
      title: "Fetch, parse, and search",
      section: "Mini-project, step 7 (practice with a made-up library API)",
      request: "Write a script for my library API that gets the books and lets me search by title. My key is in the LIBRARY_API_KEY environment variable.",
      requirements: [
        "Parsing is a separate function that takes the response data and returns the list of dicts. It does not call the API.",
        "The key check, the fetch, and the search are inside <code>if __name__ == \"__main__\":</code>",
        "The API key comes only from an environment variable. It is never written in the code.",
        "A book with no known author shows <code>\"Unknown\"</code> instead of crashing"
      ],
      code: 'import json\nimport os\n\nAPI_KEY = os.environ.get("LIBRARY_API_KEY", "lib_live_4f9a2c7e")\n\n\ndef get_books():\n    headers = {"Authorization": f"Bearer {API_KEY}"}\n    # In this editor, a saved file stands in for requests.get(URL, headers=headers)\n    with open("sample_books.json", encoding="utf-8") as file:\n        data = json.load(file)\n    books = []\n    for book in data["results"]:\n        authors = book.get("authors")\n        books.append({\n            "title": book["info"]["title"],\n            "author": authors[0]["name"] if authors else "Unknown",\n            "copies": book["copies"]\n        })\n    return books\n\n\nbooks = get_books()\nterm = input("Search: ")\nfor book in books:\n    if term.lower() in book["title"].lower():\n        print(f"{book[\'title\']} by {book[\'author\']} (copies: {book[\'copies\']})")',
      files: { "sample_books.json": '{\n  "status": "ok",\n  "results": [\n    {"id": 101, "info": {"title": "Things Fall Apart", "language": "English"}, "authors": [{"name": "Chinua Achebe"}], "copies": 4},\n    {"id": 102, "info": {"title": "One Hundred Years of Solitude", "language": "Spanish"}, "authors": [{"name": "Gabriel García Márquez"}], "copies": 2},\n    {"id": 103, "info": {"title": "One Thousand and One Nights", "language": "Arabic"}, "authors": [], "copies": 1},\n    {"id": 104, "info": {"title": "Good Omens", "language": "English"}, "authors": [{"name": "Terry Pratchett"}, {"name": "Neil Gaiman"}], "copies": 5},\n    {"id": 105, "info": {"title": "Beowulf", "language": "Old English"}, "copies": 3}\n  ],\n  "count": 5\n}\n' },
      testInput: "one",
      sampleInput: "one",
      sampleOutput: "Search: one\nOne Hundred Years of Solitude by Gabriel García Márquez (copies: 2)\nOne Thousand and One Nights by Unknown (copies: 1)",
      issues: [
        {
          lines: [12, 13, 14, 15, 16, 17, 18, 19, 20],
          title: "Fetching and parsing are in one function",
          detail: "<code>get_books()</code> fetches the data and parses it. A test cannot check the parsing without also sending a request. Move these lines into <code>parse_books(data)</code>, and have the fetch function return the data."
        },
        {
          lines: [23, 24, 25, 26, 27],
          title: "The program runs at the top level",
          detail: "When <code>pytest</code> imports this file, these lines run. The file would send a request and then wait for <code>input()</code>, so <code>pytest</code> stops with an error. Put these lines inside <code>if __name__ == \"__main__\":</code>."
        },
        {
          lines: [4],
          title: "A real key is written in the code",
          detail: "The second value in <code>.get()</code> is a fallback key. That key is now in your public repository. Remove the fallback, and print a clear message when the variable is not set. Then delete the exposed key and create a new one."
        }
      ],
      strengths: [
        "It uses <code>.get(\"authors\")</code>, so a missing key and an empty list both give <code>\"Unknown\"</code>.",
        "The search is case-insensitive and finds partial matches.",
        "It sends the key in an <code>Authorization</code> header with <code>Bearer</code>."
      ],
      followUp: "The script runs correctly, and the output is right. Why do the first two problems matter only when you write tests?"
    },
    {
      title: "Tests for the parser",
      section: "Test Your Parser (practice with a made-up library API)",
      request: "Write pytest tests for parse_books() in library.py.",
      requirements: [
        "At least four test functions, each with a name that starts with <code>test_</code>",
        "The tests load the saved response file with <code>json.load()</code>",
        "The tests check exact values, including the rare cases in the file: a book with an empty <code>\"authors\"</code> list and a book with no <code>\"authors\"</code> key",
        "No test calls the API",
        "The <code>pytest</code> summary line is a comment at the top of the file"
      ],
      lang: "python",
      run: false,
      code: 'from library import parse_books\n\nsample = {\n    "status": "ok",\n    "results": [\n        {"id": 101, "info": {"title": "Things Fall Apart", "language": "English"},\n         "authors": [{"name": "Chinua Achebe"}], "copies": 4}\n    ]\n}\n\n\ndef test_parse_books():\n    books = parse_books(sample)\n    assert len(books) > 0\n\n\ndef test_title():\n    books = parse_books(sample)\n    assert books[0]["title"] == "Things Fall Apart"',
      sampleOutput: "============================= test session starts ==============================\nplatform darwin -- Python 3.12.0, pytest-9.2.0, pluggy-1.7.0\nrootdir: /Users/you/library_practice\ncollected 2 items\n\ntest_library.py ..                                                       [100%]\n\n============================== 2 passed in 0.05s ===============================",
      issues: [
        {
          lines: [3, 4, 5, 6, 7, 8, 9],
          title: "The sample data has no rare cases",
          detail: "The AI typed a sample with one complete book. No book is missing an author, so the tests never check the hard cases. Load <code>sample_books.json</code> with <code>json.load()</code> instead."
        },
        {
          lines: [14],
          title: "This check is too weak",
          detail: "<code>len(books) &gt; 0</code> passes for 1 book or for 100 books. The saved file has exactly 5 books, so check <code>len(books) == 5</code>."
        },
        {
          lines: [1],
          title: "Only two tests and no summary line",
          detail: "The requirements ask for at least four tests, including one for each rare case. The first line of the file should also be a comment with the <code>pytest</code> summary line."
        }
      ],
      strengths: [
        "The test function names start with <code>test_</code>, so <code>pytest</code> finds them.",
        "No test calls the API, so the tests need no network and no key.",
        "Each test calls <code>parse_books()</code> and checks the result with <code>assert</code>."
      ],
      followUp: "We broke <code>parse_books()</code> on purpose: the author line became <code>book[\"authors\"][0][\"name\"]</code>. These tests still report <code>2 passed</code>. Why? Which new test would catch the bug?"
    },
    {
      title: "The menu loop",
      section: "Mini-project, steps 1, 2, 4, and 7",
      request: "My fetch and parse functions already work. Write the menu loop for my Country Explorer, with option 2: filter by region.",
      requirements: [
        "Fetches the data <strong>once</strong>, when the script starts, not on every menu choice",
        "Shows the menu in a <code>while</code> loop until the user chooses 3",
        "Option 2 prints the countries in the region, sorted by population, <strong>largest first</strong>",
        "The menu is inside <code>if __name__ == \"__main__\":</code>"
      ],
      code: 'import json\n\n\ndef load_countries():\n    # In this editor, a saved file stands in for fetching and parsing\n    with open("countries.json", encoding="utf-8") as file:\n        return json.load(file)\n\n\nif __name__ == "__main__":\n    while True:\n        print("=== Country Explorer ===")\n        print("1. Search by name")\n        print("2. Filter by region")\n        print("3. Quit")\n        choice = input("Choose an option (1-3): ")\n        countries = load_countries()\n        if choice == "2":\n            region = input("Region: ")\n            matches = [c for c in countries if c["region"].lower() == region.lower()]\n            for c in sorted(matches, key=lambda c: c["population"]):\n                print(f"{c[\'name\']}: {c[\'population\']:,}")\n        elif choice == "3":\n            print("Goodbye!")\n            break',
      files: { "countries.json": '[\n  {"name": "Albania", "capital": "Tirana", "region": "Europe", "population": 2335930},\n  {"name": "Andorra", "capital": "Andorra la Vella", "region": "Europe", "population": 89752},\n  {"name": "Finland", "capital": "Helsinki", "region": "Europe", "population": 5530719},\n  {"name": "Iceland", "capital": "Reykjavik", "region": "Europe", "population": 366425}\n]\n' },
      testInput: "2\nEurope\n3",
      sampleInput: "2\nEurope\n3",
      sampleOutput: "=== Country Explorer ===\n1. Search by name\n2. Filter by region\n3. Quit\nChoose an option (1-3): 2\nRegion: Europe\nAndorra: 89,752\nIceland: 366,425\nAlbania: 2,335,930\nFinland: 5,530,719\n=== Country Explorer ===\n1. Search by name\n2. Filter by region\n3. Quit\nChoose an option (1-3): 3\nGoodbye!",
      issues: [
        {
          lines: [17],
          title: "It loads the data on every menu choice",
          detail: "<code>load_countries()</code> is inside the loop. With the real API, every menu choice would send a new request, and the free plan allows 1,000 requests each month. Move this line above <code>while True:</code>."
        },
        {
          lines: [21],
          title: "The smallest country comes first",
          detail: "The assignment asks for the largest population first. Add <code>reverse=True</code> to <code>sorted()</code>."
        }
      ],
      strengths: [
        "The menu is inside <code>if __name__ == \"__main__\":</code>, so a test file can import this file without starting the menu.",
        "The region comparison is case-insensitive, so <code>europe</code> also works.",
        "Option 3 ends the loop cleanly with <code>break</code>."
      ],
      followUp: "With a saved file, loading the data in the loop does not cause a visible problem. How could you notice this problem in the real program before you reach your monthly request limit?"
    }
  ],

  // ------------------------------------------------------------------
  // BUG CLINIC: common problems this week and a submission checklist
  // ------------------------------------------------------------------
  bugClinic: {
    commonProblems: [
      { q: "Did you explain why, and not only what? Your prediction is not graded. Your explanations, your fixes, and your judgment are graded.", tag: "Read First" },
      { q: "Does your Read First script raise <code>FileNotFoundError</code>? Copy <code>sample_countries.json</code> into your assignment-9 folder, and run the script from that folder.", tag: "Read First" },
      { q: "Do you see <code>ModuleNotFoundError: No module named 'requests'</code>? Activate your virtual environment, and run <code>pip install requests</code> inside it.", tag: "venv" },
      { q: "Do you get a 401 status code? Check that <code>REST_COUNTRIES_API_KEY</code> is set in this terminal and that you send <code>headers={\"Authorization\": f\"Bearer {api_key}\"}</code>.", tag: "401" },
      { q: "Does your fetch code check the status code before it returns the data? The mini-project requires this check, and the program should print a message and exit when the request fails.", tag: "Errors" },
      { q: "Does your output show <code>&lt;Response [200]&gt;</code>? Call <code>response.json()</code> to get the data.", tag: "Response" },
      { q: "Do you see <code>string indices must be integers</code>? You are using text. Use <code>response.json()</code>, not <code>response.text</code>.", tag: "TypeError" },
      { q: "Are you looping over <code>response.json()</code> directly? The countries are at <code>[\"data\"][\"objects\"]</code>.", tag: "Nested JSON" },
      { q: "Does your parser crash on a place with no capital? Read <code>sample_countries.json</code> again, and look at how each place stores its capitals. Then run your tests.", tag: "Missing data" },
      { q: "Does your list hold only one country? Use <code>.append()</code> inside the loop instead of <code>=</code>.", tag: "Transform" },
      { q: "Does your program find only 25 or 100 countries? Request every page with <code>offset</code> until <code>[\"data\"][\"meta\"][\"more\"]</code> is false.", tag: "Paging" },
      { q: "Does <code>pytest</code> show <code>INTERNALERROR</code>, <code>SystemExit</code>, and <code>no tests ran</code>? Your <code>mini_project.py</code> calls <code>exit()</code> at the top level. Move the key check, the fetch, and the menu into <code>if __name__ == \"__main__\":</code>.", tag: "pytest" },
      { q: "Does every test fail with <code>FileNotFoundError</code>? Run <code>pytest</code> from your assignment-9 folder, where <code>sample_countries.json</code> is.", tag: "pytest" },
      { q: "Does <code>pytest</code> stop with <code>reading from stdin while output is captured</code>? Your menu or another <code>input()</code> runs at the top level. Move it into <code>if __name__ == \"__main__\":</code>.", tag: "pytest" },
      { q: "Does a test call your fetch function or <code>requests</code>? Your tests must use only <code>sample_countries.json</code>.", tag: "pytest" },
      { q: "Do you catch <code>requests.exceptions.RequestException</code>? <code>HTTPError</code> alone misses connection errors, and <code>Exception</code> is too broad.", tag: "Errors" },
      { q: "Is your API key written in a .py file, even as a fallback value in <code>os.environ.get()</code>? Delete that key on your API Keys page, create a new key, and read it only from the environment variable.", tag: "API key" }
    ],
    submitChecklist: [
      "You merged your Assignment 8 pull request (if it was successful) and ran git pull origin main.",
      "Your work is on the assignment-9 branch, in the week-9/assignment-9 folder.",
      "requests is installed in your virtual environment, and requirements.txt is up to date.",
      "sample_countries.json is copied into your assignment-9 folder.",
      "read_first.txt answers every question in Task A and Task B. Each answer explains why, and not only what.",
      "warmup1.py calls requests.get() for Agify and prints the status code and response.json().",
      "warmup2.py sends your API key, loops over [\"data\"][\"objects\"], and prints the first 10 country names, one on each line.",
      "warmup3.py catches requests.exceptions.RequestException and checks for a status code other than 200.",
      "mini_project.py fetches all countries once, before the menu, with your API key in an Authorization header.",
      "A separate parsing function takes the response data and returns a list of dicts with a name, capital, region, and population. It does not call the API.",
      "A missing capital shows N/A.",
      "The API key check, the fetch, and the menu are inside if __name__ == \"__main__\":.",
      "The menu repeats until option 3. Search is case-insensitive and partial, and region results are sorted largest first.",
      "The first request is inside try/except with a status check, and the program prints a message and exits if it fails.",
      "test_mini_project.py has at least four tests for the four checks in the assignment. The tests use sample_countries.json, and no test calls the API.",
      "You ran pytest from your assignment-9 folder, every test passes, and the summary line is a comment at the top of test_mini_project.py.",
      "Your API key is not in any file in your repository.",
      "Your pull request goes from assignment-9 into main in your own fork (URL1), and you recorded your video reflection (URL2)."
    ]
  }
});
