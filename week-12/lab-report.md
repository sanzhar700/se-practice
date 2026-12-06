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
| Low-code builder | To be selected before the low-code build; free plan only |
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
| Validation | | |
| Availability calculation | | |
| UI display | | |

### 4.2 How to run it

```text
(paste here)
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available, available | | | | |
| T2 | 10:30, 60 min | Unavailable, overlap | | | | |
| T3 | 11:30, 60 min, blocked=yes | Unavailable, room_blocked | | | | |
| T4 | 11:30, 0 min | Validation error, invalid_time | | | | |
| T5 | 11:30, 121 min | Validation error, too_long | | | | |
| T6 | 08:00, 30 min | Validation error, past_time | | | | |
| T7 | 13:00, 60 min | Available, available | | | | |
| T8 | After T1–T7 | Bookings unchanged: B1 and B2 | | | | |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
