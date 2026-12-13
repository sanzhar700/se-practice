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
| My reviewer's GitHub username (reviews my PR) | |
| The classmate whose PR I review (GitHub username) | |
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
| GitHub number | Not assigned; draft only | Not assigned; draft only |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | At 11:30 + 121 min, generic cap message omits entered duration and next step | Existing test pins `too_long` but not its user-facing message |
| Expected behaviour | Keep `too_long`; explain 121 entered, limit 120, and choose 120 or less | Assert both C3 reason and message; keep C2 available |
| Acceptance criteria | AC2 (duration > 0 and <= 120); AC6 (understandable invalid-input feedback) | C3 checks `too_long` and message naming 120; C2 remains `available` |
| Owner (assignee) | Proposed `sanzhar700`; not assigned online | Proposed `sanzhar700`; not assigned online |
| Labels | Proposed `bug`; not set online | Proposed `test`; not set online |
| Status (board column or open / closed) | Not created on GitHub | Not created on GitHub |
| Linked to | Draft Issue 2 refers back to this draft; no GitHub link exists | `Related to #<actual Issue 1 number>` pending creation |

### 3.2 The board

<!-- What evidence/issues.png shows: the board or the list, and where each issue is. Write below this line -->
No GitHub issues or project board were created: this environment has no GitHub sign-in and `git push` cannot resolve github.com. The two issue texts are local drafts in `evidence/issues-draft.md`; `evidence/issues.png` is missing.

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
| 9445aa8 | Improve feedback for durations above the booking limit | Not linked; GitHub issue not created |
| 8c3b9ee | Add coverage for C3 feedback and C1-C7 cases | Not linked; GitHub issue not created |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| `src/availability.ts` | The `too_long` message names the entered duration, 120-minute limit and next step | Issue 1 draft; not created on GitHub |
| `src/availability.test.ts`, `src/practice13-cases.test.ts` | Pin C3 message, 125-minute value, cases C1–C7 and unchanged bookings | Issue 2 draft; not created on GitHub |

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
`evidence/before.png` shows the baseline result for 09:00, 11:30 and 121 minutes: `too_long` with the old message. `evidence/after.png` is still missing.

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | Not created; push is unavailable in this environment |
| Base ← compare | `week-13` ← `fix/duration-feedback` |
| Title | `Week 13 - Team Workflow` |
| Issues linked | None yet; drafts are in `evidence/issues-draft.md` |

The description as it stands on GitHub, pasted:

```text
Not posted on GitHub. The local draft is in `week-13/PR_DESCRIPTION.md`.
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

No reviewer was assigned at the time of this work. No review comments or approval are claimed.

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

What you sent, exactly (and what you attached: the diff):

```text
Review this pull request diff in read-only mode: do not rewrite or modify any file. Review it three times, as three reviewers: a security reviewer (permissions, secrets, input risks), a performance reviewer (unnecessary work, regressions) and a test reviewer (missing cases, weak assertions). For each finding give the file and line, a severity (high, medium or low) and the evidence.
```

Diff reviewed: `week-13/evidence/fix.diff` in this local chat workspace; no file was uploaded to another service.

The answer, unedited:

```text
Security reviewer — low — `week-13/app/src/availability.ts:48`. The new message interpolates `durationMinutes`. Confirm the form path validates this value before display and the UI renders the message as text; otherwise user input could become an output-injection risk.

Performance reviewer — low — `week-13/app/src/availability.ts:45-49`. The string is built only when `durationMinutes > 120`; this is a small bounded branch, and I see no expensive work or booking-loop regression.

