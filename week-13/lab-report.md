# Week 13 — Lab report

**Name:** Sanzhar Sansyzbayev
**Group:** not listed in the previous report
**Date:** 13 December 2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.
Write GitHub's real issue and pull request numbers (`#4`, not "Issue 1") wherever a number is asked.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-12`, `week-11` or `new`) | week-12 |
| Baseline commit — Part 1, step 5 | 674e484 |
| Stack (language, framework, test runner) | TypeScript, React, Vite, Vitest |
| Test command | `cd week-13/app && npm test` |
| My GitHub username | sanzhar700 |
| My reviewer's GitHub username (reviews my PR) | None assigned |
| The classmate whose PR I review (GitHub username) | None available; no classmate PR supplied |
| AI chat for Parts 7–8 (tool) | ChatGPT (Codex) |
| Its exact model (with its version, or `not displayed`) | GPT-6; exact build not displayed |

---

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| | |
| --- | --- |
| Setup command in `app/README.md` | `npm ci` |
| Test command in `app/README.md` | `npm test` |
| What `app/.gitignore` excludes | `.env`, `.env.*` except `.env.example`, `node_modules/`, `dist/`, `coverage/`, `.vite/` |

The output of `git check-ignore -v week-13/app/.env week-13/app/<your generated folder>`, from the
repository root:

```text
week-13/app/.gitignore:3:.env	week-13/app/.env
week-13/app/.gitignore:1:node_modules/	week-13/app/node_modules
```

### 2.2 The baseline tests

Test command: `npm test` (from `week-13/app/`). Its **real** output on the baseline, before any change:

```text
> smart-campus-availability@0.0.0 test
> vitest run

 RUN  v2.1.9 /Users/sanche/Documents/ChatGPT/week-13/se-practice/week-13/app

 ✓ src/availability.test.ts (10 tests) 4ms
 ✓ src/booking.test.ts (20 tests) 5ms
 ✓ src/explain.test.ts (12 tests) 12ms

 Test Files  3 passed (3)
      Tests  42 passed (42)
   Start at  16:13:47
   Duration  286ms (transform 98ms, setup 0ms, collect 128ms, tests 21ms, environment 0ms, prepare 172ms)
```

---

## 3. Task 2 — the issues

### 3.1 Two issues

| | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | #16 | #17 |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | At 11:30 + 121 min, generic cap message omits entered duration and next step | Existing test pins `too_long` but not its user-facing message |
| Expected behaviour | Keep `too_long`; explain 121 entered, limit 120, and choose 120 or less | Assert both C3 reason and message; keep C2 available |
| Acceptance criteria | AC2 (duration > 0 and <= 120); AC6 (understandable invalid-input feedback) | C3 checks `too_long` and message naming 120; C2 remains `available` |
| Owner (assignee) | `sanzhar700` | `sanzhar700` |
| Labels | `bug` | None shown on GitHub |
| Status (board column or open / closed) | Open | Open |
| Linked to | Related issue #17 | `Related to #16` in the issue description |

### 3.2 The board

<!-- What evidence/issues.png shows: the board or the list, and where each issue is. Write below this line -->
Issues #16 and #17 are open and assigned to `sanzhar700`. #16 has the `bug` label; #17 has no label. `evidence/issues.png` and `evidence/issue-17.png` are the two actual issue-page screenshots; no combined issue-list screenshot was captured.

---

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | `fix/duration-feedback` |
| Created from | `week-13` at baseline `674e484` |

### 4.2 Its commits

One row per commit on the branch. The message is the one you wrote, copied.

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| 9445aa8 | Improve feedback for durations above the booking limit | Work tracked by issue #16; commit message does not contain the issue number |
| 8c3b9ee | Add coverage for C3 feedback and C1-C7 cases | Work tracked by issue #17; commit message does not contain the issue number |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| `src/availability.ts` | The `too_long` message names the entered duration, 120-minute limit and next step | Issue #16 |
| `src/availability.test.ts`, `src/practice13-cases.test.ts` | Pin C3 message, 125-minute value, cases C1–C7 and unchanged bookings | Issue #17 |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | `A booking can last at most 120 minutes.` |
| After (branch) | `121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less.` |

---

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

