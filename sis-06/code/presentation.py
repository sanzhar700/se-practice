"""User-facing result formatting, separate from validation and decision logic."""


def _seats(number: int) -> str:
    return "seat" if number == 1 else "seats"


def render(result: dict[str, int | str]) -> str:
    status = result["status"]
    before = int(result["remaining_before"])
    after = int(result["remaining_after"])
    if status == "FULL":
        return f"FULL: only {before} {_seats(before)} remain."
    request = before - after
    return f"ACCEPT: {request} {_seats(request)}; {after} remain."
