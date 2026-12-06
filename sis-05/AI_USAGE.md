# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| ChatGPT in Codex desktop | not displayed | Project selection from repository context; baseline analysis; drafted project README, AGENTS.md, and report §§1–3 | `project/README.md`, `project/AGENTS.md`, `report.md` |
| ChatGPT in Codex desktop | not displayed | read-only risk review (Task 4), plus candidate verification probes | none during the review; later report edits are in `report.md` |
| ChatGPT in Codex desktop | not displayed | reviewed AGENTS.md content and verified its commands | no project files changed during the review |
| ChatGPT in Codex desktop | not displayed | rechecked report §§2–7, clarified the README contract and corrected claims against source, command output and checker | `project/README.md`, `report.md`, `AI_USAGE.md` |
| ChatGPT in Codex desktop | not displayed | proposed two mitigations; added regression tests first, captured failing outputs, then changed existing-booking validation and README; recorded before/after risk scores | `project/booking.py`, `project/test_booking.py`, `project/README.md`, `report.md`, `AI_USAGE.md` |
| ChatGPT in Codex desktop | not displayed | final audit; completed report/submission disclosures and ran the shipped checker and validator | `report.md`, `submission.yml`, `AI_USAGE.md` |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** no — the review itself modified no files, but Codex workspace write capability was available.

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** no — assistant ran/read the checks; student must independently recheck.

**Every change to `project/` was reviewed by me as a diff before I accepted it:** no — assistant created README.md and AGENTS.md; student review is still needed.
<!-- Name anything you accepted without reading. -->

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:**
Assistant read the nested file with repository tools; automatic loading was not tested.

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** no — the report text and technical decisions were drafted with assistant help; I reviewed the recorded test output and completed the reflection from this experience.

**Every command/test output in report.md was pasted from a real run, unedited:** yes — see §§2.3 and 4.4; §8.3 and §8.1–8.2 include captured test outputs and diffs.

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** no — the user requested student identity values in `submission.yml` to satisfy the required validator fields, despite the README caution.

**Anything I accepted from the AI without fully understanding it:**
The AI-written README.md, AGENTS.md, mitigation code and report judgments still need a source-level review before I claim independent acceptance.

**Commit disclosure:** Codex created the local commits in this branch using the repository-configured Git author identity. The student should not represent those commits as independently authored; check with the instructor whether additional student-authored commits are required.
Date: 2026-12-06
