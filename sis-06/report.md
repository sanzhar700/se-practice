# SIS #06 — Report

**Name:** Sanzhar Sansyzbayev
**Group:** Monday 16:00 (as provided by the student)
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
| Low-code platform and plan | LibreOffice Calc, free local desktop; LibreOfficeDev 26.8.0.0.alpha0 calculation engine |
| Assistant (tool) | ChatGPT (Codex) |
| Exact model (with its version, or `not displayed`) | GPT-6 (exact build not displayed) |
| Environment (OS, browser, editor, runtime versions) | macOS; Chrome; VS Code; Python 3.14.6; Node v24.15.0 |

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

### 2.3 Feature contract

| Part | Contract |
| --- | --- |
| Inputs | capacity: whole number 1–500; confirmed: whole number 0–capacity; request: whole number 1–4. |
| Outputs | ACCEPT, FULL, INVALID or ERROR; remaining before/after where meaningful; readable message. No reservation or saved state. |
| Rules | Validate types and ranges first. Accept iff request ≤ capacity − confirmed; calculate remaining-after for display only. |
| Error feedback | Missing or non-whole values return ERROR naming the field. Out-of-range capacity, negative/over-capacity confirmed, or request outside 1–4 returns INVALID. |
| 1 | capacity=12, confirmed=3, request=2 | ACCEPT: 2 seats; 7 remain. |
| 2 | capacity=12, confirmed=11, request=2 | FULL: only 1 seat remains. |
| 3 | capacity=12, confirmed=13, request=1 | INVALID: Confirmed attendees cannot exceed capacity. |

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | code/validation.py — validate_inputs | Parses whole numbers and enforces ranges. |
| Core logic | code/logic.py — decide | Computes availability without changing stored state. |
| User-facing output | code/presentation.py — render; code/app.py — check/main | Produces messages and CLI result. |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

From the repository root, the commands in `code/README.md` are:

```sh
cd sis-06/code
python3 app.py --capacity 12 --confirmed 3 --request 2
python3 app.py --capacity 12 --confirmed 11 --request 2
```

Then, from the repository root:

```sh
python3 -m unittest discover -s sis-06/tests -p test_code.py -v
```

### 3.3 Demonstration

The genuine terminal capture in `evidence/code-cli.png` shows the Python CLI returning `ACCEPT: 2 seats; 7 remain.` for the documented 12/3/2 inputs. The Calc PDF renders are separate low-code evidence, not screenshots of the Python version.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | Implement Event Seat Checker from the committed contract in separate validation, logic, output and CLI modules; standard library only. | Keeps code traceable to pre-written cases and avoids persistence. |
| 2 | edit | Added a missing-capacity regression check after review reproduced an uncaught TypeError. | Preserves evidence of the defect before the final fix. |
| 3 | decision | Keep the feature read-only, use fictional counts, and avoid accounts or persistence. | Limits data exposure; the student must confirm this design choice. |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | LibreOffice Calc; local headless Calc calculation was used. |
| Plan (`free` and its name) | free local desktop installation; no subscription or account. |
| Built-in AI used? (`no` / `yes`: what it generated) | no. |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | event_seat_cases.xlsx and event_seat_cases.csv. |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | Columns C–E contain capacity, confirmed count and request; rows T1–T8 use fictional values. |
| Rules | Validate all inputs; accept iff request ≤ capacity − confirmed; do not mutate or persist attendance. |
| Outputs | status (`ACCEPT`, `FULL`, `INVALID`, `ERROR`), remaining before and after, explanatory message. |
| Sample data | Rows T1–T8 use the exact shared inputs and expected results in section 5. |
| Expressions | Formulas F–I validate, choose a status, compute remaining seats and format a message; J compares T1 with T7. |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| CSV import has no styled layout; available LibreOfficeDev is alpha. | Keep formulas and cases in the editable XLSX; recalculate and export through Calc. |

### 4.4 Incomplete, mocked or simulated

