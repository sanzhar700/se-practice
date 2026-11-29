# Week 11 — Lab report

**Name:** Sanzhar Sansyzbayev
**Group:** Monday 16:00
**Date:** 2026-11-29

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Assistant I built the feature with (tool) | Codex desktop chat |
| Its exact model (with its version, or `not displayed`) | not displayed |
| Assistant I reviewed with (tool) | Same Codex chat; independent read-only review not completed |
| Its exact model (with its version, or `not displayed`) | not displayed |
| Starting point (`week-10` or `week-08`) | week-10 |
| Baseline commit — the checkpoint of Part 0 | cffa807 |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | my computer, terminal |
| Vitest version (the `RUN  v…` line of a run) | 2.1.9 |

---

## 2. Task 1 — the baseline

### 2.1 The project's commands

Run each command in `week-11/app/` before any change. **Exists:** `yes` or `no`. **Result:**
`pass`, `fail`, `missing` or `not run`.

| Command | Exists | Result | Note |
| --- | --- | --- | --- |
| `npx vitest run` | yes | pass | 20 tests passed (20) |
| `npm run build` | yes | pass | tsc and Vite production build passed |
| `npm run lint` | no | missing | package.json has no lint script |

### 2.2 The baseline test run

The **real** output of `npx vitest run` in `week-11/app/`, before any change:

```text
 RUN  v2.1.9 /Users/sanche/se-practice/week-11/app

 ✓ src/booking.test.ts (20 tests) 15ms

 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  16:51:40
   Duration  714ms (transform 114ms, setup 0ms, collect 98ms, tests 15ms, environment 0ms, prepare 267ms)
```

### 2.3 What I located

| What | Where (file, and the function or component name) |
| --- | --- |
| The availability function | `app/src/booking.ts`, `canBook` |
| The UI component | `app/src/App.tsx`, `App` |
| The repository instructions | `app/AGENTS.md` |

---

## 3. Task 2 — the feature, defined before the code

### 3.1 The user story

As a student, I want a short explanation of room availability so I understand the decision.

### 3.2 The contract

One row per field. **Validation** is what you reject, and how.

| Field | Direction | Type / format | Validation |
| --- | --- | --- | --- |
| `roomLabel` | input | string, trimmed 1–60 chars | Reject blank, over 60 chars, CR/LF, or non-string |
| `start` | input | `HH:MM`, 00:00–23:59 | Reject malformed value or 24:00 as a start |
| `end` | input | `HH:MM`; end of day may be 24:00 | Reject malformed time; reject reversed range unless reason is `invalid_time` |
| `isAvailable` | input | boolean from `canBook` | Reject non-boolean or disagreement with `reasonCode === available` |
| `reasonCode` | input | one of six deterministic codes | Reject unknown code and contradictions with availability, time range, or duration |
| `explanation` | output | string, ≤280 chars, ≤2 sentences | Reject empty, oversized, too many sentences, or anything other than the reason-derived safe sentence; fallback is used |

### 3.3 Acceptance criteria and failure behaviour

F1–F5 (README §3.4), then what the student sees in each failure:

F1: Existing availability and overlap rules remain unchanged. F2: the explanation agrees with the deterministic result and adds no booking details. F3: malformed, empty, or overly long input is rejected. F4: timeout or adapter error returns a deterministic fallback. F5: “Generated explanation (mock), not a booking decision” appears separately from the status.

| Failure | What the student sees |
| --- | --- |
| Invalid input (empty, malformed, too long) | Input validation rejects it; UI does not request an explanation for invalid booking input. |
| The model times out | Show deterministic reason-based fallback; keep status unchanged. |
| The model fails (error, no key) | Show deterministic reason-based fallback; mock has no key. |
| The model's answer contradicts the decision, or invents a detail | Reject output and show fallback. |

### 3.4 The flow

A written flow with arrows (`->`), or a diagram in a code block. Name your checker function and the
adapter, and say which one decides availability.

