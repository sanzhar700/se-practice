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

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** no — the review itself modified no files, but Codex workspace write capability was available.

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** no — assistant ran/read the checks; student must independently recheck.

**Every change to `project/` was reviewed by me as a diff before I accepted it:** no — assistant created README.md and AGENTS.md; student review is still needed.
<!-- Name anything you accepted without reading. -->

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:**
Assistant read the nested file with repository tools; automatic loading was not tested.

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** no — current observations, labels, scores and pattern choice are assistant drafts; reflection is not written yet.

**Every command/test output in report.md was pasted from a real run, unedited:** yes — see §§2.3 and 4.4; §8.3 and §8.1–8.2 include captured test outputs and diffs.

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** yes — name/student fields remain unfilled pending resolution of the handout's privacy instruction.

**Anything I accepted from the AI without fully understanding it:**
Student review is pending; the AI-written README.md and AGENTS.md, mitigation code, and draft report judgments have not yet been independently accepted.

Signed: <your name>
Date: 2026-12-06
