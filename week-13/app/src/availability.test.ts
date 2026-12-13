import { describe, expect, test } from 'vitest';
import { validateAndCheckAvailability } from './validation';
import { ROOMS } from './rooms';

const base = {
  now: '09:00',
  roomBlocked: false,
  bookings: ROOMS[0].bookings,
};

describe('Practice 12 contract cases', () => {
  test('T1: available interval', () => {
    expect(validateAndCheckAvailability({ ...base, start: '11:30', durationMinutes: '60' }))
      .toMatchObject({ isAvailable: true, reasonCode: 'available' });
  });

  test('T2: overlap with B1', () => {
    expect(validateAndCheckAvailability({ ...base, start: '10:30', durationMinutes: '60' }))
      .toMatchObject({ isAvailable: false, reasonCode: 'overlap' });
  });

  test('T3: blocked room', () => {
    expect(validateAndCheckAvailability({ ...base, start: '11:30', durationMinutes: '60', roomBlocked: true }))
      .toMatchObject({ isAvailable: false, reasonCode: 'room_blocked' });
  });

  test('T4: zero duration is invalid_time', () => {
    expect(validateAndCheckAvailability({ ...base, start: '11:30', durationMinutes: '0' }))
      .toMatchObject({ isAvailable: false, reasonCode: 'invalid_time' });
  });

  test('C3: 121 minutes is too_long and explains the 120-minute limit', () => {
    expect(validateAndCheckAvailability({ ...base, start: '11:30', durationMinutes: '121' }))
      .toMatchObject({
        isAvailable: false,
        reasonCode: 'too_long',
        message: '121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less.',
      });
  });

  test('duration feedback repeats the duration entered above the limit', () => {
    expect(validateAndCheckAvailability({ ...base, start: '11:30', durationMinutes: '125' }).message)
      .toBe('125 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less.');
  });

  test('T6: past start time', () => {
    expect(validateAndCheckAvailability({ ...base, start: '08:00', durationMinutes: '30' }))
      .toMatchObject({ isAvailable: false, reasonCode: 'past_time' });
  });

  test('T7: endpoint touching B2 is available', () => {
    expect(validateAndCheckAvailability({ ...base, start: '13:00', durationMinutes: '60' }))
      .toMatchObject({ isAvailable: true, reasonCode: 'available' });
  });

  test('T8: checking does not mutate bookings', () => {
    const bookings = structuredClone(ROOMS[0].bookings);
    const before = structuredClone(bookings);
    validateAndCheckAvailability({ ...base, bookings, start: '11:30', durationMinutes: '60' });
    expect(bookings).toEqual(before);
  });

  test('non-whole duration is invalid_time', () => {
    expect(validateAndCheckAvailability({ ...base, start: '11:30', durationMinutes: '1.5' }))
      .toMatchObject({ isAvailable: false, reasonCode: 'invalid_time' });
  });

  test('request ending after 24:00 is invalid_time', () => {
    expect(validateAndCheckAvailability({ ...base, start: '23:30', durationMinutes: '60' }))
      .toMatchObject({ isAvailable: false, reasonCode: 'invalid_time' });
  });
});