```text
request -> canBook + availabilityReason -> { isAvailable, reasonCode } -> explainAvailability validation -> mockAdapter -> output validation/timeout -> explanation or fallback -> UI
canBook/availabilityReason decide availability; the adapter only explains.
```

---

## 4. Task 3 — build it with an AI assistant

### 4.1 The implementation prompt and the answer

What you sent, exactly (the deck's prompt, and the contract if you sent it):

```text
I did not send the deck's exact implementation prompt before editing. The required prompt was:
Act as a software engineer. Extend the existing Smart Campus checker with an optional explanation feature. Preserve all booking rules and tests. The deterministic checker must remain authoritative. First, implement a mock adapter, validate inputs and outputs, handle failures gracefully, and describe each changed file. Do not add login, a database, real personal data, or client-side API secrets.
I followed the written Week 11 contract and the user's request to continue the Week 10 project. This prompt is quoted for accuracy, not claimed as sent.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
Codex implemented availabilityReason in booking.ts, added explain.ts with input/output validation, mockAdapter, timeout and fallback, added the Explain availability UI and failure simulation in App.tsx, and added E1-E9 tests in explain.test.ts. I reviewed the diff and fixed issues found during inspection. The implementation is local-only and uses fictional room data.
```

### 4.2 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/src/booking.ts` | Added deterministic reason codes and made canBook use the same rule order | accept | Existing booking tests remain green; the rules remain in one place. |
| `app/src/explain.ts` | Added contract, strict validation, mock adapter, timeout, fallback | modify | Added consistency checks after negative regression cases. |
| `app/src/App.tsx`, `app/src/explain.test.ts` | Added explanation button, generated label, failure simulation, E tests | modify | Fixed default room ID; retained the original booking suite. |

### 4.3 The adapter

| | |
| --- | --- |
| The mock adapter (its name in `explain.ts`) | `mockAdapter` |
| The timeout (milliseconds) | 1000 |
| A real-model adapter too? (`no`, or `yes` and where it runs, and where its key lives) | no |

---

## 5. Task 4 — prompt engineering

### 5.1 Three instructions

```text
A: Explain only the supplied deterministic result in one short sentence. Do not add bookings, facts, or times. Never change availability.
```

```text
B: Given the room and times, briefly explain why it is available or unavailable. Use only supplied facts and preserve the status.
```

```text
C: You are a helpful campus booking assistant. Explain the result to the student in a friendly way, without changing the booking decision.
```

### 5.2 The three inputs and the answers

The same three JSON inputs (`available`, `overlap`, `room_blocked`), sent after each prompt in a fresh
chat, and the answers, unedited:

```text
The required fresh-chat comparison was not performed. The mock adapter returns the same deterministic reason-derived sentence independent of a system prompt. I did not invent assistant responses or scores for prompts A, B, and C.
```

### 5.3 The comparison

**Clarity** and **consistency:** 1 (poor) to 3 (good). **Agrees with the facts:** `yes` or `no`.
**Invented:** what it made up (a time, a booking, a person), or `nothing`.

| Prompt | Clarity | Consistency | Agrees with the facts | Invented |
| --- | --- | --- | --- | --- |
| A | not run | not run | not run | not run |
| B | not run | not run | not run | not run |
| C | not run | not run | not run | not run |

### 5.4 The one I chose

**Chosen:** A

I chose A as the conservative instruction matching the implementation's safe structured mock. A comparative prompt experiment remains incomplete. `SYSTEM_INSTRUCTION` in `app/src/explain.ts` contains A.

---

## 6. Task 5 — tests

### 6.1 The test cases

**Verdict:** `pass`, `fail` or `not run`. **How:** the Vitest test title, or `manual` and what you did.

| ID | Case | Expected | Observed | Verdict | How |
| --- | --- | --- | --- | --- | --- |
| E1 | available | Explanation states available | Agrees; exact expected sentence | pass | `E1 F2` Vitest |
| E2 | overlap | Unavailable and overlap explanation | Unavailable overlap sentence | pass | `E2 F2` Vitest |
| E3 | blocked room | Blocked reason sentence | Blocked reason sentence | pass | `E3 F2` Vitest |
| E4 | invalid time | Invalid-time reason | Rejects unavailable invalid interval with invalid_time | pass | `E4 F3` Vitest |
| E5 | past time | Past-time reason | Past-time sentence | pass | `E5 F3` Vitest |
| E6 | empty input | Reject blank room label | Throws TypeError | pass | `E6 F3` Vitest |
| E7 | long input | Reject 61-character room label | Throws TypeError | pass | `E7 F3` Vitest |
| E8 | timeout | Deterministic fallback | Returns mock sentence after timeout | pass | `E8 F4` Vitest |
| E9 | simulated API failure | Deterministic fallback | Error and invented output return fallback | pass | `E9 F4` Vitest |
| UI | the UI never changes the deterministic decision | Explanation stays separate from status | Automated logic tests cover agreement; manual page check not completed | not run | Not verified in browser |

### 6.2 The run after the feature

The real output of `npx vitest run` with `explain.test.ts` in place (before the review fixes):

```text
 RUN  v2.1.9 /Users/sanche/se-practice/week-11/app

 ✓ src/booking.test.ts (20 tests) 7ms
 ✓ src/explain.test.ts (10 tests) 14ms

 Test Files  2 passed (2)
      Tests  30 passed (30)
   Start at  16:54:08
   Duration  473ms (transform 120ms, setup 0ms, collect 150ms, tests 21ms, environment 1ms, prepare 296ms)
```

### 6.3 Screenshots

| File | What it shows |
| --- | --- |
| `evidence/explain-available.png` | Missing; browser preview did not render in the available CUA session. |
| `evidence/explain-fallback.png` | Missing; browser preview did not render in the available CUA session. |

---

## 7. Task 6 — the agentic code review

### 7.1 The reviewer and its context

Where it ran, how you made sure it could not edit, and what you gave it (the diff, README,
`AGENTS.md`, the criteria):

I did not run the deck's read-only reviewer prompt. The current Codex session had normal editing access, so I cannot claim it was prevented from editing. My own inspection found the three issues below, but the reviewer context and response required in §7.2 remain incomplete.

### 7.2 The review prompt and the answer

What you sent, exactly (the deck's prompt):

```text
Not sent. The required prompt is reproduced here for the user's reviewer run:
Act as a read-only agentic code reviewer. Inspect the proposed diff in context, repository instructions, and tests. Review correctness, security, maintainability, and performance. For each issue, provide severity, affected file, evidence, reproduction or verification method, and a minimal recommendation. Do not edit files. Clearly distinguish confirmed findings from hypotheses.
```

The reviewer's answer, pasted unedited:

```text
No reviewer response was produced. I am not presenting my own inspection as an independent reviewer answer.
```

### 7.3 The findings, verified

At least **three**; at least **two** `confirmed`. **Category:** `correctness`, `security`,
`maintainability`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`. **Found by:**
`reviewer`, `me` or `both`.

| ID | Finding (short) | Category | Severity | File | How I verified it | Label | Found by |
| --- | --- | --- | --- | --- | --- | --- | --- |
| V1 | explainAvailability accepted available for a reversed range | correctness | high | `app/src/explain.ts` | Added `V1 F2`; it failed before validation and passed after checking the range against `reasonCode`. | confirmed | me |
| V2 | `24:00` was accepted as a start time | correctness | medium | `app/src/explain.ts` | Added `V2 F3`; it failed before strict start-time validation and passed afterward. | confirmed | me |
| V3 | UI default room ID did not exist in ROOMS, crashing the page | correctness | high | `app/src/App.tsx` | Browser showed blank page; source had `a101` while ROOMS contains `fictional-1`; fixed the initial ID. | confirmed | me |

### 7.4 My own inspection, and the linter

What you checked by hand that the reviewer did not, and which of these findings a linter would have
caught and which it could not:

I checked the full rule order, adapter timeout/fallback, output checking, fictional room data, default room selection, and whether any provider calls or secrets appear in `src/`. ESLint would not reliably detect semantic mismatches between the reason code and time range or a room ID that is missing from the data; those needed inspection and focused tests. `npm run lint` is missing from the project. The independent review was not performed, so no reviewer-vs-own-inspection comparison is available.

---

## 8. Task 7 — repair and regression-test

### 8.1 The first fix

**Finding:** V2

**Why it is necessary:** 24:00 is an end-of-day sentinel, not a valid start; accepting it can produce an explanation for a time the booking contract does not allow.

**What I rejected from the assistant's proposal, and why:** nothing; the narrow validator keeps 24:00 available as an end value.

The diff (`git diff`):

```text
diff --git a/app/src/explain.ts b/app/src/explain.ts
-const validTime = (value: string) => /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value) || value === '24:00';
+const validStartTime = (value: string) => /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value);
+const validEndTime = (value: string) => validStartTime(value) || value === '24:00';
-if (typeof input.start !== 'string' || !validTime(input.start) || typeof input.end !== 'string' || !validTime(input.end)) throw new TypeError('start and end must be HH:MM');
+if (typeof input.start !== 'string' || !validStartTime(input.start) || typeof input.end !== 'string' || !validEndTime(input.end)) throw new TypeError('start and end must be HH:MM');
```

### 8.2 The second fix

**Finding:** V3

**Why it is necessary:** The page looked blank because `a101` was not a room ID in the supplied fictional room list, so the first render dereferenced an absent room.

**What I rejected from the assistant's proposal, and why:** nothing; use the existing fictional room ID instead of changing the room data.

The diff (`git diff`):

```text
diff --git a/app/src/App.tsx b/app/src/App.tsx
-  const [roomId, setRoomId] = useState('a101');
+  const [roomId, setRoomId] = useState('fictional-1');
```

### 8.3 The final run

The real output of the **full** suite after both fixes: the old booking tests and the feature tests
together. Every test must pass.

```text
 RUN  v2.1.9 /Users/sanche/se-practice/week-11/app

 ✓ src/booking.test.ts (20 tests) 6ms
 ✓ src/explain.test.ts (12 tests) 13ms

 Test Files  2 passed (2)
      Tests  32 passed (32)
   Start at  16:57:50
   Duration  503ms (transform 106ms, setup 0ms, collect 120ms, tests 19ms, environment 1ms, prepare 296ms)
