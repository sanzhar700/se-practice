"""Pure capacity decision; it does not reserve or store seats."""


def decide(capacity: int, confirmed: int, request: int) -> dict[str, int | str]:
    remaining = capacity - confirmed
    if request > remaining:
        return {"status": "FULL", "remaining_before": remaining, "remaining_after": remaining}
    return {"status": "ACCEPT", "remaining_before": remaining, "remaining_after": remaining - request}