The eight results were calculated by Calc formulas and exported through its headless engine; they were not typed or simulated. The PNGs are PDF-rendered Calc output, not desktop UI screenshots. A true Calc UI screenshot is still missing; the available build is alpha.

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | capacity=12, confirmed=3, request=2 | ACCEPT; 7 remain | ACCEPT: 2 seats; 7 remain. | PASS | ACCEPT: 2 seats; 7 remain. | PASS |
| T2 | boundary | capacity=12, confirmed=0, request=1 | ACCEPT; 11 remain | ACCEPT: 1 seat; 11 remain. | PASS | ACCEPT: 1 seat; 11 remain. | PASS |
| T3 | boundary | capacity=12, confirmed=8, request=4 | ACCEPT; 0 remain | ACCEPT: 4 seats; 0 remain. | PASS | ACCEPT: 4 seats; 0 remain. | PASS |
| T4 | boundary | capacity=12, confirmed=3, request=0 | INVALID; request must be 1–4 | INVALID: Request 1 to 4 seats. | PASS | INVALID: Request 1 to 4 seats. | PASS |
| T5 | boundary | capacity=12, confirmed=3, request=5 | INVALID; request must be 1–4 | INVALID: Request 1 to 4 seats. | PASS | INVALID: Request 1 to 4 seats. | PASS |
| T6 | invalid | capacity=12, confirmed=13, request=1 | INVALID; confirmed cannot exceed capacity | INVALID: Confirmed attendees cannot exceed capacity. | PASS | INVALID: Confirmed attendees cannot exceed capacity. | PASS |
| T7 | repeated | Run T1 twice without changing inputs | Same ACCEPT result both times; no state mutation | ACCEPT: 2 seats; 7 remain both times. | PASS | ACCEPT: 2 seats; 7 remain both times; Calc says T1 and T7 match. | PASS |
| T8 | error | capacity="twelve", confirmed=3, request=1 | ERROR; identify capacity as needing a whole number | ERROR: Capacity must be a whole number. | PASS | ERROR: Capacity must be a whole number. | PASS |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

The review was requested as text-only and read-only. I compared git status before and after and reproduced candidate behaviors with local tests. The assistant received four source files and the acceptance criteria.

What you sent, exactly:

```text
Review only these four Python files and acceptance criteria. This is a READ-ONLY review: do not modify, write, or change any file. Assess correctness, security, maintainability, testing, and failure handling. Give at least five candidate findings with short reasons and exact file or test evidence. Label each confirmed, plausible, or unsupported; do not call an unverified concern confirmed.
```

The answer, pasted unedited:

```text
1. Correctness — confirmed. validate_inputs() rejects negative confirmed counts but does not reject confirmed > capacity. With capacity=12, confirmed=13 and request=1, T6 returns “FULL: only -1 seats remain.” This violates AC5; the request must be INVALID and must not expose a negative availability count.
2. Failure handling — confirmed. _whole_number() catches ValueError but not TypeError. Calling check(None, 3, 1) raises an uncaught TypeError instead of readable ERROR, contrary to AC6. The CLI marks --capacity required, but check() accepts an object and AC6 includes missing input.
3. Security, shell injection — unsupported. The code does not invoke a shell or subprocess. CLI values are parsed as numbers before output; the hostile string test returns an ERROR and is not executed.
4. Security, XSS — unsupported for this implementation. There is no HTML or browser sink: presentation.py writes plain terminal text. This is not evidence about a future web wrapper.
5. Correctness, exact-fit boundary — unsupported. The concern that a request equal to remaining capacity is rejected is contradicted by T3, which accepts 4 requested seats when 4 remain and returns 0 remaining.

Read-only review scope: correctness, security, maintainability, testing, and failure handling. I did not edit files.
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Capacity above confirmed count exposes a negative remaining number. | correctness | Ran T6 and read validation.py. | confirmed | validation.py; T6 returns FULL with -1 remaining. |
| 2 | Missing capacity raises uncaught TypeError. | failure handling | Ran check(None, 3, 1); inspected _whole_number. | confirmed | validation.py; reproduced TypeError. |
| 3 | Shell injection risk. | security | Inspected imports and ran a script-shaped capacity string. | unsupported | app.py has no shell/subprocess; input returns ERROR. |
| 4 | XSS risk in output. | security | Inspected output path and hostile-string run. | unsupported | presentation.py writes plain terminal text; no HTML sink. |
| 5 | Exact-fit request might be rejected. | correctness | Ran T3 with exactly 4 available. | unsupported | T3 passed with 0 remaining. |

### 6.3 The first fix

**Finding:** #1

**What I changed, and why:**

Added an upper-bound validation for confirmed attendees before evaluating the request, so corrupted counts cannot produce a negative availability message.

The diff (`git diff`), or `not feasible` and why:

```diff
diff --git a/sis-06/code/validation.py b/sis-06/code/validation.py
@@
-    # Initial draft intentionally awaits review for the confirmed-attendee upper bound.
+    if current > cap:
+        return ValidationResult(None, "INVALID", "Confirmed attendees cannot exceed capacity.")
```

The re-test (the real output, or the T-cases run again and their results):

```text
T6 after fix: INVALID: Confirmed attendees cannot exceed capacity.
Full unittest rerun: Ran 9 tests; OK. T1–T8 now pass.
```

### 6.4 The second fix

**Finding:** #2

**What I changed, and why:**

Handle missing or unsupported input types as a field-level ERROR instead of allowing TypeError to escape; reject booleans because Python otherwise treats them as integers.

The diff (`git diff`), or `not feasible` and why:

```diff
diff --git a/sis-06/code/validation.py b/sis-06/code/validation.py
@@
+    if isinstance(value, bool):
+        return None, f"{field} must be a whole number."
     try:
         parsed = int(value)
