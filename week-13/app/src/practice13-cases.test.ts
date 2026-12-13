import { describe, expect, test } from 'vitest';
import { validateAndCheckAvailability } from './validation';
import { ROOMS } from './rooms';

const base = { now: '09:00', roomBlocked: false, bookings: ROOMS[0].bookings };
const cases = [
  ['C1', '11:30', '0', false, 'invalid_time'],
  ['C2', '11:30', '120', false, 'available'],
  ['C3', '11:30', '121', false, 'too_long'],
  ['C4', '10:30', '60', false, 'overlap'],
  ['C5', '11:30', '60', true, 'room_blocked'],
  ['C6', '13:00', '60', false, 'available'],
] as const;

describe('Practice 13 C1-C7', () => {
  test.each(cases)('%s', (id, start, durationMinutes, roomBlocked, expected) => {
    const result = validateAndCheckAvailability({ ...base, start, durationMinutes, roomBlocked });
    console.log(`${id}: ${JSON.stringify(result)}`);
    expect(result.reasonCode).toBe(expected);
  });

  test('C7 bookings remain unchanged after C1-C6', () => {
    const bookings = structuredClone(ROOMS[0].bookings);
    const before = structuredClone(bookings);
    for (const [, start, durationMinutes, roomBlocked] of cases) {
      validateAndCheckAvailability({ ...base, bookings, start, durationMinutes, roomBlocked });
    }
    expect(bookings).toEqual(before);
    console.log(`C7: unchanged ${JSON.stringify(bookings)}`);
  });
});