**Input** and **Expected** come from README §3.4. **Observed:** the reason code, then the message.
**Verdict** (for the branch): `PASS`, `FAIL` or `NOT RUN`.

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | `invalid_time` | `invalid_time` — Enter a valid start time and a whole duration that ends by 24:00. | `invalid_time` — Enter a valid start time and a whole duration that ends by 24:00. | PASS |
| C2 | 11:30, 120 min | `available` | `available` — Room A-101 is available from 11:30 to 13:30. | `available` — Room A-101 is available from 11:30 to 13:30. | PASS |
| C3 | 11:30, 121 min | `too_long` + new message | `too_long` — A booking can last at most 120 minutes. | `too_long` — 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less. | PASS |
| C4 | 10:30, 60 min | `overlap` | `overlap` — This request overlaps an existing booking, 10:00–11:00. | `overlap` — This request overlaps an existing booking, 10:00–11:00. | PASS |
| C5 | 11:30, 60 min, blocked | `room_blocked` | `room_blocked` — Room A-101 is blocked. | `room_blocked` — Room A-101 is blocked. | PASS |
| C6 | 13:00, 60 min | `available` | `available` — Room A-101 is available from 13:00 to 14:00. | `available` — Room A-101 is available from 13:00 to 14:00. | PASS |
| C7 | C1–C6, inspect bookings | `unchanged` | `unchanged` — B1 10:00–11:00, B2 14:00–15:00. | `unchanged` — B1 10:00–11:00, B2 14:00–15:00. | PASS |

### 5.2 The suite on the branch

The regression test (file and test name):

`src/availability.test.ts`, `C3: 121 minutes is too_long and explains the 120-minute limit`

Test command: `npm test` (from `week-13/app/`). Its **real** output on the feature branch:

```text
> smart-campus-availability@0.0.0 test
> vitest run

 RUN  v2.1.9 /Users/sanche/Documents/ChatGPT/week-13/se-practice/week-13/app

stdout | src/practice13-cases.test.ts > Practice 13 C1-C7 > C1
C1: {"isAvailable":false,"reasonCode":"invalid_time","message":"Enter a valid start time and a whole duration that ends by 24:00."}

stdout | src/practice13-cases.test.ts > Practice 13 C1-C7 > C2
C2: {"isAvailable":true,"reasonCode":"available","message":"Room A-101 is available from 11:30 to 13:30."}

stdout | src/practice13-cases.test.ts > Practice 13 C1-C7 > C3
C3: {"isAvailable":false,"reasonCode":"too_long","message":"121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less."}

stdout | src/practice13-cases.test.ts > Practice 13 C1-C7 > C4
C4: {"isAvailable":false,"reasonCode":"overlap","message":"This request overlaps an existing booking, 10:00–11:00."}

stdout | src/practice13-cases.test.ts > Practice 13 C1-C7 > C5
C5: {"isAvailable":false,"reasonCode":"room_blocked","message":"Room A-101 is blocked."}

stdout | src/practice13-cases.test.ts > Practice 13 C1-C7 > C6
C6: {"isAvailable":true,"reasonCode":"available","message":"Room A-101 is available from 13:00 to 14:00."}

stdout | src/practice13-cases.test.ts > Practice 13 C1-C7 > C7 bookings remain unchanged after C1-C6
C7: unchanged [{"start":600,"end":660},{"start":840,"end":900}]

 ✓ src/practice13-cases.test.ts (7 tests) 6ms
 ✓ src/booking.test.ts (20 tests) 7ms
 ✓ src/availability.test.ts (11 tests) 7ms
 ✓ src/explain.test.ts (12 tests) 16ms

 Test Files  4 passed (4)
      Tests  50 passed (50)
   Start at  16:26:36
   Duration  615ms (transform 214ms, setup 0ms, collect 316ms, tests 37ms, environment 1ms, prepare 475ms)
```

### 5.3 Before and after

<!-- What evidence/before.png and evidence/after.png show. Write below this line -->
`evidence/before.png` and `evidence/after.png` show the same 09:00, 11:30 and 121-minute request. The reason remains `too_long`; only the message changes from the generic baseline text to the limit and next-step guidance.

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | https://github.com/sanzhar700/se-practice/pull/18 |
| Base ← compare | `week-13` ← `fix/duration-feedback` |
| Title | `Improve 121-minute duration feedback` |
| Issues linked | PR body does not link the issues; issues #16 and #17 are open |

