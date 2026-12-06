# Week 12 — Lab report

**Sanzhar Sansyzbayev:**
**Monday 16:00 - 19:00:**
**6 December 2026:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | e16f6ce |
| Code-based stack (language, framework, test runner) | React + TypeScript, Vite, Vitest|
| Low-code builder | Google Sheets, one spreadsheet as the checker UI |
| Assistant (tool) | Codex |
| Its exact model (with its version, or `not displayed`) | not displayed |
| Where the code build ran (Bolt.new / my computer / Codespace) | my computer (MacBook Air, Vite on localhost:5173) |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | 5dbf02c |
| The availability function (file and name) | week-12/app/src/booking.ts — canBook |
| The booking data the page holds now |Fictional Room 1; B1 10:00–11:00; страница принимает Start и End |
| The behaviour I expect, in one sentence | The page reports availability without changing existing bookings. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
(sanche@MacBook-Air-Sanzhar app %  
 *  History restored 

/dev/fd/13:25: command not found: compdef
c%                                                                        
sanche@MacBook-Air-Sanzhar app % clear
sanche@MacBook-Air-Sanzhar app % npm test

> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v2.1.9 /Users/sanche/se-practice/week-12/app

 ✓ src/booking.test.ts (20)
 ✓ src/explain.test.ts (12)

 Test Files  2 passed (2)
      Tests  32 passed (32)
   Start at  15:42:20
   Duration  685ms (transform 164ms, setup 0ms, collect 203ms, tests 29ms, environment 1ms, prepare 269ms)

sanche@MacBook-Air-Sanzhar app % )
```

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->
- now 09:00, Start 11:00, End 12:00, бронирование 10:00–11:00.
---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

As a student, I want to check whether a room is available for a chosen start time and duration, so that I can plan my study session.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | The start-time input must be later than now. If start <= now, return past_time and show “Choose a start time later than now.” | Use a start-time control and a now-time control. If start <= now, return past_time and show “Choose a start time later than now.” |
| SC2 | Duration must be greater than zero and at most 120 minutes. | Use a whole-number durationMinutes input. If it is not a whole number or <= 0, return invalid_time. If durationMinutes > 120, return too_long. | Use a whole-number duration control. If it is not a whole number or <= 0, return invalid_time. If durationMinutes > 120, return too_long. |
| SC3 | Overlapping bookings are unavailable. | Compare the requested interval with B1 and B2 using start < booking.end and end > booking.start. If either overlaps, return overlap. Touching an endpoint is allowed. | Apply the same overlap rule to fixed bookings B1 and B2: start < booking.end and end > booking.start. Return overlap only when this is true; touching an endpoint is allowed. |
| SC4 | Blocked room is unavailable. | Use a roomBlocked yes/no control. If it is yes, return room_blocked and show “Room A-101 is blocked.” | Use a yes/no room-status control. If it is yes, return room_blocked and show “Room A-101 is blocked.” |
| SC5 | Display a clear decision without changing existing bookings. | Display isAvailable, reasonCode, and a clear message. Keep fixed B1 and B2 booking data unchanged after every check. | Display isAvailable, reasonCode, and a clear message. Keep fixed B1 and B2 unchanged after every check; verify this with T8. |
| SC6 | Invalid input receives understandable feedback. | Validate inputs and show understandable feedback for invalid_time, past_time, and too_long. | Validate inputs and show understandable feedback for invalid_time, past_time, and too_long. |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | Time, HH:MM | Time input | Time control |
| `durationMinutes` | Whole number of minutes | Numeric input; whole minutes | Numeric duration control; whole minutes |
| `roomBlocked` | yes / no | Checkbox or yes/no selector | Yes/no control |
| `now` | Time, HH:MM | Time input, default 09:00 | Time control, default 09:00 |
| `bookings` | Fixed list: B1 10:00–11:00, B2 14:00–15:00; never changed | Read-only fixed data in availability logic | Fixed read-only records or data collection |
| `isAvailable` | Boolean, true / false | Result display: Available / Unavailable | Boolean result display: Available / Unavailable |
| `reasonCode` | One of the six contract codes | Display the exact reasonCode | Display the exact reasonCode |
| `message` | Clear text | Result message | Result message |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | `src/validation.ts — validateAndCheckAvailability` | Parses HH:MM and whole-minute inputs; rejects invalid times, invalid durations, and requests ending after 24:00. |
| Availability calculation | `src/availability.ts — checkAvailability` | Applies the contract rules in order and returns isAvailable, reasonCode, and message without changing bookings. |
| UI display | `src/App.tsx — App` | Shows the controls, result fields, messages, and fixed B1/B2 bookings. |

### 4.2 How to run it

```text
cd week-12/app
npm ci
npm run dev
npm test
npm run build
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in my Codex workspace (React + TypeScript, Vite). Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
Implemented separate validation and availability logic for the fixed Smart Campus contract. Added Room A-101 with B1 and B2, changed the UI to accept start time and duration, and display isAvailable, reasonCode, and a clear message. Added a responsive layout and ten contract tests covering T1–T8 plus fractional duration and an end after 24:00. Verification: npm test passed all 42 tests; npm run build completed successfully.
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `src/validation.ts` | Added strict time/duration parsing and invalid_time feedback. | accept | Verified invalid-time handling in T4 and edge-case tests. |
| `src/availability.ts` | Added ordered deterministic rules and contract outputs. | accept | Verified T1–T8 behavior in tests and the browser. |
| `src/rooms.ts` | Replaced starter data with fictional Room A-101 and fixed B1/B2. | accept | Matches the fixed contract data. |
| `src/App.tsx` | Replaced end-time input with duration and displayed all contract outputs. | accept | Manually checked T1–T7; bookings remained unchanged. |
| `src/index.css` | Added responsive layout and visible focus styles. | accept | Narrow layout switches to one column below 620px. |
| `src/availability.test.ts` | Added ten tests for T1–T8 and invalid edge cases. | accept | All ten new tests passed in Vitest. |
| `.gitignore` | Excluded node_modules and generated dist output. | accept | Keeps dependencies and generated build files out of the submission. |

