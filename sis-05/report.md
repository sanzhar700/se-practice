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
Ran 16 tests in 0.000s

OK
```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | Candidate: no explicit validation of the shape or bounds of each existing booking interval. Decide whether this is a weakness and label it yourself. | `project/booking.py:17-19` iterates and compares supplied values without validating them. | fact (code observed; significance is your judgment) |
| 2 | Candidate: no lint/type-check command is configured. | `ruff check sis-05/project` could not run because `ruff` is not installed; no config/manifest in baseline. | fact |
| 3 | Candidate: function returns only a boolean, so callers cannot distinguish rejection reasons. Decide whether this matters for this project's scope. | `project/booking.py:1-20`, every rejection returns `False`. | fact (code observed; significance is your judgment) |

### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | Reject invalid requested interval bounds (`start < 0`, `start >= end`, or `end > 1440`). | Existing `test_booking.py` invalid-time tests and add a focused test if behavior changes. |
| AC2 | Reject a request whose start is at or before the current time. | `test_starting_now_rejected` and a boundary test. |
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
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | no, I pasted it into the assistant context for this work |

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

Draft: `project/booking.py:17-19` assumes every existing booking is a valid two-item interval. The same block both unpacks input and applies overlap logic, so changing the input contract or adding validation is not separated from the decision rule. The reproduced exception makes this a concrete robustness concern; confirm whether you agree this is the maintainability problem to discuss.

### 4.2 The pattern I evaluated

Candidate evaluation: Strategy would add little here because the current checker has one fixed overlap rule and no alternative policies to swap. Adapter is also not a fit because there is no external API or incompatible interface. A small validation helper could be considered, but that is not by itself a reason to introduce a named pattern. Choose and record your own final decision in §4.3.

### 4.3 My decision, before and after

**Decision:** not warranted (AI-drafted; student should confirm)

Before: one pure `can_book` function validates the requested interval, checks time/duration/blocked state, then loops over existing intervals using the overlap predicate. After: unchanged. Strategy would create an unnecessary policy interface for one fixed rule; Adapter has no external API to adapt. The actual input-validation risk is better handled by a small focused guard and tests in Task 7 than by forcing a named pattern. No pattern refactor has been applied.

### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision (`python3 -m unittest -v` from `project/`):

```text
Ran 16 tests in 0.000s

OK
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