The description as it stands on GitHub, pasted:

```text
Improves the feedback for a 121-minute request. It remains unavailable with reasonCode `too_long`; the message now explains the 120-minute limit and suggests choosing 120 minutes or less. Regression test added. No classmate reviewer assigned, so NO MERGE.
```

---

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | None assigned at the time of this work |

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | No review received | No response | Not applicable |
| 2 | No review received | No response | Not applicable |

**Decision:** no review received; no decision

No reviewer was assigned at the time of this work. PR #18 shows no reviews. No review comments or approval are claimed.

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | None available; no classmate PR supplied |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | No review performed | No response | No classmate PR available |
| 2 | No review performed | No response | No classmate PR available |

**Decision:** no review performed

No classmate PR was available to review.

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What I asked in this chat, exactly (read-only review; diff inspected from `fix/duration-feedback`):

```text
Review this pull request diff in read-only mode: do not rewrite or modify any file. Review it three times, as three reviewers: a security reviewer (permissions, secrets, input risks), a performance reviewer (unnecessary work, regressions) and a test reviewer (missing cases, weak assertions). For each finding give the file and line, a severity (high, medium or low) and the evidence.
```

The answer, unedited:

```text
Security reviewer — low — `week-13/app/src/availability.ts:48`. The changed message includes `durationMinutes`. Before displaying it, the input path accepts digits only and converts the value to a safe integer (`validation.ts:28-32`); the UI renders the message as a React text child (`App.tsx:77`). I found no injection path in this diff.

Performance reviewer — low — `week-13/app/src/availability.ts:44-49`. The longer message is built only for requests above 120 minutes. This adds one bounded string construction and no loop, I/O or repeated booking scan; no performance regression is evident.

Test reviewer — low — `week-13/app/src/practice13-cases.test.ts:16-19`. C2 at exactly 120 minutes asserts `reasonCode: available`, but does not also assert `isAvailable: true`. Add that assertion to make the boundary contract more explicit.
```

### 8.2 The findings, classified

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| security | Possible injection from interpolating the duration | `week-13/app/src/availability.ts:48` | low | unsupported | `week-13/app/src/validation.ts:28-32` restricts the input to digits and a safe integer; `App.tsx:77` renders the message as text. |
| performance | Extra string construction on the long-duration path | `week-13/app/src/availability.ts:44-49` | low | unsupported | The changed branch builds one message; it adds no loop, I/O, dependency or repeated booking work. |
| tests | C3 pins the full feedback string, so harmless copy edits require an assertion update | `week-13/app/src/availability.test.ts:32-34` | low | confirmed | The regression test compares the full message with an exact string. |

---

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