```

### 8.4 Ready for demonstration?

**Ready:** no

**What remains unresolved:**

The deterministic feature tests and build pass. The required two UI screenshots, manual UI behavior check, fresh-chat prompt comparison, and independent read-only review are still outstanding. The default room crash was fixed in a third focused commit.

---

## 9. Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L6 | Fresh-chat prompt comparison was not run; no answers or scores were invented. |
| L7 | Manual UI confirmation was not completed because the local preview stayed blank in the CUA browser. |
| L8 | The separate read-only reviewer and its response were not obtained. |
| L12 | Reflection is intentionally left for the student to write in their own words. |
| E1, E2 | Required UI screenshots are missing; the preview stayed blank in the CUA browser. |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI generated, what you
     verified, and what you changed. Name at least one finding ID (V1...) and one test ID (E1...).
     Worthless: "AI helped me build the feature faster and the review was useful."
     Worth everything: "Bolt wrote explain.ts and put a fetch to the OpenAI API in App.tsx with a
     VITE_ key; I rejected that file and kept the mock (X4). The reviewer's V3, 'prompt injection
     through roomLabel', was unsupported: the label comes from a fixed list. E8 failed at first
     because the timeout was never armed; V1 was confirmed by a test that failed before the fix." -->

<!-- This section must be written by the student, in their own words, without the assistant. -->