Test reviewer — medium — `week-13/app/src/practice13-cases.test.ts:8,22-29`. Confirm C2 at exactly 120 remains available and C7 preserves both bookings after C1-C6; the added suite appears to cover these cases.
```

### 8.2 The findings, classified

**Reviewer:** `security`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`.
**Classification:** `confirmed`, `unverified` or `unsupported`, after your own check.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| security | Possible output injection through interpolated duration | `availability.ts:48` | low | unsupported | `validation.ts` accepts digit strings only, converts to a safe integer, and `App.tsx` renders `message` as a React text child; no HTML sink. |
| performance | Dynamic string construction on the long-duration path | `availability.ts:45-49` | low | unsupported | The branch runs only for requests over 120 minutes; it adds no loop, I/O or dependency. |
| tests | Potential gap in the 120-minute boundary and booking immutability checks | `practice13-cases.test.ts:8,22-29` | medium | unsupported | C2 and C7 are explicit tests; the full suite reports both passing and bookings stay B1/B2. |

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
| Goal (the issue) | Draft Issue 2: add C3 regression coverage for the 121-minute message; not created on GitHub |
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
| Issue is clear and linked to the PR | no | Issue drafts are clear locally, but no GitHub issues or PR exist to link them. |
| Diff is focused; no secrets or unrelated changes | yes | `evidence/fix.diff` contains only the three app files; no secret-like value or booking-rule change. |
| Required tests pass and evidence is visible | no | 50 tests pass locally; no PR exists to display logs, and required before/after screenshots are missing. |
| Reviewer questions are answered | no | No reviewer comments were received. |
| Human reviewer approves before merge | no | No classmate reviewer is assigned. |

**Decision:** NO MERGE

| | |
| --- | --- |
| Merge commit (if merged) | none; not merged |
| Blocker and next step (if NO MERGE) | «На момент выполнения работы ревьюер не назначен». Ask a classmate or instructor for a reviewer, then obtain a real review before any merge. GitHub publishing also needs network/sign-in access. |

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
| Issue IDs | None assigned; issue drafts only |
| Branch | `fix/duration-feedback` from `week-13` |
| Commit IDs | `674e484` baseline; `9445aa8` message; `8c3b9ee` tests |
| Pull request | Not created; `week-13/PR_DESCRIPTION.md` is a local draft |
| Reviewer | None assigned at the time of work |
| Test result | 50/50 feature tests pass; C1–C7 reason codes match baseline; build passes |
| Final merge status | NO MERGE |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

Latest `python3 tests/check_workflow.py`: 10 PASS, 11 FAIL, 0 ERROR. Every remaining FAIL is listed below.

| Check | Why it stays |
| --- | --- |
| A1 | The regression implementation and test are only on `fix/duration-feedback`; NO MERGE means they are not on `week-13`. |
| A4 | `npm ci` left an ignored, untracked `app/node_modules/` for the local app. It is not committed; remove it after taking the after screenshot before the final clean-app check. |
| E1 | GitHub issue list/board could not be created; only local drafts exist, so no real `issues.png`. |
| E2 | `before.png` was supplied and saved; a genuine `after.png` is still missing. |
| E3 | No GitHub PR/review conversation exists to capture; `pr-*.png` is missing. |
| L1 | No reviewer or classmate PR is available to supply the other two usernames. |
| L3 | GitHub issues could not be created; real issue numbers and a GitHub link are unavailable. |
| L6 | The push failed because this environment could not resolve github.com; no online PR URL or posted description exists. |
| L7 | No classmate reviewer was assigned; no review comments, answers or decision were received. |
| L8 | No classmate PR was supplied, so no review comments or decision were made. |
| L13 | The 80–150 word reflection must be written by the student in their own words; it is intentionally left blank. |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the collaboration prevented or
     improved. Name at least one issue (#4), case (C3) or review comment.
     Worthless: "Code review is important and teamwork helps. AI was useful."
     Worth everything: "My reviewer asked whether C2 still passed, and it did not: my new check used
     >= 120, so 120 minutes became too_long. Without the review that would have reached week-13.
     The AI's security reviewer said the message 'leaks the duration', which I marked unsupported:
     it is the student's own input. Issue #5's test now pins both the code and the limit." -->

<!-- Write your reflection below this line -->
Not completed: the reflection must be written by the student in their own words.