### 4.5 Desktop and narrow screens

evidence/code-desktop.png shows the working T1 result at desktop width. evidence/code-narrow.png shows the same result in a single-column layout at phone width. Both show isAvailable=true and reasonCode=available; the narrow layout remains readable.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Google Sheets (one private spreadsheet; no form or deployed web app) |
| Plan (must be a free one: say so) | Free Google account; no paid subscription used. |
| Built-in AI used (no, or yes and for what) | No. Google Sheets Gemini was not used. |
| Export (what is in lowcode/) | No local XLSX export. I tried the Sheets XLSX download; no file appeared in Downloads, and a direct export URL was blocked by this browser. lowcode/README.md records the reason and private live link. |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | Cell B5, time value; tested by typing HH:MM. |
| Duration control | Cell B6, numeric minutes; formula rejects non-whole, zero/negative, and end-after-24:00. |
| Room-status control | Cell B7, yes/no text input (not a native dropdown). |
| Current-time control | Cell B4, time value; fixed to 09:00 for tests. |
| Bookings data (where B1 and B2 live) | Static rows 11–12: B1 10:00–11:00; B2 14:00–15:00. |
| Availability workflow (the rules, in order) | B16 checks invalid duration/end, start <= now, duration >120, blocked=yes, interval overlap with B11:C12, then available. |
| Expressions or scripts (paste each one) | B15 = B16="available". B16 = IF(IFERROR(OR(COUNT(B4)<>1,COUNT(B5)<>1,COUNT(B6)<>1,B6<>INT(B6),B6<=0,B5+B6/1440>1),TRUE),"invalid_time",IF(B5<=B4,"past_time",IF(B6>120,"too_long",IF(B7="yes","room_blocked",IF(SUMPRODUCT((B5<C11:C12)*(B5+B6/1440>B11:B12))>0,"overlap","available"))))). B17 = IF(B16="available","Room A-101 is available from "&TEXT(B5,"hh:mm")&" to "&IF(B5+B6/1440>=1,"24:00",TEXT(B5+B6/1440,"hh:mm"))&".",IF(B16="invalid_time","Enter a valid start time and a whole duration that ends by 24:00.",IF(B16="past_time","Choose a start time later than now.",IF(B16="too_long","A booking can last at most 120 minutes.",IF(B16="room_blocked","Room A-101 is blocked.",IF(B16="overlap","The request overlaps an existing booking.","")))))) |

### 5.3 What the builder cannot implement