The files were inspected in chat as pasted/read-only context. No file was edited during the review. `git status --short --branch` showed the pre-existing untracked repository items and no new changes after the probes. The assistant was given `project/booking.py`, `project/test_booking.py`, `project/README.md`, and `project/AGENTS.md`.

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

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Malformed existing pair can raise instead of returning a decision. | correctness | Ran the one-element tuple probe. | confirmed (assistant checked; student review pending) | `booking.py:17-19`; observed `ValueError: not enough values to unpack (expected 2, got 1)`. |
| 2 | Reversed existing interval can be ignored by overlap logic. | correctness | Ran the reversed pair probe. | confirmed (assistant checked; student review pending) | `booking.py:17-19`; `[(700, 600)]` returned `True` for request `(660, 720)`. |
| 3 | Boolean result does not explain rejection reason. | maintainability | Opened the function source. | candidate; student decision pending | `booking.py:1-20`; all rejection branches return `False`; whether callers need reasons is a design judgment. |
| 4 | No project CI workflow runs tests on pushes. | agent operations | Reviewed the supplied project file list. | candidate; verify repository scope | No workflow is inside `project/`; SIS 05 is a standalone project copy. |
| 5 | No linter or type checker is configured. | agent operations | Checked baseline configuration and `command -v ruff`. | confirmed missing check (student review pending) | No configuration/manifest and `command -v ruff` returned no path. |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | correctness | Existing interval shape is unchecked → malformed pair raises → caller gets an exception instead of a boolean decision. | `project/booking.py:17-19` | Probe with `[(600,)]` raised `ValueError`. | confirmed | 2 | 2 | 4 | Validate each existing entry is a valid pair before comparing. | project maintainer | Add `test_R1_malformed_existing_interval`; show it fails before change and passes after. |
| R2 | correctness | Existing interval order is unchecked → reversed booking is ignored → an overlapping request may be reported available. | `project/booking.py:17-19` | Probe: request `(660,720)` with `[(700,600)]` returned `True`. | confirmed | 2 | 3 | 6 | Reject or fail closed on invalid existing intervals. | project maintainer | Add `test_R2_reversed_existing_interval`; show failure before and pass after. |
| R3 | maintainability | Only boolean outcome is returned → caller cannot identify rejection reason → future caller/UI changes may duplicate checks. | `project/booking.py:1-20` | Every reject path returns `False`; there is no current caller in project. | plausible | 1 | 1 | 1 | Keep boolean API until a caller needs reason codes. | project maintainer | Reassess when a second caller or UI needs reason-specific messaging. |
| R4 | agent operations | No push-triggered CI → a change can be committed without automated suite feedback → regression may be found late. | `missing: CI workflow running tests on push` | No CI configuration is present in the copied project. | plausible | 2 | 2 | 4 | Add CI when the project is integrated into a hosted repository. | repository maintainer | Inspect workflow configuration and verify a test job runs on push. |
| R5 | agent operations | No configured lint/type check → style/type issues are not automatically flagged → review effort may increase. | `missing: lint or type-check command` | `command -v ruff` returned no path; no checker configuration exists. | plausible | 2 | 1 | 2 | Select and configure a checker only if project scope warrants it. | project maintainer | Add a checker command and run it on the project. | |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R2** — proposed score 6 (L2 × I3): reproduced invalid stored interval yields `True` for a booking request; impact is serious because the result can say an occupied time is available.
2. **R1** — proposed score 4 (L2 × I2): reproduced malformed stored interval raises `ValueError`; impact is moderate because the check fails rather than returning a decision. These rankings are AI-drafted estimates for the student to review.

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | `project/README.md`; `python3 -m unittest -v` passed all 16 tests. |
| 1b | Lint or type check | no | No linter/type checker configuration; `command -v ruff` found none. |
| 1c | Build or run from a clean copy | yes | No build needed for this library; README setup is Python 3 and standard library. Unit test command works in copied project. |
| 1d | Pinned dependencies | yes | No third-party dependencies; standard library only. |
| 2a | README accurate | yes | `project/README.md`; documented unittest command was run successfully. |
| 2b | Reproducible setup | yes | README says Python 3 and no installation step; tests use only standard library. |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | `project/AGENTS.md` has exact test/run commands and all four prohibitions. |
| 3a | CI | no | No push-triggered workflow in the copied project. |
| 3b | Logging an agent can read | no | Pure function returns booleans and emits no logs; tests give readable assertion output. |
| 3c | Security safeguards | yes (limited) | Input checks exist for requested `start`, `end`, `now` and interval bounds at `booking.py:3-14`; existing interval entries are not validated. |
| 3d | Review gate before merge | yes | `project/AGENTS.md` says no commit/push/merge/release before human review. |

### 7.2 The level and the missing evidence

**Level:** 0 (Level 1 has 3/4 yes; it requires all 4 rows under the 80% rule.)

**Missing evidence for the next level:**

- Row 1b: a configured lint or type-check tool and a command that runs successfully. Then Level 1 would have 4/4 rows. Level 2 would additionally require a verified README and reproducible setup (currently yes) plus `AGENTS.md` (currently yes).

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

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
| How I verified it | `git show`/baseline contents, 16 passing unittest cases, successful compile with redirected cache, and manual behavior probes. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | ChatGPT in Codex desktop, 2026-12-06 |
| Exact model | not displayed |
| Prompt (summary) | The exact read-only prompt is recorded in §5.1: identify at least five candidate risks across three categories, cite evidence, do not modify files or invent test results. |
| Output I used | Candidate issues in interval shape/order, boolean-only results, lack of project CI, and lack of lint/type configuration. |
| Problems I found in it | The review itself had not tested the behaviors and warned that impact was not yet verified. Candidate findings were not treated as evidence until checked. |
| Changes I made | Recorded five investigated findings in §5.2 and mapped confirmed invalid-interval behaviors to R1 and R2 in §6. |
| How I verified it | One malformed tuple probe raised `ValueError`; one reversed interval probe returned `True`; reviewed the function source and checked for Ruff/configuration. `git status` showed no changes after the read-only review. |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | ChatGPT in Codex desktop, 2026-12-06 |
| Exact model | not displayed |
| Prompt (summary) | Read-only review request: compare `project/AGENTS.md` with the project README and source; check the required topics, the four forbidden actions, and whether the documented commands fit the project; do not modify files or claim unrun commands were tested. |
| Output I used | The file covers purpose, architecture, setup, safe commands, conventions, test expectations, forbidden actions, and a human review gate. The commands use Python's standard library and target the actual project files. |
| Problems I found in it | A content review cannot prove a command ran successfully. The project has no linter/type checker, which is disclosed rather than listed as an existing command. |
| Changes I made | No source change from this review. Recorded the file coverage in §3 and the lint gap in §§2 and 7. |
| How I verified it | Ran `python3 -m unittest -v` and `python3 test_booking.py` from `project/`; each passed 16 tests. Ran the AGENTS import example; it printed `True`. |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
