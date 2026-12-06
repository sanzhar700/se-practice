# SIS #05 — Report

**Name:** (fill in yourself if required; the handout prohibits personal data in this folder)
**Group:** (fill in yourself if required)
**Date:** 2026-12-06

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Room booking availability checker — decides whether a requested room interval is eligible. |
| Language and stack | Python 3, standard library, unittest; no third-party dependencies. |
| Where it comes from (my own / Smart Campus / other: say what) | Other: my SIS 03 Smart Campus Python checker (`sis-03/code/booking.py` and `test_booking.py`), copied unchanged. It is not from the Week 10 or Week 11 worksheet. |
| Baseline commit — the project brought in unchanged (§3 of the README) | `23d6d36` (`sis-05: baseline project, unchanged`) |
| Assistant (tool) | ChatGPT in Codex desktop |
| Exact model (with its version, or `not displayed`) | not displayed |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | Local Mac terminal, repository checkout |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `project/booking.py` exposes `can_book`; `project/test_booking.py` can be run directly. |
| Modules | `project/booking.py` — time validation, blocked-room rejection, and overlap decision. |
| Dependencies (and where they are declared) | Python standard library only; no dependency manifest because there are no third-party dependencies. |
| Tests | `project/test_booking.py` — 16 `unittest` cases. |
| Build / run scripts | No build script; run tests with `python3 -m unittest discover -s sis-05/project -p 'test_*.py' -v` from repo root. |

### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing` or `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `python3 -m unittest discover -s sis-05/project -p 'test_*.py' -v` | test | yes | pass | 16 tests passed on the unchanged baseline. |
| `python3 -c 'import sys; sys.path.insert(0, "sis-05/project"); from booking import can_book; print(can_book(660,720,540,False,[(600,660)]))'` | run | yes | pass | Printed `True` for a request touching an existing booking endpoint. |
| `command -v ruff` | lint | no | missing | Command returned no path; Ruff is not installed. |

### 2.3 Baseline output

The **real** output of the baseline test run (or of running the program, if there were no tests):

```text
test_121_minutes_rejected (test_booking.BookingTests.test_121_minutes_rejected) ... ok
test_after_midnight_rejected (test_booking.BookingTests.test_after_midnight_rejected) ... ok
test_blocked_rejected (test_booking.BookingTests.test_blocked_rejected) ... ok
test_booking_inside_existing_is_rejected (test_booking.BookingTests.test_booking_inside_existing_is_rejected) ... ok
test_checks_multiple_bookings (test_booking.BookingTests.test_checks_multiple_bookings) ... ok
test_ends_at_midnight_allowed (test_booking.BookingTests.test_ends_at_midnight_allowed) ... ok
test_exactly_120_minutes_allowed (test_booking.BookingTests.test_exactly_120_minutes_allowed) ... ok
test_existing_inside_request_is_rejected (test_booking.BookingTests.test_existing_inside_request_is_rejected) ... ok
test_negative_start_rejected (test_booking.BookingTests.test_negative_start_rejected) ... ok
test_overlap_rejected (test_booking.BookingTests.test_overlap_rejected) ... ok
test_rejected_check_does_not_mutate_inputs (test_booking.BookingTests.test_rejected_check_does_not_mutate_inputs) ... ok
test_repeated_check_does_not_mutate_inputs (test_booking.BookingTests.test_repeated_check_does_not_mutate_inputs) ... ok
test_reversed_times_rejected (test_booking.BookingTests.test_reversed_times_rejected) ... ok
test_starting_now_rejected (test_booking.BookingTests.test_starting_now_rejected) ... ok
test_touching_endpoint_allowed (test_booking.BookingTests.test_touching_endpoint_allowed) ... ok
test_zero_length_rejected (test_booking.BookingTests.test_zero_length_rejected) ... ok

----------------------------------------------------------------------
Ran 16 tests in 0.000s

OK
```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | Candidate weakness: existing booking entries are not validated for pair shape or valid bounds. | `project/booking.py:17-19`; the loop unpacks and compares supplied entries directly. | fact |
| 2 | Candidate weakness: no linter or type-checker is configured. | `command -v ruff` printed no path; there is no linter/type-check configuration in the baseline. | fact |
| 3 | Candidate weakness: the function returns only a boolean, so callers cannot distinguish rejection reasons. | `project/booking.py:1-20`; all rejection branches return `False`. | fact |
| 4 | Baseline source documentation referred to external `AC1–AC4` labels without a project README explaining the contract. | Baseline tree `23d6d36` contained only `booking.py` and `test_booking.py` in `project/`; `booking.py:2` refers to AC labels. | fact |

### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | Reject invalid requested interval bounds (`start < 0`, `start >= end`, or `end > 1440`). | Existing `test_booking.py` invalid-time tests and add a focused test if behavior changes. |
| AC2 | Reject a request whose start is at or before the current time. | `test_starting_now_rejected`; manual before-now probe returned `False` for start 539 when now is 540. |
| AC3 | Reject a request longer than 120 minutes and allow exactly 120 minutes. | `test_121_minutes_rejected` and `test_exactly_120_minutes_allowed`. |
| AC4 | Reject blocked rooms and overlapping intervals while allowing intervals that just touch. | `test_blocked_rejected`, `test_overlap_rejected`, `test_touching_endpoint_allowed`. |
| AC5 | Checking availability does not mutate the supplied existing-bookings list. | `test_repeated_check_does_not_mutate_inputs` and `test_rejected_check_does_not_mutate_inputs`. |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | Created for SIS 05 |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | not sure; I opened the nested file with repository tools, and did not test automatic loading |

### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | `Purpose` |
| Architecture | `Architecture` |
| Setup | `Setup` |
| Safe commands | `Safe commands` |
| Coding conventions | `Coding conventions` |
| Test expectations | `Test expectations` |
| Forbidden actions | `Forbidden actions` |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

Draft maintainability problem: baseline `project/booking.py:2` refers to “AC1–AC4” without defining those labels in the project; the baseline folder had no README. A maintainer had to locate the earlier worksheet or infer the contract from implementation/tests, making behavior harder to review and changes easier to document inconsistently. This documentation gap is now addressed in `project/README.md`; confirm whether you agree with this choice of problem.

### 4.2 The pattern I evaluated

Strategy would let callers swap availability policies, but there is one caller-facing function and one fixed rule set; multiple strategies would add interfaces without a current use case. Adapter has no external API or incompatible interface to wrap. Neither pattern addresses the boolean result's missing rejection reason. A richer result type could be considered later if a second caller needs explanations, but no pattern is warranted for the current standalone function.

### 4.3 My decision, before and after

**Decision:** not warranted

AI-drafted decision; student review is still required. Before: the baseline contained only `booking.py` and `test_booking.py`; its docstring referred to external acceptance-criterion labels. After: `project/README.md` records the current interval rules and the unvalidated-input limitation. Source structure is unchanged. Strategy and Adapter do not solve a missing-documentation problem, so no pattern or code refactor is warranted.

### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision (`python3 -m unittest -v` from `project/`):

