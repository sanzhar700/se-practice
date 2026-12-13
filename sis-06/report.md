# SIS #06 — Report

**Name:** Sanzhar Sansyzbayev
**Group:** not confirmed
**Date:** 13 December 2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | Event Seat Checker — validates a fictional event seat request against capacity. |
| The feature (one line) | Decide whether 1–4 requested seats can be accepted without changing stored attendance. |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | Python 3, standard library |
| Low-code platform and plan | LibreOffice Calc, free desktop application (to be verified) |
| Assistant (tool) | ChatGPT (Codex) |
| Exact model (with its version, or `not displayed`) | GPT-6; exact build not displayed |
| Environment (OS, browser, editor, runtime versions) | macOS; Chrome; VS Code; Python version to record before implementation |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- AI-prepared working draft; student must review and approve the wording and criteria. -->
The intended user is an event organizer or volunteer who needs a quick, consistent way to assess a seat request before replying. The problem is small but common: manual arithmetic can accept more attendees than a room can hold, while vague rejection messages leave the organizer unsure how many seats remain. Event Seat Checker takes three fictional numeric inputs: the event capacity, the number of attendees already confirmed, and the number of seats in the new request. It returns either an acceptance with the number of seats remaining after the request, a capacity rejection that reports the current remaining capacity, or a clear validation error. The feature is read-only: it evaluates a request but does not reserve seats, store names, or update attendance. The scope includes integer validation, the allowed request size of one through four seats, capacity bounds, repeatable results for the same inputs, and user-facing messages. It excludes registration accounts, payments, waitlists, persistence, external services, and real student or event records. The code and the free spreadsheet implementation will use the same rules and fictional test data. The comparison will consider whether both versions produce the expected result for the same eight cases, including boundary, invalid, repeated, and error inputs. This draft describes the chosen problem and scope; the student must verify that it represents their own application choice before submission.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | For capacity 12, 3 confirmed and a request for 2, show accepted and 7 remaining. | normal | T1 |
| AC2 | A request for 1 seat is accepted when at least 1 seat remains. | normal | T2 |
| AC3 | A request for 4 seats is accepted when exactly 4 seats remain, leaving 0. | normal | T3 |
| AC4 | A request for 0 or 5 seats is rejected with a 1–4 guidance message; attendance is unchanged. | invalid input | T4–T5 |
| AC5 | Confirmed attendees above capacity are rejected as invalid data, not shown as negative availability. | invalid input | T6 |
| AC6 | Missing or nonnumeric capacity returns a readable error and does not crash. | failure | T8 |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | | |
| Core logic | | |
| User-facing output | | |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
(paste here)
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | |
| Plan (`free` and its name) | |
| Built-in AI used? (`no` / `yes`: what it generated) | |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | |
| Rules | Validate all inputs; accept iff request ≤ capacity − confirmed; do not mutate or persist attendance. |
| Outputs | status (`ACCEPT`, `FULL`, `INVALID`, `ERROR`), remaining before and after, explanatory message. |
| Sample data | |
| Expressions | |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| | |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | capacity=12, confirmed=3, request=2 | ACCEPT; 7 remain | NOT RUN | NOT RUN | NOT RUN | NOT RUN |
| T2 | boundary | capacity=12, confirmed=0, request=1 | ACCEPT; 11 remain | NOT RUN | NOT RUN | NOT RUN | NOT RUN |
| T3 | boundary | capacity=12, confirmed=8, request=4 | ACCEPT; 0 remain | NOT RUN | NOT RUN | NOT RUN | NOT RUN |
| T4 | boundary | capacity=12, confirmed=3, request=0 | INVALID; request must be 1–4 | NOT RUN | NOT RUN | NOT RUN | NOT RUN |
| T5 | boundary | capacity=12, confirmed=3, request=5 | INVALID; request must be 1–4 | NOT RUN | NOT RUN | NOT RUN | NOT RUN |
| T6 | invalid | capacity=12, confirmed=13, request=1 | INVALID; confirmed cannot exceed capacity | NOT RUN | NOT RUN | NOT RUN | NOT RUN |
| T7 | repeated | Run T1 twice without changing inputs | Same ACCEPT result both times; no state mutation | NOT RUN | NOT RUN | NOT RUN | NOT RUN |
| T8 | error | capacity="twelve", confirmed=3, request=1 | ERROR; identify capacity as needing a whole number | NOT RUN | NOT RUN | NOT RUN | NOT RUN |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
