# AI Usage Disclosure — Week 11

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Codex desktop chat | Exact model not displayed | Implemented the mock adapter, deterministic reason codes, UI and automated tests | `app/src/booking.ts`, `app/src/explain.ts`, `app/src/App.tsx`, `app/src/explain.test.ts` |
| Not run | — | Three-prompt fresh-chat comparison was not completed | none |
| Not run | — | Independent read-only review was not completed | none |
| Codex desktop chat | Exact model not displayed | Added time/reason validation and corrected the default room ID after regression checks | `app/src/explain.ts`, `app/src/explain.test.ts`, `app/src/App.tsx` |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.2):** yes
<!-- I inspected the changed files; fixes were driven by failing cases and source review. -->

**No API key, token or provider call is anywhere in `app/src/`:** yes / no

**The review in Task 6 ran in a mode where the assistant could not edit, and `git status` showed no
change afterwards:** no
<!-- The required independent, read-only reviewer was not used. -->

**I labelled every finding in §7.3 after verifying it myself:** yes

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes
<!-- Codex desktop chat helped draft the worksheet; exact model was not displayed. -->

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**I can explain how explainAvailability handles a timeout and a contradicting answer, without the
assistant:** no

**Anything I accepted from the AI without fully understanding it:** The validator restricts accepted adapter explanations to one exact reason-derived sentence; I should review why this conservative output policy is used before submission.

Signed: Sanzhar Sansyzbayev
Date: 2026-11-29