```text
test_121_minutes_rejected (test_booking.BookingTests.test_121_minutes_rejected) ... ok
test_after_midnight_rejected (test_booking.BookingTests.test_after_midnight_rejected) ... ok
test_blocked_rejected (test_booking.BookingTests.test_blocked_rejected) ... ok
test_booking_inside_existing_is_rejected (test_booking.BookingTests.test_booking_inside_existing_is_rejected) ... ok
test_checks_multiple_bookings (test_booking.BookingTests.test_checks_multiple_bookings) ... ok
test_ends_at_midnight_allowed (test_booking.BookingTests.test_ends_at_midnight_allowed) ... ok
test_exactly_120_minutes_allowed (test_booking.BookingTests.test_exactly_120_minutes_allowed) ... ok
test_existing_inside_request_is_rejected (test_booking.BookingTests.test_existing_inside_request_is_rejected) ... ok
test_negative_start_rejected (test_booking.BookingTests.test_negative_start_rejected) ... ok
test_overlap_rejected (test_booking.BookingTests.test_overlap_rejected) ... ok
test_rejected_check_does_not_mutate_inputs (test_booking.BookingTests.test_rejected_check_does_not_mutate_inputs) ... ok
test_repeated_check_does_not_mutate_inputs (test_booking.BookingTests.test_repeated_check_does_not_mutate_inputs) ... ok
test_reversed_times_rejected (test_booking.BookingTests.test_reversed_times_rejected) ... ok
test_starting_now_rejected (test_booking.BookingTests.test_starting_now_rejected) ... ok
test_touching_endpoint_allowed (test_booking.BookingTests.test_touching_endpoint_allowed) ... ok
test_zero_length_rejected (test_booking.BookingTests.test_zero_length_rejected) ... ok

----------------------------------------------------------------------
Ran 16 tests in 0.000s

OK
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

The review prompt prohibited edits and commands, and no write operation was used during the review. `git status --short --branch` showed the same pre-existing untracked items before and after, with no new changes. The assistant reviewed `project/booking.py`, `project/test_booking.py`, `project/README.md`, and `project/AGENTS.md`. Limitation: this was Codex desktop with workspace tools available, so write capability was not technically disabled. For strict compliance, repeat the review in a plain chat with the file contents pasted or in an enforced Plan mode, then update this section.

What you sent, exactly:

```text
Review the four supplied project files as a read-only code reviewer. Do not edit or create files, do not run commands, and do not invent test results. List at least five candidate risks across at least three of these categories: correctness, maintainability, security, dependency, agent operations. For each, cite a specific file and line or a missing check. Distinguish confirmed code observations from unverified impact, and do not assume this local demo is deployed or handles real campus data. Suggest a verification step, but do not claim it was run.
```

The answer, pasted unedited:

```text
1. `project/booking.py:17-19` unpacks each existing booking as exactly two values without validating its shape. A malformed entry could raise an exception instead of returning an availability decision. Category: correctness. Verify with a one-element tuple and a non-iterable `existing` value.
2. `project/booking.py:17-19` does not reject reversed or out-of-range existing intervals. Such input may be ignored by the overlap comparison, potentially allowing an invalid state to be treated as available. Category: correctness. Verify with a reversed pair and a pair beyond 1440.
3. `project/booking.py:1-20` returns only `True` or `False`; callers cannot tell whether a rejection was caused by time bounds, a blocked room, or overlap. This can make future UI or caller behavior harder to maintain. Category: maintainability. Check whether any current caller needs a reason; none is included in the supplied project.
4. The supplied `project/` has no CI workflow or automated push-time check. A future change could be committed without the unit suite running in a clean environment. Category: agent operations. Verify the project file list and repository workflow configuration separately.
5. The supplied project has no configured linter or type checker. Style or type regressions are therefore not checked automatically. Category: agent operations. Verify by checking for tool configuration and whether a lint command is installed.

These are candidate risks only. The files do not show a production deployment, an external data source, stored personal data, or third-party dependencies, so I cannot support claims about exposure of real user data, network attacks, or dependency supply-chain risk from this evidence alone.
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

