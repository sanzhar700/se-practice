# AI Usage Disclosure — SIS #06

AI policy level D applies. Codex desktop chat (GPT-6; exact build not displayed) was used to draft the Python implementation, test scaffolding, parts of report.md, formulas and the read-only review. The student selected Event Seat Checker. The AI-generated materials and test outputs were reviewed and corrected as described in report.md.

| Tool | Model / plan | Use | Files touched |
| --- | --- | --- | --- |
| Codex desktop chat | GPT-6; exact build not displayed | Code, tests, report drafting, formula generation, security notes | sis-06/code/*.py, sis-06/tests/test_code.py, sis-06/lowcode/*, sis-06/report.md |
| Codex desktop chat | GPT-6; exact build not displayed | Read-only review | No files changed during review; git status before and after was identical |

The low-code platform's built-in AI was not used.

The code review prompt said not to modify files and listed correctness, security, maintainability, testing and failure handling. The assistant did not modify files during that review, and before/after git status was identical.

The eight common cases were committed before either implementation was built. No simulated or mocked result is counted as PASS. Python results came from unittest/CLI runs; low-code results came from Calc formula recalculation and Calc CSV export. Tests were limited to this local app. The app and test-fixture data are fictional and no secrets are used. Required student identity metadata appears only in the submission fields. The student supplied the reflection draft; the assistant suggested two wording corrections, which are disclosed here. The student should confirm the final wording, implementation selection, and release decision.

Anything the student has not independently verified: confirm the scope, acceptance criteria, AI review labels, provisional code-based selection, and provisional release decision; confirm the final 150–200 word reflection, implementation selection, and release decision.
