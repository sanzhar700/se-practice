import type { AvailabilityResult } from './availability';
import { checkAvailability } from './availability';
import type { Interval } from './rooms';

export type RawAvailabilityInput = {
  start: string;
  durationMinutes: string;
  roomBlocked: boolean;
  now: string;
  bookings: readonly Interval[];
};

const parseTime = (value: string): number | null => {
  if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value)) return null;
  const [hours, minutes] = value.split(':').map(Number);
  return hours * 60 + minutes;
};

const invalidTime: AvailabilityResult = {
  isAvailable: false,
  reasonCode: 'invalid_time',
  message: 'Enter a valid start time and a whole duration that ends by 24:00.',
};

export function validateAndCheckAvailability(input: RawAvailabilityInput): AvailabilityResult {
  const start = parseTime(input.start);
  const now = parseTime(input.now);
  if (start === null || now === null || !/^\d+$/.test(input.durationMinutes)) return invalidTime;

  const durationMinutes = Number(input.durationMinutes);
  if (!Number.isSafeInteger(durationMinutes) || durationMinutes <= 0 || start + durationMinutes > 1440) {
    return invalidTime;
  }

  return checkAvailability({
    start,
    durationMinutes,
    roomBlocked: input.roomBlocked,
    now,
    bookings: input.bookings,
  });
}
