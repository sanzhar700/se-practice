# Week 13 - Team Workflow

## Problem

Draft for the PR `fix/duration-feedback → week-13`. The related GitHub issues have not been created yet, so real issue numbers and links are pending. The 121-minute request used to show only the 120-minute cap and omitted the entered duration and next step.

## Changed files

- `week-13/app/src/availability.ts`: the `too_long` result now names the entered duration, the 120-minute limit, and a corrective action; it keeps `reasonCode: too_long`.
- `week-13/app/src/availability.test.ts`: C3 now checks the reason and full message; an additional assertion checks a 125-minute input.
- `week-13/app/src/practice13-cases.test.ts`: records and checks C1–C7, including the unchanged bookings.

## Test evidence

- Baseline: 42 tests passed across 3 files.
- Feature branch: 50 tests passed across 4 files.
- C1–C7: all seven pass on the feature branch; baseline and feature-branch reason codes match.
- `npm run build`: passed (`tsc` and Vite build).

## Risks

Only the `too_long` message changed. Duration is validated as a safe integer before this code, and React renders the message as text. No dependencies or booking data changed.

## Merge decision

**NO MERGE.** The human review gate is unmet because no reviewer is assigned at the time of this work. Do not merge until a classmate reviews and approves.
