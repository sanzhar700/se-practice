# AI Usage Disclosure — Week 13

AI use level D. Codex (ChatGPT, GPT-6; exact build not displayed) was used for repository inspection, the duration-feedback implementation and tests, the simulated read-only review, and drafting worksheet/PR/issue/task text. The student remains responsible for checking all code, claims, output and classifications before submission.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Codex (ChatGPT) | GPT-6; exact build not displayed | Baseline setup, message implementation, regression tests, C1-C7 harness | `app/README.md`, `app/.gitignore`, `app/src/availability.ts`, `app/src/availability.test.ts`, `app/src/practice13-cases.test.ts` |
| Codex (ChatGPT) | GPT-6; exact build not displayed | Simulated read-only security, performance and test review; draft classifications | `lab-report.md` |
| Codex (ChatGPT) | GPT-6; exact build not displayed | Draft issue text, local PR description, bounded background-agent task and submission notes | `evidence/issues-draft.md`, `PR_DESCRIPTION.md`, `lab-report.md`, `submission.yml` |

**Every line of the change and the test was read by me before I committed it:** no — Codex committed the code and test before the student review. Read and verify them before submitting.

**My pull request was approved by a classmate, never by me or by a second account of mine:** no — no classmate reviewer was assigned and no PR was created.

**My reviewer never pushed, merged or committed a suggestion in my repository:** yes — no reviewer participated.

**The review comments I wrote on my classmate's PR are my own, not an assistant's:** no — no classmate PR was reviewed and no comments were submitted.

**I classified every AI finding in §8.2 after checking it myself:** no — the table contains the assistant's draft classifications; the student must verify each one.

**I used another assistant as well (to write the issues, the PR description, to explain an error …):** no — only Codex (ChatGPT) was used.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes — the baseline and feature test logs and `git check-ignore` output were copied from terminal runs.

**Anything I accepted from the AI without fully understanding it:** student review is still pending. Check `app/src/availability.ts`, `app/src/availability.test.ts`, and `app/src/practice13-cases.test.ts` before submission.

Signed: Sanzhar Sansyzbayev
Date: 2026-12-13
