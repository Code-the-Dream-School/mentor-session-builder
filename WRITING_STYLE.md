# Writing Style Guide

This guide applies to student-facing course material: lesson files and assignment files.

## Who we are writing for

Our students are adults learning to program. A large portion of them are English language learners, and many read this material late at night after a full day of work. Some read it on a phone. Most will re-read a paragraph two or three times if it does not land the first time, and some will translate it.

This shapes one core principle:

> **We are writing a manual, not an essay. Clarity beats style. If a sentence is interesting but takes two readings to parse, rewrite it.**

Technical difficulty is fine and expected. Linguistic difficulty is not. A student should never fail to learn a concept because of how we phrased it.

---

## The rules

### 1. Write complete sentences

Every sentence needs a subject and a verb. Sentence fragments read as punchy to a fluent speaker and read as confusing to everyone else.

| Instead of | Write |
|---|---|
| "Technically correct, completely useless." | "That output is technically correct, but it is not useful." |
| "Same three days, two different sets of criteria, no duplicated logic." | "These are the same three days evaluated against two different sets of criteria, and the logic is written only once." |
| "Three zones, three jobs." | "There are three zones, and each has its own job." |
| "No error." | "Python does not raise an error." |
| "Already better." | "This version is already an improvement." |

**Exception:** imperative instructions are complete sentences and are correct. "Print the shape of the array." has an implied subject (*you*). Assignment tasks should keep using them.

**Exception:** table-of-contents entries and headings may be noun phrases. "A short introduction to preprocessing" is fine as a lesson description.

### 2. Use literal language, not figurative

Figurative language requires a reader to know an idiom before they can decode the meaning. Replace it with a plain verb.

| Instead of | Write |
|---|---|
| reach for / reaching for | use, choose |
| pays off, pays for itself | is useful, saves time later |
| earns its place / earns its keep | is worth including, is worth the cost |
| that is the whole trick / the whole move | that is all there is to it |
| under the hood | internally, behind the scenes |
| boils down to | is, comes down to |
| a function wearing a costume | a function with unnecessary structure around it |
| mathematical voodoo wizardry | the underlying mathematics |
| the workhorse of | the most commonly used tool for |
| debugging this at 3am | debugging this months later |
| squint at the output | read the output carefully |
| go digging | search through the source code |

A metaphor is acceptable when it is doing real instructional work and you explain it. "Think of a DataFrame as a spreadsheet you can program" teaches something. "Classes are a tool, not a virtue" does not.

### 3. Avoid phrasal verbs when a single verb exists

Phrasal verbs (verb + preposition, where the meaning is not the sum of the parts) are one of the hardest parts of English for non-native speakers.

| Instead of | Write |
|---|---|
| take apart | separate, examine in pieces |
| figure out | determine, work out the answer |
| wave through | accept without checking |
| chase after | follow, track |
| pick up (a concept) | learn |
| get at | describe, address |
| come up with | create, produce |

Keep phrasal verbs that are standard technical vocabulary: *set up*, *log in*, *roll back*, *run out of memory*. These are the normal names for the things and students need them.

### 4. State the point directly

Do not build to a point through contrast or reversal. Say the thing.

| Instead of | Write |
|---|---|
| "The reason to care is not tidiness. It is that a `DailyWeather` object announces what it contains." | "We care about this because a `DailyWeather` object states what it contains, and a dictionary does not." |
| "Classes are a tool, not a virtue. Reach for one when..." | "Use a class when..." |
| "This is not a bug. It is the model telling you something true." | "This is not a bug. The model is reporting a real pattern in the data." |

The pattern to watch for is **"X is not Y. It is Z."** It is a rhetorical construction, and the reader has to hold a negation in mind while waiting for the real answer. Lead with Z.

### 5. One main idea per sentence

Aim for sentences under about 25 words. When a sentence carries two ideas, split it.

Limit each sentence to **one** em-dash aside. Two asides in a sentence bury the main clause:

> Before: "The component loads once — which matters because `joblib.load` is slow — and exposes a `predict()` method — the thing callers actually use."
>
> After: "The component loads the model once, which matters because `joblib.load` is slow. It then exposes a `predict()` method for callers to use."

Prefer commas and separate sentences over dashes and parentheses.

### 6. Avoid cultural references and untranslatable shorthand

Not every student shares the same cultural background, and references cost comprehension without adding meaning.

- "the hello world of classification" → "the standard first example in classification"
- "won countless Kaggle competitions" → "performs well on a wide range of practical problems"
- "at 3am" / "at 11pm" → "months later" or "when you are under time pressure"

### 7. Use the full form of verbs in explanatory prose

Prefer *do not* over *don't*, *it is* over *it's*, and *we will* over *we'll*. Full forms are marginally easier to read and to translate, and they keep the tone consistent with a reference manual.

This applies to explanatory prose. Quoted speech, error messages, and code comments can stay as they are.

### 8. Ask a question only when you answer it immediately

Rhetorical questions used as transitions ("So why bother?") make the reader guess. If you ask a question, answer it in the next sentence.

Genuine check-for-understanding questions are different and should keep their current form.

### 9. Use one term for one concept

Pick a name and keep it. Do not alternate between *component*, *object*, *wrapper*, and *class* for the same thing, or between *record*, *row*, and *observation*. Repetition is clearer than variety here.

Define each technical term the first time it appears in a week, even if an earlier week defined it.

### 10. Prefer active voice and concrete subjects

| Instead of | Write |
|---|---|
| "The model was fitted on the training data." | "We fit the model on the training data." |
| "It is recommended that you scale first." | "Scale the features first." |
| "There are three things to notice." | "Notice three things." |

---

## Applying the guide

When you write or revise a lesson, read your prose aloud once. The sentences you stumble over are the ones to rewrite. Then check specifically for:

1. Fragments (any sentence with no verb that is not an imperative)
2. The words *reach for*, *pays off*, *under the hood*, *boils down*, *the whole point*
3. Sentences with two or more em-dashes
4. The "X is not Y. It is Z." construction
5. Contractions in explanatory prose

## What this guide does not change

- **Technical depth.** Simplify the language, never the content. Do not remove nuance, caveats, or precision to make a sentence shorter.
- **Direct address.** Second person ("you will build") is correct and should stay.
- **Warmth.** Plain does not mean cold. "This trips up almost everyone the first time" is clear, kind, and worth keeping.
- **Code style.** Code comments, variable names, and output formatting are governed by normal Python conventions, not this guide.
