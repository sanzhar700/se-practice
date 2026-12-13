"""CLI entry point for Event Seat Checker."""

import argparse

from logic import decide
from presentation import render
from validation import validate_inputs


def check(capacity: object, confirmed: object, request: object) -> str:
    validated = validate_inputs(capacity, confirmed, request)
    if validated.status != "OK":
        return f"{validated.status}: {validated.message}"
    cap, current, seats = validated.values
    return render(decide(cap, current, seats))


def main() -> int:
    parser = argparse.ArgumentParser(description="Check a fictional event seat request.")
    parser.add_argument("--capacity", required=True, help="event capacity (1-500)")
    parser.add_argument("--confirmed", required=True, help="current confirmed attendees")
    parser.add_argument("--request", required=True, help="requested seats (1-4)")
    args = parser.parse_args()
    result = check(args.capacity, args.confirmed, args.request)
    print(result)
    return 0 if result.startswith("ACCEPT:") else 1


if __name__ == "__main__":
    raise SystemExit(main())
