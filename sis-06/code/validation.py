"""Input parsing and validation for fictional event seat requests."""

from dataclasses import dataclass


@dataclass(frozen=True)
class ValidationResult:
    values: tuple[int, int, int] | None
    status: str
    message: str


def _whole_number(value: object, field: str) -> tuple[int | None, str]:
    if isinstance(value, bool):
        return None, f"{field} must be a whole number."
    try:
        parsed = int(value)
    except (ValueError, TypeError, OverflowError):
        return None, f"{field} must be a whole number."
    if isinstance(value, float) and not value.is_integer():
        return None, f"{field} must be a whole number."
    return parsed, ""


def validate_inputs(capacity: object, confirmed: object, request: object) -> ValidationResult:
    parsed = []
    for value, field in ((capacity, "Capacity"), (confirmed, "Confirmed attendees"), (request, "Requested seats")):
        number, error = _whole_number(value, field)
        if error:
            return ValidationResult(None, "ERROR", error)
        parsed.append(number)

    cap, current, seats = parsed
    if cap < 1 or cap > 500:
        return ValidationResult(None, "INVALID", "Capacity must be from 1 to 500.")
    if current < 0:
        return ValidationResult(None, "INVALID", "Confirmed attendees cannot be negative.")
    if current > cap:
        return ValidationResult(None, "INVALID", "Confirmed attendees cannot exceed capacity.")
    if seats < 1 or seats > 4:
        return ValidationResult(None, "INVALID", "Request 1 to 4 seats.")
    return ValidationResult((cap, current, seats), "OK", "")
