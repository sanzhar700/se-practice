# Room booking availability checker

A small Python function that decides whether a requested room interval can be booked.
It uses minute counts since midnight and checks time bounds, current time, maximum
booking length, room blocking, and overlap with existing bookings.

## Requirements

Python 3. No third-party packages are required.

## Run the tests

From this directory:

```sh
python3 -m unittest -v
```

## Use the checker

Import `can_book` from `booking.py`. The arguments are the requested start and end
minutes, current minute, a blocked flag, and a sequence of existing `(start, end)`
minute pairs. The function returns `True` when the request is allowed and `False`
otherwise. See `test_booking.py` for concrete examples.
