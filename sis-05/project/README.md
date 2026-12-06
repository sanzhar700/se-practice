# Room booking availability checker

A small Python function that decides whether a requested room interval is eligible.
It uses minute counts since midnight; it does not persist bookings or contact a real campus system.

## Requirements and setup

Python 3. No third-party packages or installation step are required.

## Eligibility rules

`can_book(start, end, now, blocked, existing)` returns a boolean. In the current implementation:

- `start`, `end`, and `now` must be integers; booleans are rejected even though Python treats them as integers.
- The requested interval must satisfy `0 <= start < end <= 1440`.
- `start` must be later than `now`, and the requested length may not exceed 120 minutes.
- A truthy `blocked` value rejects the request.
- Existing bookings are treated as minute intervals. An overlap is rejected when
  `start < existing_end and existing_start < end`; intervals that only touch are allowed.

The implementation does not validate the shape, types, or bounds of entries in `existing`.
A malformed entry can raise an exception, and an invalid reversed or out-of-day entry can be
ignored by the overlap check. Do not pass untrusted booking records without validating them first.

## Run the tests

From this directory:

```sh
python3 -m unittest -v
```

## Use the checker

Import `can_book` from `booking.py`. The arguments are the requested start and end minutes,
current minute, a blocked flag, and a sequence of existing `(start, end)` minute pairs. See
`test_booking.py` for concrete examples.