The labels below are the assistant's evidence-based draft; before submission, independently reopen or rerun each check and adopt the labels as your own judgment.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Malformed existing pair can raise instead of returning a decision. | correctness | Ran the one-element tuple probe. | confirmed | `booking.py:17-19`; observed `ValueError: not enough values to unpack (expected 2, got 1)`. Existing tests use valid two-value pairs. |
| 2 | Reversed or out-of-day existing interval can be ignored by overlap logic. | correctness | Ran reversed and out-of-day pair probes. | confirmed | `booking.py:17-19`; `[(700, 600)]` returned `True` for request `(660, 720)`, and `[(1500, 1600)]` returned `True` for `(1380, 1440)`. |
| 3 | Boolean result does not explain rejection reason. | maintainability | Opened the function source. | plausible | `booking.py:1-20`; all rejection branches return `False`; whether callers need reasons is a design judgment. |
| 4 | No CI workflow runs tests on pushes in this branch. | agent operations | Checked `git ls-tree -r --name-only HEAD` for `.github/workflows/` and reviewed `project/`. | confirmed | No tracked GitHub Actions workflow or CI configuration is present in this branch or project copy. |
| 5 | No linter or type checker is configured. | agent operations | Checked baseline configuration and `command -v ruff`. | confirmed | No configuration/manifest and `command -v ruff` returned no path. |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

Status refers to the full cause-event-consequence. The missing CI/linter checks are observed, but no untested regression has been reproduced, so R4/R5 remain plausible risks.

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | correctness | Existing interval shape is unchecked → malformed pair raises → caller gets an exception instead of a boolean decision. | `project/booking.py:17-19` | Probe with `[(600,)]` raised `ValueError`; baseline tests have no malformed-entry case. | confirmed | 2 | 2 | 4 | Validate each existing entry is a valid pair before comparing. | project maintainer | Add `test_R1_malformed_existing_interval`; show it fails before change and passes after. |
| R2 | correctness | Existing interval bounds are unchecked → reversed/out-of-day data may be ignored → if it encodes a real reservation, a conflicting request may be reported available. | `project/booking.py:17-19` | `(700,600)` with `(660,720)` returned `True`; `(1500,1600)` with `(1380,1440)` returned `True`; tests cover neither invalid form. | confirmed | 2 | 3 | 6 | Reject or fail closed on invalid existing intervals. | project maintainer | Add `test_R2_reversed_existing_interval` and `test_R2_out_of_day_existing_interval`; show failures before and passes after. |
| R3 | maintainability | Only boolean outcome is returned → caller cannot identify rejection reason → future caller/UI changes may duplicate checks. | `project/booking.py:1-20` | Every reject path returns `False`; there is no current caller in project. | plausible | 1 | 1 | 1 | Keep boolean API until a caller needs reason codes. | project maintainer | Reassess when a second caller or UI needs reason-specific messaging. |
| R4 | agent operations | No push-triggered CI → a change can be committed without automated suite feedback → regression may be found late. | `missing: CI workflow running tests on push` | No CI configuration is present in the copied project. | plausible | 2 | 2 | 4 | Add CI when the project is integrated into a hosted repository. | repository maintainer | Inspect workflow configuration and verify a test job runs on push. |
| R5 | agent operations | No configured lint/type check → style/type issues are not automatically flagged → review effort may increase. | `missing: lint or type-check command` | `command -v ruff` returned no path; no checker configuration exists. | plausible | 2 | 1 | 2 | Select and configure a checker only if project scope warrants it. | project maintainer | Add a checker command and run it on the project. | |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R2** — proposed score 6 (L2 × I3): L2 means invalid input is possible at this public function boundary, but no real data source or frequency is known; I3 reflects the serious consequence if a corrupt booking record represents an actual reservation and is ignored, allowing a conflicting request to pass. The reversed-record probe returned `True`; an out-of-day record also returned `True`.
2. **R1** — proposed score 4 (L2 × I2): malformed input is possible at the same caller-supplied boundary (L2); I2 reflects that the check raises and fails to return a decision, without evidence of a persistent or production impact. The one-element tuple probe raised `ValueError`. These scores are AI-drafted estimates for the student to review.

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | `project/README.md`; `python3 -m unittest -v` passed all 16 tests. |
| 1b | Lint or type check | no | No linter/type checker configuration; `command -v ruff` found none. |
| 1c | Build or run from a clean copy | yes | Copied only `README.md`, `booking.py`, and `test_booking.py` to a temporary clean directory; README command `python3 -m unittest -v` passed all 16 tests there. |
| 1d | Pinned dependencies | yes | No third-party dependencies; standard library only. |
| 2a | README accurate | yes | `project/README.md`; its documented unittest command was run successfully from the clean temporary copy. |
| 2b | Reproducible setup | yes | README specifies Python 3, no installation, and the test command; that command passed in a clean copy of the tracked project files using only the standard library. |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | `project/AGENTS.md` has exact test/run commands and all four prohibitions. |
| 3a | CI | no | No push-triggered workflow in the copied project. |
| 3b | Logging an agent can read | no | Pure function returns booleans and emits no logs; tests give readable assertion output. |
| 3c | Security safeguards | yes | Limited input validation covers requested `start`, `end`, `now` and request bounds at `booking.py:3-14`; existing interval entries are not validated, and there is no separate secret scan or dependency audit. |
| 3d | Review gate before merge | yes | `project/AGENTS.md` says no commit/push/merge/release before human review. |

