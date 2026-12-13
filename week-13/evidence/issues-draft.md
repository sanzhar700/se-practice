# GitHub issue drafts — not yet created on GitHub

These are drafts only. No GitHub issue number has been assigned, so do not treat the labels below as real issue IDs.

## Issue 1 — Improve feedback for invalid duration > 120

**Current behaviour:** For Room A-101 at 11:30 with a 121-minute request, the checker returns `too_long` and says only: “A booking can last at most 120 minutes.” It does not tell the student what duration they entered or what to do next.

**Expected behaviour:** Keep reason code `too_long`; show: “121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less.” Do not change booking decisions or the booking data.

**Acceptance criteria:**

- AC2: duration is greater than 0 and at most 120 minutes.
- AC6: invalid inputs show understandable feedback.
- A 121-minute request remains unavailable with reason code `too_long` and includes 121, the 120-minute limit, and a corrective action.

**Assignee:** Sanzhar (GitHub account `sanzhar700`; confirm on GitHub when creating).
**Label:** bug
**Status:** not created; no GitHub status yet.

## Issue 2 — Add a regression test for 121 minutes

**Current behaviour:** Existing coverage pins the `too_long` reason code but not the student-facing duration message.

**Expected behaviour:** A regression test checks both the `too_long` reason code and the updated message for 11:30 + 121 minutes. The 120-minute boundary remains `available`.

**Acceptance criteria:**

- C3 checks `too_long` and a message naming 121, 120, and what to do.
- C2 (11:30 + 120 minutes) remains `available`.
- Link this issue to the message issue with `Related to #<actual issue 1 number>` after GitHub assigns the real number.

**Assignee:** Sanzhar (GitHub account `sanzhar700`; confirm on GitHub when creating).
**Label:** test
**Status:** not created; no GitHub status yet.