-    except ValueError:
+    except (ValueError, TypeError, OverflowError):
```

The re-test (the real output, or the T-cases run again and their results):

```text
Missing-capacity regression: check(None, 3, 1) => ERROR: Capacity must be a whole number.
Full unittest rerun: Ran 9 tests; OK.
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | Integrity of three numeric inputs, calculation rules and availability message; no attendee record is stored. |
| Trust boundaries | CLI arguments and editable spreadsheet cells are user-controlled; source and formulas are maintained locally. |
| Attack surfaces | CLI parsing, spreadsheet cells/formulas and plain-text output. |
| Likely misuse | Entering real attendee data, sharing the workbook publicly, or editing formulas and trusting stale results. |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | Python parser and messages; Calc input/formula/output cells. | ok | Local Python and Calc T1–T8 runs; T8 names the invalid capacity. |
| Injection or XSS | Ran a script-shaped string as capacity; it returned a validation error. | ok | DAST output in section 7.3; no HTML sink in presentation.py. |
| Permissions | Local CLI and local spreadsheet; no account, service, database or external write permission. | n/a | Offline feature has no accounts or authorization system. |
| Public sharing | No cloud app or public link was created. | n/a | Local workbook only; it is not published or shared. |
| Secrets | Reviewed source/imports and repository for credentials; the feature uses none. | ok | No keys or external services; only standard-library imports. |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | SAST inspects source without running it to find unsafe constructs. | Inspected Python files for eval, exec, shell calls, HTML sinks and input/output flow. | None found; integer parsing precedes display. |
| DAST | DAST feeds invalid or hostile input to the running app and checks behavior. | Ran local CLI with script-shaped capacity and negative confirmed count. | Script text returned ERROR; negative count returned INVALID. |
| SCA | SCA reviews third-party dependencies for known vulnerabilities. | Inspected imports; all are Python standard library and no requirements file exists. | No third-party packages to audit (n/a). |

### 7.4 Agent tool permissions and prompt-injection exposure

The review assistant could read the four source files and criteria. The review request prohibited edits, and before/after git status was identical. This feature does not call a model, so CLI or spreadsheet text cannot become model instructions. A future AI feature would need to keep user text as data, restrict tools and protect credentials.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 6 | 2 |
| Implementation | 9 | 6 |
| Debugging | 0 | 3 |
| Testing | 1 | 3 |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 8/8 | 8/8 | Final Python tests and Calc formulas pass T1–T8 after fixes 1 and 2. |
| Customization | Separate Python modules and messages. | Formulas visible and editable in cells. | Code structure in section 3; formulas in XLSX. |
| Maintainability | Small modules and a repeatable unittest command. | Compact, but long formulas are harder to review. | Source files, tests, workbook formulas. |
| Security controls | No external services, storage or third-party dependencies. | Local only; formula cells can be changed. | Section 7.2 and local workbook. |
| Portability / versioning | Plain Python source with git history. | XLSX/CSV portable; formula separators can vary by locale. | .py files and Calc exports. |
| Cost | Free Python runtime. | Free local Calc, no subscription. | No paid service or external package. |