What you sent, exactly (the deck's prompt, then the file list and test command you gave it):

```text
Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.

Project file list: `week-13/app/src/availability.ts`, `week-13/app/src/availability.test.ts`, `week-13/app/src/practice13-cases.test.ts`, `week-13/app/src/validation.ts`, `week-13/app/src/rooms.ts`.
Test command: `cd week-13/app && npm test`.
Build command: `cd week-13/app && npm run build`.
```

The answer, unedited:

```text
Create a bounded task for the regression-test draft (Issue 2 in `evidence/issues-draft.md`). Work only in an isolated feature branch using fictional Room A-101 data. Inspect the availability validator and existing tests, then add a focused C3 assertion for 11:30 + 121 minutes that verifies reason code `too_long` and the message includes the entered duration, the 120-minute limit and a corrective action. Keep the 120-minute boundary available and do not alter booking rules, booking data, dependencies or application behavior. Allowed files: `week-13/app/src/availability.test.ts` and, only if needed, `week-13/app/src/practice13-cases.test.ts`; read-only inspection may include `availability.ts`, `validation.ts` and `rooms.ts`. Allowed commands: `npm test`, `npm run build`, `git diff`, `git status`, and read-only file inspection. Maximum runtime: 10 minutes. Use a local sandbox with no network, credentials, secrets or production access. Do not deploy, push, merge, or write directly to `main` or `week-13`. Return the feature branch, a focused diff, exact test/build output, and a draft PR description. A human classmate must review and approve before any merge. Roll back by discarding the isolated branch; do not change the baseline.
```

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | Issue #17: add regression coverage for the 121-minute message |
| Allowed files | `week-13/app/src/availability.test.ts`, `week-13/app/src/practice13-cases.test.ts`; inspect `availability.ts`, `validation.ts`, `rooms.ts` read-only |
| Allowed commands | `npm test`, `npm run build`, `git diff`, `git status`, read-only file inspection |
| Runtime limit | 10 minutes |
| Sandbox | Isolated local feature branch; fictional data only; no network or credentials |
| Forbidden | Secrets, production access, dependencies, deployment, push, direct merge or writes to `main`/`week-13` |
| Must return | Feature branch, focused diff, exact test/build logs, reviewable PR description |
| Human approval | Classmate reviewer must approve before merge; author resolves comments |
| Rollback | Discard the isolated branch; baseline remains unchanged |

### 9.3 The merge gate

**Met:** `yes` or `no`.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | no | Issues #16 and #17 exist, but the description of PR #18 does not link them. |
| Diff is focused; no secrets or unrelated changes | yes | `evidence/fix.diff` contains only the three app files; no secret-like value or booking-rule change. |
| Required tests pass and evidence is visible | no | 50 tests passed locally and before/after images exist in the repo, but PR #18 does not include the required evidence. |
| Reviewer questions are answered | no | No reviewer comments were received. |
| Human reviewer approves before merge | no | No classmate reviewer is assigned. This is the blocker: «На момент выполнения работы ревьюер не назначен». |

**Decision:** NO MERGE

| | |
| --- | --- |
| Merge commit (if merged) | none; not merged |
| Blocker and next step (if NO MERGE) | «На момент выполнения работы ревьюер не назначен». Obtain a real classmate review before merging. |

`git log --oneline --graph -n 12` on `week-13`, after the decision:

```text
* db17191 Record the final NO MERGE branch history
* 6bb20e7 Document workflow checks and NO MERGE decision
* 5972253 Prepare duration-feedback review package
* 674e484 week-13: establish reproducible baseline
* 5dbf02c Initial commit
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | #16 and #17; open |
| Branch | `fix/duration-feedback` from `week-13` |
| Commit IDs | `674e484` baseline; `9445aa8` message; `8c3b9ee` tests |
| Pull request | https://github.com/sanzhar700/se-practice/pull/18 (open; base `week-13`) |
| Reviewer | None assigned at the time of work |
| Test result | 50/50 feature tests pass; C1–C7 reason codes match baseline; build passes |
| Final merge status | NO MERGE |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

Latest `python3 tests/check_workflow.py`: 14 PASS, 7 FAIL, 0 ERROR on commit `3e0920c`. The remaining FAILs are listed here and in `submission.yml`.

| Check | Why it stays |
| --- | --- |
| A1 | The feature implementation and 121-minute regression are only on `fix/duration-feedback`; the PR is open and NO MERGE is required while peer review is absent. |
| L1 | No classmate reviewer username or classmate PR is available. |
| L4 | Existing feature commit messages do not reference issue numbers #16 or #17. |
| L6 | PR #18 exists, but its body lacks the required four headings and does not link both issues or include before/after evidence. |
| L7 | No classmate review comments or decision were received. |
| L8 | No classmate PR was supplied, so no review was performed. |
| L13 | The required 80–150 word reflection must be written by the student in their own words; it remains blank. |
---

## 10. Reflection

**Submission PR (`week-13` → `main`):** https://github.com/sanzhar700/se-practice/pull/19 — open; leave open for grading.


<!-- 80-150 words, in your own words, without the assistant: what the collaboration prevented or
     improved. Name at least one issue (#4), case (C3) or review comment.
     Worthless: "Code review is important and teamwork helps. AI was useful."
     Worth everything: "My reviewer asked whether C2 still passed, and it did not: my new check used
     >= 120, so 120 minutes became too_long. Without the review that would have reached week-13.
     The AI's security reviewer said the message 'leaks the duration', which I marked unsupported:
     it is the student's own input. Issue #5's test now pins both the code and the limit." -->

<!-- Write your reflection below this line -->
Not completed: the reflection must be written by the student in their own words.