### 7.2 The level and the missing evidence

**Level:** 0 (Level 1 has 3/4 yes; it requires all 4 rows under the 80% rule.)

**Missing evidence for the next level:**

- Row 1b: a configured lint or type-check tool and a command that runs successfully. Then Level 1 would have 4/4 rows. Level 2 would additionally require a verified README and reproducible setup (currently yes) plus `AGENTS.md` (currently yes).

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:** Added an iterable guard and require each existing interval to be a two-item tuple or list before unpacking. Invalid container/shape now returns `False`. I kept the change limited to shape handling; interval values and bounds are handled by R2.

The test that fails before the fix:

```text
F
======================================================================
FAIL: test_R1_malformed_existing_interval_is_rejected (test_booking.BookingTests.test_R1_malformed_existing_interval_is_rejected)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/Users/sanche/se-practice/sis-05/project/test_booking.py", line 8, in test_R1_malformed_existing_interval_is_rejected
    result = can_book(660, 720, 540, False, [(600,)])
  File "/Users/sanche/se-practice/sis-05/project/booking.py", line 17, in can_book
    for existing_start, existing_end in existing:
        ^^^^^^^^^^^^^^^^^^^^^^^^^^^^
ValueError: not enough values to unpack (expected 2, got 1)

During handling of the above exception, another exception occurred:

Traceback (most recent call last):
  File "/Users/sanche/se-practice/sis-05/project/test_booking.py", line 10, in test_R1_malformed_existing_interval_is_rejected
    self.fail(f"malformed existing interval raised {type(exc).__name__}: {exc}")
    ~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
AssertionError: malformed existing interval raised ValueError: not enough values to unpack (expected 2, got 1)

----------------------------------------------------------------------
Ran 1 test in 0.001s

FAILED (failures=1)
```

The diff (`git diff`):

