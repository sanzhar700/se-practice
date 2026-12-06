# Agent instructions

## Purpose

This project is a small, local Python room booking availability checker. It evaluates
whether one requested time interval is eligible given the current time, a blocked-room
flag, and existing bookings. It does not persist bookings or contact a real campus system.

## Architecture

- `booking.py` contains the pure `can_book` decision function.
- `test_booking.py` contains standard-library `unittest` examples for its behavior.
- `README.md` documents setup and use.

## Setup

Use Python 3. No third-party packages or installation step are required. Work from
`project/` so the test module can import `booking.py` directly.

## Safe commands

Run from `project/`:

- Tests: `python3 -m unittest -v`
- Run the module tests directly: `python3 test_booking.py`
- Example import check: `python3 -c "from booking import can_book; print(can_book(660, 720, 540, False, [(600, 660)]))"`

There is no configured linter, type checker, or build command. Do not claim one ran.

## Coding conventions

Keep the checker deterministic and side-effect free. Use descriptive snake_case names,
standard-library Python, and preserve the existing minute-since-midnight representation.
Keep changes small and explain behavior in docstrings or the README where useful.

## Test expectations

Add or update `unittest` coverage for behavior changes. Run `python3 -m unittest -v`
from `project/` after edits and inspect the complete output. Do not report a passing test
unless you ran it.

## Forbidden actions

- Never add, print, or commit secrets, credentials, tokens, or private data.
- Never deploy this project to production or connect it to a real campus system.
- Never run destructive commands or delete files outside the specific task's reviewed scope.
- Never add, remove, or change dependencies without human review and approval.

## Review gate

Do not commit, push, merge, or release changes. Present the diff and test output for human
review first. A human must approve any change before it is committed.
