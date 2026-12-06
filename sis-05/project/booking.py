def can_book(start, end, now, blocked, existing):
    """Return whether the requested interval is available under AC1–AC4."""
    if not (isinstance(start, int) and not isinstance(start, bool)):
        return False
    if not (isinstance(end, int) and not isinstance(end, bool)):
        return False
    if not (isinstance(now, int) and not isinstance(now, bool)):
        return False
    if start < 0 or start >= end or end > 1440:
        return False
    if start <= now:
        return False
    if end - start > 120:
        return False
    if blocked:
        return False
    try:
        existing_entries = iter(existing)
    except TypeError:
        return False
    for interval in existing_entries:
        if not isinstance(interval, (tuple, list)) or len(interval) != 2:
            return False
        existing_start, existing_end = interval
        if not (
            isinstance(existing_start, int) and not isinstance(existing_start, bool)
            and isinstance(existing_end, int) and not isinstance(existing_end, bool)
        ):
            return False
        if existing_start < 0 or existing_start >= existing_end or existing_end > 1440:
            return False
        if start < existing_end and existing_start < end:
            return False
    return True