```diff
diff --git a/sis-05/project/booking.py b/sis-05/project/booking.py
index decd7a7..430bddd 100644
--- a/sis-05/project/booking.py
+++ b/sis-05/project/booking.py
@@ -14,7 +14,14 @@ def can_book(start, end, now, blocked, existing):
         return False
     if blocked:
         return False
-    for existing_start, existing_end in existing:
+    try:
+        existing_entries = iter(existing)
+    except TypeError:
+        return False
+    for interval in existing_entries:
+        if not isinstance(interval, (tuple, list)) or len(interval) != 2:
+            return False
+        existing_start, existing_end = interval
         if start < existing_end and existing_start < end:
             return False
     return True

diff --git a/sis-05/project/test_booking.py b/sis-05/project/test_booking.py
index b8487ae..1df50c1 100644
--- a/sis-05/project/test_booking.py
+++ b/sis-05/project/test_booking.py
@@ -3,6 +3,13 @@ from booking import can_book


 class BookingTests(unittest.TestCase):
+    def test_R1_malformed_existing_interval_is_rejected(self):
+        try:
+            result = can_book(660, 720, 540, False, [(600,)])
+        except (TypeError, ValueError) as exc:
+            self.fail(f"malformed existing interval raised {type(exc).__name__}: {exc}")
+        self.assertIs(result, False)
+
     def test_touching_endpoint_allowed(self):

### 8.2 The second mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
(paste here)
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |
| | | | | | | | |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | |
| Isolation (branch or worktree) | |
| Allowed files | |
| Commands | |
| Time limit | |
| Prohibited operations | |
| Required artifacts | |
| Human approval, failure and rollback | |

### 9.2 Release decision

**Decision:** GO / CONDITIONAL / NO-GO

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

---

## 10. AI reflection

<!-- 200-300 words, in your own words, without the assistant. Answer all four:
     1. Which assistant and model did you use, and what context did it receive?
     2. One useful AI suggestion, and one inaccurate, weak or unverified one.
     3. What did you personally check, and how did the tests change your decisions?
     4. Did AGENTS.md improve the process? What should improve next?
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) got the README, AGENTS.md and the diff. Its R1,
     eval on the shares field, was right: test_R1 failed before the fix. Its claim that the tests
     were flaky was unsupported: ten runs, ten passes." -->

<!-- Write your reflection below this line -->

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | ChatGPT in Codex desktop, 2026-12-06 |
| Exact model | not displayed |
| Prompt (summary) | Asked to inspect the chosen repository project and the SIS brief, then establish the unchanged baseline and document the first task. |
| Output I used | Identified the SIS 03 Python checker and its existing unittest suite as a small eligible project; outlined project map, commands, acceptance criteria, and agent-file topics. |
| Problems I found in it | A first `py_compile` attempt could not write the default `__pycache__` in the protected project path; redirected cache to `/private/tmp` and reran successfully. This was an environment restriction, not a code failure. |
| Changes I made | Copied only `booking.py` and `test_booking.py` unchanged in baseline commit `23d6d36`, then added README, AGENTS.md and report facts in `2ff374f`. |
| How I verified it | Compared the baseline and post-decision unittest outputs against the captured command output; both report blocks matched exactly. Also confirmed the two Python source/test files are unchanged from `23d6d36`. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | ChatGPT in Codex desktop, 2026-12-06 |
| Exact model | not displayed |
| Prompt (summary) | The exact read-only prompt is recorded in §5.1: identify at least five candidate risks across three categories, cite evidence, do not modify files or invent test results. |
| Output I used | Candidate issues in interval shape/order, boolean-only results, lack of project CI, and lack of lint/type configuration. |
| Problems I found in it | The review itself had not tested the behaviors and warned that impact was not yet verified. Candidate findings were not treated as evidence until checked. |
| Changes I made | Recorded five investigated findings in §5.2 and mapped confirmed invalid-interval behaviors to R1 and R2 in §6. |
| How I verified it | Re-ran malformed, reversed, and out-of-day input probes; opened the function and project files; checked `command -v ruff` and the tracked tree for CI. `git status` had no new changes during the review. |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | ChatGPT in Codex desktop, 2026-12-06 |
| Exact model | not displayed |
| Prompt (summary) | User supplied the SIS 05 brief and repository path and asked the assistant to begin the work. The assistant was asked to include the required agent instructions in the selected project. |
| Output I used | A project-specific `AGENTS.md` draft covering purpose, architecture, setup, safe commands, conventions, tests, four forbidden actions, and human review. |
| Problems I found in it | The tool cannot be assumed to auto-load a nested `project/AGENTS.md`; an explicit file read was needed. No linter/type-check command exists, so the file states this gap rather than inventing one. |
| Changes I made | Created `project/AGENTS.md` and recorded its topics and loading uncertainty in §3. |
| How I verified it | Reviewed the file headings and ran its three safe commands: `python3 -m unittest -v`, `python3 test_booking.py`, and the import example (which printed `True`). |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