| Requirement | What I did instead |
| --- | --- |
| Native time/number/form controls and enforced yes/no dropdown | Used ordinary sheet cells; formula validation handles invalid values. I typed only yes/no during cases. A typo in B7 other than yes is treated as not blocked, so the UI is less constrained than code. |
| Interactive booking persistence or a deployed student-facing service | Not part of the sheet; it is a checker model with static bookings, not a real booking system. |

### 5.4 Incomplete, mocked or simulated

The room, bookings and current time are fictional/static. The sheet calculates availability but cannot create or persist a booking and is not deployed as an app. All eight cases were manually entered into the formula-backed sheet; these are manual checks, not an automated suite. The sheet is private to my account (General access: Restricted). Screenshot: evidence/lowcode-checker.png.
---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available, available | Available; isAvailable=true; reasonCode=available; available 11:30–12:30 | PASS | Available; reasonCode=available | PASS |
| T2 | 10:30, 60 min | Unavailable, overlap | Unavailable; isAvailable=false; reasonCode=overlap; overlaps B1 10:00–11:00 | PASS | Unavailable; reasonCode=overlap | PASS |
| T3 | 11:30, 60 min, blocked=yes | Unavailable, room_blocked | Unavailable; reasonCode=room_blocked; Room A-101 is blocked | PASS | Unavailable; reasonCode=room_blocked | PASS |
| T4 | 11:30, 0 min | Validation error, invalid_time | Unavailable; reasonCode=invalid_time; invalid-duration message shown | PASS | Unavailable; reasonCode=invalid_time | PASS |
| T5 | 11:30, 121 min | Validation error, too_long | Unavailable; reasonCode=too_long; 120-minute limit message shown | PASS | Unavailable; reasonCode=too_long | PASS |
| T6 | 08:00, 30 min | Validation error, past_time | Unavailable; reasonCode=past_time; future-start message shown | PASS | Unavailable; reasonCode=past_time | PASS |
| T7 | 13:00, 60 min | Available, available | Available; reasonCode=available; 13:00–14:00 touches B2 and is allowed | PASS | Available; reasonCode=available; touching B2 at 14:00 is allowed | PASS |
| T8 | After T1–T7 | Bookings unchanged: B1 and B2 | B1 10:00–11:00 and B2 14:00–15:00 remained visible and unchanged | PASS | Static B1 10:00–11:00 and B2 14:00–15:00 remained after T1–T7 | PASS |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

All phase values below are rough retrospective estimates from the visible session timeline, not contemporaneous stopwatch measurements.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 10 | 5 |
| Implementation | 20 | 20 |
| Debugging | 5 | 12 |
| Testing | 5 | 10 |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (N/8, as in §6) | 8/8 | 8/8 (manual formula checks) |
| Unresolved defects (a number) | 0 | 1 |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | Git diff, code review, Vitest and build; 42/42 unit tests passed. | Inspect cell formula bar and recalculate same manual cases. |
| How it is exported | Source files are in app/ and committed to Git. | XLSX download did not produce a local file; see lowcode/README.md. Live sheet stays in Drive. |
| How it is version-controlled | Git branch week-12, with nine meaningful commits to date. | Google Drive sheet with private account access; not in repository history. |

### 7.4 Measured or impression

**Kind:** measured or impression.

| Statement | Kind |
| --- | --- |
| The code suite had 42 passing unit tests; low-code formulas were manually exercised for T1–T7 and static bookings checked for T8. | measured |
| Retrospective estimate: code setup/implementation/debugging/testing took about 10/20/5/5 minutes; low-code took about 5/20/12/10 minutes. These are estimates from session markers, not measured phase times. Grid editing was easier to mis-target than source editing. | impression |
---

## 8. Task 7 — the security review