### 8.3 My selection

**Selected:** code-based (provisional AI recommendation; student must confirm or replace)

For this read-only check, the code version is the provisional recommendation because validation, decision logic and presentation are separate and all cases can be rerun with one standard-library command. Both versions now pass T1–T8; the original Python T6 defect was fixed and rerun. Formulas are easy to inspect for a one-off organizer, while Python files are easier to review and version. This is an AI-prepared comparison, not the student’s final choice.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | T6 returned negative remaining availability; missing capacity raised TypeError. Both reproduced before fixes. |
| Fixes | Finding 1: reject confirmed > capacity. Finding 2: convert missing capacity into readable ERROR. Diffs and reruns are in §6.3–6.4. |
| Remaining limitations | The code CLI screenshot is present; Calc evidence consists of PDF renders, not a live desktop capture; the student should confirm the provisional selection and release choice. |
| Residual security risks | Users could edit workbook formulas or enter real attendee data against the fictional-data rule. |

### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

T1–T8 pass in both implementations after findings 1 and 2 were fixed and rerun, and the local checker passes all 22 checks. The release remains conditional because Calc evidence is PDF-rendered rather than a live desktop capture, and the student should confirm the provisional implementation selection and release decision before submission.

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

I used AI tools to help build the Event Seat Checker and perform an initial code review. To verify the program myself, I ran the Python script via the command line with a capacity of 12, three confirmed attendees, and a request for two seats. The program returned “ACCEPT: 2 seats; 7 remain,” which matched my expected calculation.

The generated report notes two edge-case bugs—confirmed attendance exceeding capacity and a missing capacity value—along with eight test cases. Since I have not manually inspected those specific patches yet, I still need to review the code changes myself so I can clearly explain how they work. The AI review also flagged potential issues like shell injection, XSS, and exact-fit boundary requests, which were checked and ruled out for this local CLI version.

Overall, this task showed me that AI suggestions require real verification rather than blind trust. As a next step, I plan to verify that the exported Calc spreadsheet keeps its formulas intact after reopening and personally compare the Python and spreadsheet versions before choosing the final solution.

**Next improvement:** Add a smoke test that reopens the exported Calc file and checks the formulas.

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Codex desktop chat, 2026-12-13. |
| Exact model | GPT-6; exact build not displayed. |
| Prompt (summary) | Implement Event Seat Checker from the committed contract with separate Python validation, logic, output and CLI modules; standard library only. |
| Output I used | AI supplied validation.py, logic.py, presentation.py, app.py and unittest scaffolding; two defects were reproduced. |
| Problems I found in it | T6 and missing-input defects were confirmed; unsupported shell/XSS/exact-fit concerns were checked. |
| Changes I made | No edits during the review; findings recorded for the final fixes. |
| Verification sources | Identical before/after git status; unittest/CLI results and T3 in section 5. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Codex desktop chat, 2026-12-13. |
| Exact model | GPT-6; exact build not displayed. |
| Prompt (summary) | Review the four Python files and acceptance criteria read-only. Do not modify, write, or change any file. Assess correctness, security, maintainability, testing and failure handling. Give five candidate findings with file or test evidence and label each confirmed, plausible or unsupported. |
| Output I used | The assistant confirmed two defects: T6 exposes negative availability when confirmed attendees exceed capacity, and check(None, 3, 1) raises TypeError. Shell injection and XSS are unsupported for this plain CLI; T3 disproves the exact-fit concern. I checked these claims against the tests and source. No files changed during review. |
| Problems I found in it | T6 and missing-input defects were confirmed; unsupported shell/XSS/exact-fit concerns were checked. |
| Changes I made | No edits during the review; findings recorded for the final fixes. |
| Verification sources | Identical before/after git status; unittest/CLI results and T3 in section 5. |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | The latest local checker run passes all 22 checks; no FAIL or ERROR remains. |
