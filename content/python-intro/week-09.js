/*
  Python Intro — Week 9: External Libraries and APIs
  --------------------------------------------------
  Everything students see during this week's sessions lives in this file.
  Rules for writing content are in week-01.js and MAINTAINING.md.

  Taught by the end of Week 9 (cumulative):
  Weeks 1–7: types, input()/print(), conversion, operators, f-strings, string
  methods; the terminal, venv basics, local Git (branch, add, commit, push, PR);
  if/elif/else, truthy/falsy; lists, tuples, dicts (.get(), .items()), sets;
  for/while, break/continue, range(), enumerate(), list comprehensions,
  sorted()/min()/max()/sum()/len(); functions, return, default parameters,
  scope, docstrings, if __name__ == "__main__"; open() and with, csv, os,
  datetime, import styles.
  Week 8: try/except/else/finally, "as e", raise, logging, defensive
  programming, guard clauses, None checks, assert, safe defaults, pip, venv,
  requirements.txt.
  Week 9: pip install requests, requests.get(), the Response object,
  status codes (200/400/401/404/429/500), .text vs .json(), the JSON-to-Python
  type mapping, query parameters with params={}, headers, API keys read with
  os.environ.get() and sent as "Authorization: Bearer <key>",
  requests.exceptions.RequestException, raise_for_status(), nested JSON
  (["data"]["objects"], ["names"]["common"], ["capitals"][0]["name"]),
  .get() with a default, the "A if condition else B" expression, the transform
  pattern (raw JSON to a clean list of dicts), a fetch-and-return function,
  paging with offset and ["data"]["meta"]["more"], sorted(key=lambda ...,
  reverse=True), and the :, number format (both used in the lesson code).
  NOT taught yet: POST requests, .env files and python-dotenv, classes,
  pandas, matplotlib, pytest.

  Offline practice: the live editor has no requests library and no network.
  Code that calls requests.get() uses run: false, with output copied from the
  lessons or produced locally (see the notes next to each item). Runnable
  practice reads SAVED JSON from "files" with the standard-library json module
  (json.load / json.loads). The json module is not in the Week 9 lesson; the
  slides introduce it as "the same parsing that response.json() does".
  The saved country data keeps the REST Countries v5 shape from the lesson and
  assignment, shortened to a few countries. Populations come from the lesson
  and assignment examples.
*/
CTD.registerWeek({
  course: "python-intro",
  week: 9,
  title: "External Libraries and APIs",
  environment: "VS Code and the terminal",

  objectives: [
    "Make a GET request with requests.get() and parse the JSON response",
    "Read API documentation, send query parameters, and handle common HTTP status codes",
    "Navigate nested JSON and build a clean list of dictionaries from API data"
  ],

  beforeNextSession: [
    "If your Assignment 8 pull request was successful, merge it. Then run git pull origin main.",
    "Sign up for a free REST Countries API key, and store it in the RESTCOUNTRIES_API_KEY environment variable. Do not put the key in your code.",
    "Create an assignment-9 branch, and do your work in a week-9/assignment-9 folder.",
    "Finish the four warmups and the Country Explorer CLI (mini_project.py).",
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
      ["checkin", 5], ["teach-nested", 10], ["teach-transform", 10],
      ["aiReview", 15], ["bugClinic", 15], ["wrapup", 5]
    ],
    late: [
      ["checkin", 5], ["teach-transform", 10], ["bugClinic", 35], ["wrapup", 10]
    ]
  },

  // ------------------------------------------------------------------
  // TEACH: concept slides. Each section can be its own block in the plan.
  // code = starter code for the live editor (every snippet was run in Python 3.12)
  // run: false = shown but not run (requests is not in the browser editor)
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
          answer: "Everything after the <code>?</code>. Each key and value became <code>key=value</code>, with <code>&amp;</code> between them."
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
              ["macOS or Linux", "<code>export RESTCOUNTRIES_API_KEY=\"paste-your-key-here\"</code>"],
              ["Windows PowerShell", "<code>$env:RESTCOUNTRIES_API_KEY=\"paste-your-key-here\"</code>"]
            ]
          },
          code: 'import os\n\napi_key = os.environ.get("RESTCOUNTRIES_API_KEY")\nif not api_key:\n    print("No API key found. Set RESTCOUNTRIES_API_KEY and try again.")\nelse:\n    headers = {"Authorization": f"Bearer {api_key}"}\n    print("The key is ready to send.")',
          run: false,
          output: "No API key found. Set RESTCOUNTRIES_API_KEY and try again.",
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
          title: "Trace the structure first",
          points: [
            "<code>countries.json</code> is a saved, shortened REST Countries response. <code>json.load(f)</code> reads JSON from an open file. The result is the same as <code>response.json()</code>.",
            "The response is a <strong>dict</strong>. The list of countries is two levels down: <code>[\"data\"][\"objects\"]</code>.",
            "Before you write code, ask this question about each value: is it a dict, a list, or a plain value?"
          ],
          code: 'import json\n\nwith open("countries.json") as f:\n    result = json.load(f)\n\nprint(type(result))\nprint(result.keys())\ncountries = result["data"]["objects"]\nprint(type(countries), len(countries))',
          files: { "countries.json": '{\n  "data": {\n    "objects": [\n      {"names": {"common": "Albania"}, "capitals": [{"name": "Tirana"}], "region": "Europe", "population": 2335930},\n      {"names": {"common": "Andorra"}, "capitals": [{"name": "Andorra la Vella"}], "region": "Europe", "population": 89752},\n      {"names": {"common": "Bouvet Island"}, "region": "Antarctic", "population": 0},\n      {"names": {"common": "Finland"}, "capitals": [{"name": "Helsinki"}], "region": "Europe", "population": 5530719},\n      {"names": {"common": "Iceland"}, "capitals": [{"name": "Reykjavik"}], "region": "Europe", "population": 366425}\n    ],\n    "meta": {"total": 5, "count": 5, "limit": 100, "offset": 0, "more": false}\n  }\n}\n' },
          ask: "Why does <code>for country in result:</code> not loop over the countries?",
          answer: "<code>result</code> is a dict with one key, <code>\"data\"</code>. A loop over a dict gives its keys, so the loop runs once, with the string <code>\"data\"</code>."
        },
        {
          title: "Chaining lookups",
          points: [
            "<code>\"names\"</code> is a dict, so you add a key: <code>[\"names\"][\"common\"]</code>.",
            "<code>\"capitals\"</code> is a <strong>list of dicts</strong>, because some countries have more than one capital. Take an item first, and then the key: <code>[\"capitals\"][0][\"name\"]</code>.",
            "Read a chain from left to right. Each step returns a new value, and the next step works on that value."
          ],
          code: 'import json\n\nwith open("countries.json") as f:\n    countries = json.load(f)["data"]["objects"]\n\nfinland = countries[3]\nprint(finland["names"])\nprint(finland["names"]["common"])\nprint(finland["capitals"])\nprint(finland["capitals"][0]["name"])',
          files: { "countries.json": '{\n  "data": {\n    "objects": [\n      {"names": {"common": "Albania"}, "capitals": [{"name": "Tirana"}], "region": "Europe", "population": 2335930},\n      {"names": {"common": "Andorra"}, "capitals": [{"name": "Andorra la Vella"}], "region": "Europe", "population": 89752},\n      {"names": {"common": "Bouvet Island"}, "region": "Antarctic", "population": 0},\n      {"names": {"common": "Finland"}, "capitals": [{"name": "Helsinki"}], "region": "Europe", "population": 5530719},\n      {"names": {"common": "Iceland"}, "capitals": [{"name": "Reykjavik"}], "region": "Europe", "population": 366425}\n    ],\n    "meta": {"total": 5, "count": 5, "limit": 100, "offset": 0, "more": false}\n  }\n}\n' },
          ask: "What would <code>finland[\"capitals\"][0]</code> print without <code>[\"name\"]</code>?",
          answer: "It would print <code>{'name': 'Helsinki'}</code>. That value is a dict. You need <code>[\"name\"]</code> to get the string."
        },
        {
          title: "Missing keys and .get()",
          points: [
            "Some places have no capital. For those places, the <code>\"capitals\"</code> key is missing, or the list is empty.",
            "<code>country[\"capitals\"]</code> raises a <code>KeyError</code> when the key is missing. <code>country.get(\"capitals\")</code> returns <code>None</code> instead.",
            "<code>A if condition else B</code> gives A when the condition is true and B when it is false. <code>None</code> and an empty list both count as false."
          ],
          code: 'import json\n\nwith open("countries.json") as f:\n    countries = json.load(f)["data"]["objects"]\n\nfor country in countries:\n    capital_list = country.get("capitals")\n    capital = capital_list[0]["name"] if capital_list else "N/A"\n    print(f"{country[\'names\'][\'common\']}: {capital}")',
          files: { "countries.json": '{\n  "data": {\n    "objects": [\n      {"names": {"common": "Albania"}, "capitals": [{"name": "Tirana"}], "region": "Europe", "population": 2335930},\n      {"names": {"common": "Andorra"}, "capitals": [{"name": "Andorra la Vella"}], "region": "Europe", "population": 89752},\n      {"names": {"common": "Bouvet Island"}, "region": "Antarctic", "population": 0},\n      {"names": {"common": "Finland"}, "capitals": [{"name": "Helsinki"}], "region": "Europe", "population": 5530719},\n      {"names": {"common": "Iceland"}, "capitals": [{"name": "Reykjavik"}], "region": "Europe", "population": 366425}\n    ],\n    "meta": {"total": 5, "count": 5, "limit": 100, "offset": 0, "more": false}\n  }\n}\n' },
          ask: "Change line 7 to <code>capital_list = country[\"capitals\"]</code>, and run the code. What happens?",
          answer: "Python prints Albania and Andorra, and then raises <code>KeyError: 'capitals'</code> at Bouvet Island, which has no capital."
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
            "Raw API data has nested values and extra fields. <strong>Transform</strong> it into a flat, clean dict for each country.",
            "Use <code>.append()</code> inside the loop to add each new dict to the list.",
            "You built the same kind of list of dicts from CSV files in Week 7."
          ],
          code: 'import json\n\nwith open("countries.json") as f:\n    countries = json.load(f)["data"]["objects"]\n\ncleaned = []\nfor country in countries:\n    capital_list = country.get("capitals")\n    cleaned.append({\n        "name": country["names"]["common"],\n        "capital": capital_list[0]["name"] if capital_list else "N/A",\n        "region": country["region"],\n        "population": country["population"]\n    })\n\nprint(len(cleaned))\nprint(cleaned[0])\nprint(cleaned[2])',
          files: { "countries.json": '{\n  "data": {\n    "objects": [\n      {"names": {"common": "Albania"}, "capitals": [{"name": "Tirana"}], "region": "Europe", "population": 2335930},\n      {"names": {"common": "Andorra"}, "capitals": [{"name": "Andorra la Vella"}], "region": "Europe", "population": 89752},\n      {"names": {"common": "Bouvet Island"}, "region": "Antarctic", "population": 0},\n      {"names": {"common": "Finland"}, "capitals": [{"name": "Helsinki"}], "region": "Europe", "population": 5530719},\n      {"names": {"common": "Iceland"}, "capitals": [{"name": "Reykjavik"}], "region": "Europe", "population": 366425}\n    ],\n    "meta": {"total": 5, "count": 5, "limit": 100, "offset": 0, "more": false}\n  }\n}\n' },
          ask: "Suppose line 9 said <code>cleaned = {</code> instead of <code>cleaned.append({</code>. What would <code>cleaned</code> hold at the end?",
          answer: "It would hold only one dict, for the last country. Each time through the loop, the assignment would replace the old value instead of adding to the list."
        },
        {
          title: "Search with a partial match",
          points: [
            "<code>term in name</code> checks whether the text appears anywhere in the name. This is a <strong>partial match</strong>.",
            "Call <code>.lower()</code> on both sides, so that capital letters do not matter.",
            "<code>:,</code> in an f-string adds commas to a large number, such as <code>5,530,719</code>."
          ],
          code: 'countries = [\n    {"name": "Albania", "capital": "Tirana", "region": "Europe", "population": 2335930},\n    {"name": "Bouvet Island", "capital": "N/A", "region": "Antarctic", "population": 0},\n    {"name": "Finland", "capital": "Helsinki", "region": "Europe", "population": 5530719},\n    {"name": "Iceland", "capital": "Reykjavik", "region": "Europe", "population": 366425}\n]\n\nterm = input("Search: ")\nfor c in countries:\n    if term.lower() in c["name"].lower():\n        print(f"{c[\'name\']} — Capital: {c[\'capital\']} | Population: {c[\'population\']:,}")',
          inputs: "LAND",
          ask: "Remove both <code>.lower()</code> calls on line 10, and search for <code>LAND</code> again. What happens?",
          answer: "Python finds no matches, so nothing prints. <code>\"LAND\"</code> is not part of <code>\"Finland\"</code>, because the capital letters are different."
        },
        {
          title: "Sort by population, largest first",
          points: [
            "<code>sorted()</code> can take <code>key=</code>, a function that chooses the value to sort by.",
            "<code>lambda c: c[\"population\"]</code> is a short function. It receives one dict and returns its population.",
            "<code>reverse=True</code> puts the largest value first."
          ],
          code: 'countries = [\n    {"name": "Albania", "region": "Europe", "population": 2335930},\n    {"name": "Andorra", "region": "Europe", "population": 89752},\n    {"name": "Bouvet Island", "region": "Antarctic", "population": 0},\n    {"name": "Finland", "region": "Europe", "population": 5530719},\n    {"name": "Iceland", "region": "Europe", "population": 366425}\n]\n\nregion = input("Region: ")\nmatches = [c for c in countries if c["region"].lower() == region.lower()]\nfor c in sorted(matches, key=lambda c: c["population"], reverse=True):\n    print(f"{c[\'name\']}: {c[\'population\']:,}")',
          inputs: "europe",
          ask: "Remove <code>reverse=True</code> from line 11. Which country comes first now?",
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
          files: { "saved_pages.json": '{\n  "0": {"data": {"objects": [{"names": {"common": "Albania"}, "capitals": [{"name": "Tirana"}], "region": "Europe", "population": 2335930}, {"names": {"common": "Andorra"}, "capitals": [{"name": "Andorra la Vella"}], "region": "Europe", "population": 89752}], "meta": {"total": 5, "count": 2, "limit": 2, "offset": 0, "more": true}}},\n  "2": {"data": {"objects": [{"names": {"common": "Bouvet Island"}, "region": "Antarctic", "population": 0}, {"names": {"common": "Finland"}, "capitals": [{"name": "Helsinki"}], "region": "Europe", "population": 5530719}], "meta": {"total": 5, "count": 2, "limit": 2, "offset": 2, "more": true}}},\n  "4": {"data": {"objects": [{"names": {"common": "Iceland"}, "capitals": [{"name": "Reykjavik"}], "region": "Europe", "population": 366425}], "meta": {"total": 5, "count": 1, "limit": 2, "offset": 4, "more": false}}}\n}\n' },
          ask: "Suppose your program makes only one request, with no loop. It runs without an error. How would you notice that countries are missing?",
          answer: "Search for a country near the end of the alphabet, such as Zimbabwe, or count the list. One request returns at most 100 countries, so the search finds nothing and the count is too small."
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
      code: 'country = {"names": {"common": "Iceland"}, "capitals": [{"name": "Reykjavik"}]}\nprint(country["capitals"][0])\nprint(len(country["capitals"]))\nprint(country["names"]["common"][0])',
      output: "{'name': 'Reykjavik'}\n1\nI",
      explain: [
        "<code>country[\"capitals\"][0]</code> is the first item in the list, which is a whole dict.",
        "The list has one capital, so its length is 1.",
        "<code>country[\"names\"][\"common\"]</code> is the string <code>\"Iceland\"</code>. Then <code>[0]</code> takes its first character."
      ]
    },
    {
      title: "Missing or empty",
      concept: "Truthy and falsy values",
      code: 'places = [\n    {"name": "Albania", "capitals": [{"name": "Tirana"}]},\n    {"name": "Place A", "capitals": []},\n    {"name": "Place B"}\n]\nfor place in places:\n    capital_list = place.get("capitals")\n    capital = capital_list[0]["name"] if capital_list else "N/A"\n    print(place["name"], "-", capital)',
      output: "Albania - Tirana\nPlace A - N/A\nPlace B - N/A",
      explain: [
        "Place A has an empty list. An empty list counts as false, so the result is \"N/A\".",
        "Place B has no <code>\"capitals\"</code> key. <code>.get()</code> returns <code>None</code>, which also counts as false.",
        "One check handles both cases, and <code>[0]</code> runs only when the list has an item."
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
      title: "No capital",
      code: 'import json\n\nwith open("countries.json") as f:\n    countries = json.load(f)["data"]["objects"]\n\nfor country in countries:\n    name = country["names"]["common"]\n    capital = country["capitals"][0]["name"]\n    print(f"{name}: {capital}")',
      files: { "countries.json": '{\n  "data": {\n    "objects": [\n      {"names": {"common": "Albania"}, "capitals": [{"name": "Tirana"}], "region": "Europe", "population": 2335930},\n      {"names": {"common": "Andorra"}, "capitals": [{"name": "Andorra la Vella"}], "region": "Europe", "population": 89752},\n      {"names": {"common": "Bouvet Island"}, "region": "Antarctic", "population": 0},\n      {"names": {"common": "Finland"}, "capitals": [{"name": "Helsinki"}], "region": "Europe", "population": 5530719},\n      {"names": {"common": "Iceland"}, "capitals": [{"name": "Reykjavik"}], "region": "Europe", "population": 366425}\n    ],\n    "meta": {"total": 5, "count": 5, "limit": 100, "offset": 0, "more": false}\n  }\n}\n' },
      traceback: "Albania: Tirana\nAndorra: Andorra la Vella\nTraceback (most recent call last):\n  File \"main.py\", line 8, in <module>\n    capital = country[\"capitals\"][0][\"name\"]\n              ~~~~~~~^^^^^^^^^^^^\nKeyError: 'capitals'",
      where: 8,
      what: "KeyError",
      why: "The first two countries work. The third entry, Bouvet Island, has no <code>\"capitals\"</code> key, so <code>country[\"capitals\"]</code> raises a <code>KeyError</code>. The <code>^^^</code> markers point to that first lookup on the line.",
      fix: 'import json\n\nwith open("countries.json") as f:\n    countries = json.load(f)["data"]["objects"]\n\nfor country in countries:\n    name = country["names"]["common"]\n    capital_list = country.get("capitals")\n    capital = capital_list[0]["name"] if capital_list else "N/A"\n    print(f"{name}: {capital}")',
      takeaway: "Real API data is not complete. For any key that might be missing, use <code>.get()</code> and choose a default value."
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
      takeaway: "<code>string indices must be integers</code> usually means that you have text, not data. With an API, the same error happens when you use <code>response.text</code> instead of <code>response.json()</code>."
    },
    {
      title: "A list, not a dict",
      code: 'iceland = {"names": {"common": "Iceland"}, "capitals": [{"name": "Reykjavik"}]}\nprint("Capital:", iceland["capitals"]["name"])',
      traceback: "Traceback (most recent call last):\n  File \"main.py\", line 2, in <module>\n    print(\"Capital:\", iceland[\"capitals\"][\"name\"])\n                      ~~~~~~~~~~~~~~~~~~~^^^^^^^^\nTypeError: list indices must be integers or slices, not str",
      where: 2,
      what: "TypeError",
      why: "<code>iceland[\"capitals\"]</code> is a <strong>list</strong>. A list accepts number positions, not a key such as <code>\"name\"</code>. The <code>\"name\"</code> key is inside the first item of the list.",
      fix: 'iceland = {"names": {"common": "Iceland"}, "capitals": [{"name": "Reykjavik"}]}\nprint("Capital:", iceland["capitals"][0]["name"])',
      takeaway: "When you see <code>list indices must be integers</code>, you skipped a step. Add <code>[0]</code> to choose an item from the list first."
    },
    {
      title: "KeyError: 0",
      code: 'import json\n\nwith open("countries.json") as f:\n    countries = json.load(f)["data"]\n\nfirst = countries[0]\nprint(first["names"]["common"])',
      files: { "countries.json": '{\n  "data": {\n    "objects": [\n      {"names": {"common": "Albania"}, "capitals": [{"name": "Tirana"}], "region": "Europe", "population": 2335930},\n      {"names": {"common": "Andorra"}, "capitals": [{"name": "Andorra la Vella"}], "region": "Europe", "population": 89752},\n      {"names": {"common": "Bouvet Island"}, "region": "Antarctic", "population": 0},\n      {"names": {"common": "Finland"}, "capitals": [{"name": "Helsinki"}], "region": "Europe", "population": 5530719},\n      {"names": {"common": "Iceland"}, "capitals": [{"name": "Reykjavik"}], "region": "Europe", "population": 366425}\n    ],\n    "meta": {"total": 5, "count": 5, "limit": 100, "offset": 0, "more": false}\n  }\n}\n' },
      traceback: "Traceback (most recent call last):\n  File \"main.py\", line 6, in <module>\n    first = countries[0]\n            ~~~~~~~~~^^^\nKeyError: 0",
      where: 6,
      what: "KeyError",
      why: "The message <code>KeyError: 0</code> is short and confusing. <code>countries</code> holds the <code>\"data\"</code> dict, which has the keys <code>\"objects\"</code> and <code>\"meta\"</code>. With a dict, <code>[0]</code> looks for a <strong>key</strong> named 0, and there is no such key. The list is one more level down.",
      fix: 'import json\n\nwith open("countries.json") as f:\n    countries = json.load(f)["data"]["objects"]\n\nfirst = countries[0]\nprint(first["names"]["common"])',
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
      why: "<code>in</code> compares the exact characters, and capital letters count. <code>\"finland\"</code> is not part of <code>\"Finland\"</code>, because <code>f</code> and <code>F</code> are different characters. The assignment asks for a case-insensitive search.",
      fix: 'countries = ["Albania", "Andorra", "Finland", "Iceland"]\nterm = input("Search: ")\nmatches = []\nfor name in countries:\n    if term.lower() in name.lower():\n        matches.append(name)\nprint(f"Matches: {matches}")',
      fixInput: "finland",
      takeaway: "Test a search with lowercase, uppercase, and part of a word. Call <code>.lower()</code> on both sides of the comparison."
    },
    {
      title: "401 Unauthorized",
      run: false,
      code: 'import requests\n\nurl = "https://api.restcountries.com/countries/v5/region/Europe"\nresponse = requests.get(url, params={"response_fields": "names.common"})\nresponse.raise_for_status()\nfor country in response.json()["data"]["objects"]:\n    print(country["names"]["common"])',
      traceback: 'Traceback (most recent call last):\n  File "main.py", line 5, in <module>\n    response.raise_for_status()\n  File "/Users/you/python_class/.venv/lib/python3.12/site-packages/requests/models.py", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 401 Client Error: Unauthorized for url: https://api.restcountries.com/countries/v5/region/Europe?response_fields=names.common',
      where: 5,
      what: "requests.exceptions.HTTPError",
      why: "The server answered with 401 Unauthorized, because the request has no API key. <code>raise_for_status()</code> turned the 401 into an exception. The traceback also shows a line inside the <code>requests</code> library, but your code is the part to fix.",
      fix: 'import os\nimport requests\n\napi_key = os.environ.get("RESTCOUNTRIES_API_KEY")\nheaders = {"Authorization": f"Bearer {api_key}"}\nurl = "https://api.restcountries.com/countries/v5/region/Europe"\nresponse = requests.get(url, headers=headers, params={"response_fields": "names.common"})\nresponse.raise_for_status()\nfor country in response.json()["data"]["objects"]:\n    print(country["names"]["common"])',
      takeaway: "For a 401 from REST Countries, check two things: the <code>Authorization</code> header is in the request, and the environment variable is set in this terminal."
    }
  ],

  // ------------------------------------------------------------------
  // AI CODE REVIEW
  // ------------------------------------------------------------------
  aiReview: [
    {
      title: "Search the countries",
      section: "Mini-project, steps 1, 3, and 5",
      request: "Here is a saved REST Countries response in sample_countries.json. Write Python that turns it into a list of dicts and lets me search by name.",
      requirements: [
        "Fetches <strong>all</strong> countries from the API when the script starts (the sample file is only for understanding the structure)",
        "Builds a list of dicts with the keys <code>name</code>, <code>capital</code>, <code>region</code>, and <code>population</code>",
        "Search is a <strong>case-insensitive</strong>, partial match",
        "Shows <code>\"N/A\"</code> for a country with no capital instead of crashing"
      ],
      code: 'import json\n\nwith open("../data/sample_countries.json") as f:\n    raw = json.load(f)\n\ncountries = []\nfor country in raw["data"]["objects"]:\n    countries.append({\n        "name": country["names"]["common"],\n        "capital": country["capitals"][0]["name"],\n        "region": country["region"],\n        "population": country["population"]\n    })\n\nterm = input("Search: ")\nfor c in countries:\n    if term in c["name"]:\n        print(f"{c[\'name\']} — Capital: {c[\'capital\']} | Region: {c[\'region\']} | Population: {c[\'population\']:,}")',
      files: { "../data/sample_countries.json": '{\n  "data": {\n    "objects": [\n      {"names": {"common": "Albania"}, "capitals": [{"name": "Tirana"}], "region": "Europe", "population": 2335930},\n      {"names": {"common": "Andorra"}, "capitals": [{"name": "Andorra la Vella"}], "region": "Europe", "population": 89752},\n      {"names": {"common": "Finland"}, "capitals": [{"name": "Helsinki"}], "region": "Europe", "population": 5530719},\n      {"names": {"common": "Iceland"}, "capitals": [{"name": "Reykjavik"}], "region": "Europe", "population": 366425}\n    ],\n    "meta": {"total": 4, "count": 4, "limit": 100, "offset": 0, "more": false}\n  }\n}\n' },
      testInput: "fin",
      sampleInput: "land",
      sampleOutput: "Search: land\nFinland — Capital: Helsinki | Region: Europe | Population: 5,530,719\nIceland — Capital: Reykjavik | Region: Europe | Population: 366,425",
      issues: [
        {
          lines: [10],
          title: "It crashes on a country with no capital",
          detail: "Every country in this small sample has a capital, so the code works here. The real API includes places with no <code>\"capitals\"</code> key, and this line raises a <code>KeyError</code> for them. Use <code>.get(\"capitals\")</code> and <code>\"N/A\"</code>."
        },
        {
          lines: [17],
          title: "The search is case-sensitive",
          detail: "Search for <code>fin</code>. Nothing prints, because <code>\"fin\"</code> is not part of <code>\"Finland\"</code>. Use <code>term.lower() in c[\"name\"].lower()</code>."
        },
        {
          lines: [3, 4],
          title: "It reads the sample file instead of the API",
          detail: "The request asked for the sample file, so the AI used it. Your mini-project must fetch the data with <code>requests.get()</code>, send your API key, and request every page."
        }
      ],
      strengths: [
        "It transforms the nested data into a clean list of dicts with <code>.append()</code>.",
        "It reaches the nested values correctly: <code>[\"names\"][\"common\"]</code> and <code>[\"capitals\"][0][\"name\"]</code>.",
        "It uses <code>:,</code> to add commas to the population."
      ],
      followUp: "The AI tested its code with the sample file, and it worked. Which two test searches, and which change to the data, would show every problem?"
    },
    {
      title: "Access specific fields",
      section: "Warmup 2",
      request: "Here is the response from the Agify API, saved in agify.json. Print the name and age, and print a fallback for a birthday key that does not exist.",
      requirements: [
        "Prints the <code>name</code> and <code>age</code> fields",
        "Uses <code>.get()</code> for the missing key (the assignment says to use <code>.get()</code>)",
        "Prints a fallback message instead of raising a <code>KeyError</code>"
      ],
      code: 'import json\n\n# A saved copy of response.json() from https://api.agify.io/?name=michael\nwith open("agify.json") as f:\n    data = json.load(f)\n\nprint("Name:", data["name"])\nprint("Predicted age:", data["age"])\ntry:\n    print("Birthday:", data["birthday"])\nexcept:\n    print("Birthday: Not available")',
      files: { "agify.json": '{"name": "michael", "age": 40, "count": 112758}\n' },
      sampleOutput: "Name: michael\nPredicted age: 40\nBirthday: Not available",
      issues: [
        {
          lines: [9, 10, 11, 12],
          title: "try/except instead of .get()",
          detail: "The output is correct, but the assignment asks you to use <code>.get()</code> for the missing key: <code>data.get(\"birthday\", \"Not available\")</code>. One line replaces four."
        },
        {
          lines: [11],
          title: "A bare except:",
          detail: "<code>except:</code> catches every error, not only <code>KeyError</code>. A typo in line 10 would also print \"Not available\", and you would never see the real problem."
        }
      ],
      strengths: [
        "It reads <code>name</code> and <code>age</code> with the correct keys.",
        "The output matches the format in the assignment.",
        "The comment explains where the data came from."
      ],
      followUp: "The output is exactly right. Why does the assignment still ask for <code>.get()</code>? When is a <code>try</code>/<code>except</code> the better choice?"
    },
    {
      title: "The menu loop",
      section: "Mini-project, steps 1, 2, and 4",
      request: "load_countries() already works. Write the menu loop for my Country Explorer, with option 2: filter by region.",
      requirements: [
        "Fetches the data <strong>once</strong>, when the script starts, not on every menu choice",
        "Shows the menu in a <code>while</code> loop until the user chooses 3",
        "Option 2 prints the countries in the region, sorted by population, <strong>largest first</strong>"
      ],
      code: 'import json\n\ndef load_countries():\n    with open("countries.json") as f:  # stands in for the API requests\n        raw = json.load(f)\n    countries = []\n    for country in raw["data"]["objects"]:\n        capital_list = country.get("capitals")\n        countries.append({\n            "name": country["names"]["common"],\n            "capital": capital_list[0]["name"] if capital_list else "N/A",\n            "region": country["region"],\n            "population": country["population"]\n        })\n    return countries\n\nwhile True:\n    print("=== Country Explorer ===")\n    print("1. Search by name")\n    print("2. Filter by region")\n    print("3. Quit")\n    choice = input("Choose an option (1-3): ")\n    countries = load_countries()\n    if choice == "2":\n        region = input("Region: ")\n        matches = [c for c in countries if c["region"].lower() == region.lower()]\n        for c in sorted(matches, key=lambda c: c["population"]):\n            print(f"{c[\'name\']}: {c[\'population\']:,}")\n    elif choice == "3":\n        print("Goodbye!")\n        break',
      files: { "countries.json": '{\n  "data": {\n    "objects": [\n      {"names": {"common": "Albania"}, "capitals": [{"name": "Tirana"}], "region": "Europe", "population": 2335930},\n      {"names": {"common": "Andorra"}, "capitals": [{"name": "Andorra la Vella"}], "region": "Europe", "population": 89752},\n      {"names": {"common": "Bouvet Island"}, "region": "Antarctic", "population": 0},\n      {"names": {"common": "Finland"}, "capitals": [{"name": "Helsinki"}], "region": "Europe", "population": 5530719},\n      {"names": {"common": "Iceland"}, "capitals": [{"name": "Reykjavik"}], "region": "Europe", "population": 366425}\n    ],\n    "meta": {"total": 5, "count": 5, "limit": 100, "offset": 0, "more": false}\n  }\n}\n' },
      testInput: "2\nEurope\n3",
      sampleInput: "2\nEurope\n3",
      sampleOutput: "=== Country Explorer ===\n1. Search by name\n2. Filter by region\n3. Quit\nChoose an option (1-3): 2\nRegion: Europe\nAndorra: 89,752\nIceland: 366,425\nAlbania: 2,335,930\nFinland: 5,530,719\n=== Country Explorer ===\n1. Search by name\n2. Filter by region\n3. Quit\nChoose an option (1-3): 3\nGoodbye!",
      issues: [
        {
          lines: [23],
          title: "It loads the data on every menu choice",
          detail: "<code>load_countries()</code> is inside the loop. With the real API, every menu choice would send about 3 requests, and the free plan allows 1,000 requests each month. Move this line above <code>while True:</code>."
        },
        {
          lines: [27],
          title: "The smallest country comes first",
          detail: "The assignment asks for the largest population first. Add <code>reverse=True</code> to <code>sorted()</code>."
        }
      ],
      strengths: [
        "<code>load_countries()</code> uses <code>.get()</code> and <code>\"N/A\"</code> for a missing capital.",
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
      { q: "Do you see <code>ModuleNotFoundError: No module named 'requests'</code>? Activate your virtual environment, and run <code>pip install requests</code> inside it.", tag: "venv" },
      { q: "Do you get a 401 status code? Check that <code>RESTCOUNTRIES_API_KEY</code> is set in this terminal and that you send <code>headers={\"Authorization\": f\"Bearer {api_key}\"}</code>.", tag: "401" },
      { q: "Does your output show <code>&lt;Response [200]&gt;</code>? Call <code>response.json()</code> to get the data.", tag: "Response" },
      { q: "Do you see <code>string indices must be integers</code>? You are using text. Use <code>response.json()</code>, not <code>response.text</code>.", tag: "TypeError" },
      { q: "Are you looping over <code>response.json()</code> directly? The countries are at <code>[\"data\"][\"objects\"]</code>.", tag: "Nested JSON" },
      { q: "Do you get <code>KeyError: 'capitals'</code> or an <code>IndexError</code>? Use <code>.get(\"capitals\")</code>, and check that the list is not empty.", tag: "Missing data" },
      { q: "Does your program find only 25 or 100 countries? Request every page with <code>offset</code> until <code>[\"data\"][\"meta\"][\"more\"]</code> is false.", tag: "Paging" },
      { q: "Does your list hold only one country? Use <code>.append()</code> inside the loop instead of <code>=</code>.", tag: "Transform" },
      { q: "Do you catch <code>requests.exceptions.RequestException</code>? <code>HTTPError</code> alone misses connection errors, and <code>Exception</code> is too broad.", tag: "Errors" },
      { q: "Is your API key written in a .py file? Delete that key on your API Keys page, create a new key, and read it with <code>os.environ.get()</code>.", tag: "API key" }
    ],
    submitChecklist: [
      "You merged your Assignment 8 pull request (if it was successful) and ran git pull origin main.",
      "Your work is on the assignment-9 branch, in the week-9/assignment-9 folder.",
      "requests is installed in your virtual environment, and requirements.txt is up to date.",
      "warmup1.py calls requests.get() for Agify and prints the status code and response.json().",
      "warmup2.py prints name and age and uses .get() with a fallback for a missing key.",
      "warmup3.py sends your API key, loops over [\"data\"][\"objects\"], and prints the first 10 country names, one on each line.",
      "warmup4.py catches requests.exceptions.RequestException and checks for a status code other than 200.",
      "mini_project.py fetches every page of countries once, before the menu, with your API key in an Authorization header.",
      "The data is a list of dicts with a name, capital, region, and population, and a missing capital shows N/A.",
      "The menu repeats until option 3. Search is case-insensitive and partial, and region results are sorted largest first.",
      "The first request is inside try/except with a status check, and the program prints a message and exits if it fails.",
      "Your API key is not in any file in your repository.",
      "Your pull request goes from assignment-9 into main in your own fork (URL1), and you recorded your video reflection (URL2)."
    ]
  }
});