**Result:** ok, issue or n/a (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Invalid/edge inputs and reason codes; React-rendered text. | ok | issue | Code T4/T5 and 42-test suite pass; sheet formulas handle tested cases but B7 has no dropdown and arbitrary text other than yes acts as no. |
| Permissions and public sharing | Checked spreadsheet Share dialog General access. | n/a | ok | Code runs only on localhost; no public deployment. Sheet shows Restricted; owner only. |
| Secrets | Reviewed fictional-only build and config; no credentials or real booking data used. | ok | ok | No secrets required; spreadsheet is restricted. |
| Connector access | Checked for external connectors/network-backed booking features. | n/a | n/a | Both are standalone demonstrations; no production API or connector configured. |
| Dependency and platform updates (SCA) | Read install audit result; did not apply automatic upgrades. | issue | n/a | npm ci reported 6 vulnerabilities (3 moderate, 1 high, 2 critical). Sheets has no project dependency manifest; platform patch status was not inspected. |
| Safe manual runtime checks (DAST) | Ran only own local app and own sheet using fictional T1–T7 inputs; checked T8 bookings. | ok | ok | Manual functional checks only; no external scanning or third-party systems tested. |

**Only my own builds and my own account were tested:** yes
---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 | 8/8 manual | §6; low-code T8 checks static data. |
| Build and repair time | 25 min (rough estimate) | 32 min (rough estimate) | §7.1 implementation + debugging; reconstructed from session markers. |
| Customization | Separate TS validation, rules, UI and tests. | Formula-driven sheet; B7 ordinary cell with weaker typo handling. | app/src/validation.ts, availability.ts, tests; sheet formulas and B7 limitation. |
| Security controls | Input validation and local-only demo; audit findings. | Restricted sharing; no secrets/connectors; weakly constrained B7. | §8; npm audit and Share dialog. |
| Versioning / portability | Source tracked in Git with nine meaningful commits; builds locally. | Live Sheet in Drive; XLSX export unavailable in repo, not Git-tracked. | Git history; lowcode/README.md. |
| Ongoing cost | No paid service for local demo. | Free Google account; no subscription. | No paid plan/deployment used. |

### 9.2 The comparison prompt and the answer

Prompt (the deck's wording exactly), with contract, T1–T8 evidence, effort record and security checklist supplied in this chat:

```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.
```

Answer (Codex, this chat):

```text
Both builds produced expected outcomes in T1–T8: the code version passed 8/8 contract cases, and Google Sheets passed 8/8 manual checks. Code also passed 42 automated unit tests. The spreadsheet rules are inspectable, but its yes/no input is an ordinary cell; a typo other than “yes” behaves as “no”. Code is easier to review and version in Git and separates validation, availability rules, and presentation. The sheet is available through a free Google account and sharing was Restricted, but it was not exported into the repository, so portability and repository review are weaker. The code install reported six dependency vulnerabilities (3 moderate, 1 high, 2 critical), which need triage before production use. Neither build is a real booking service; both use fictional static data. Build times were not recorded, so evidence does not support claiming either approach was faster. Verify audit findings with a current dependency audit, and recheck the sheet's Share dialog before sharing it.
```

### 9.3 Its claims, checked

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| Both builds passed the eight expected cases. | Replayed T1–T7 in local app/sheet; observed codes and checked B1/B2 unchanged for T8. | confirmed |
| Code passed 42 automated unit tests. | Real Vitest output: 42 passed across three files; npm run build succeeded. | confirmed |
| The sheet is Restricted and B7 is weakly constrained. | Share dialog showed Restricted and owner only; B7 has no dropdown validation. | confirmed |
| Estimated code build-and-repair time is about 25 minutes versus 32 for the sheet. | Compared the estimate with visible session timestamps; exact phase times were not recorded, so this is only a rough reconstruction. | plausible |

### 9.4 My recommendation

**Recommended:** code-based

The code version is my recommendation for a feature needing review and future changes: it passed 8/8 contract cases and 42 automated tests, separates validation, rules and UI, and has nine meaningful Git commits. The sheet also passed 8/8 manual checks and remained Restricted, but B7 is a plain cell, tests are harder to reproduce, and an XLSX export is not in the repository. The rough estimates put build and repair at 25 minutes for code and 32 for the sheet; because they are retrospective, this is weak evidence. The code's six npm audit findings need review before production use.

### 9.5 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| L12 | The required 80–150-word reflection must be written by the student without the assistant. |
---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

**I built** both the code version and a Google Sheets version of the availability checker.
At first, some spreadsheet values went into the wrong cells, and the result showed `invalid_time`; I reset the inputs and checked the result again. The first screenshot copy command was blocked by macOS, so I saved the screenshot directly into the evidence folder. I reviewed the results for T2, which overlaps booking B1, and T7, which ends exactly when B2 begins. The bookings stayed unchanged. The code build passed 42 automated tests, while the spreadsheet cases were checked manually. The time figures are estimates, not exact measurements.
