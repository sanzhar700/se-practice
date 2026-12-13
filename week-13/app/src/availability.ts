import type { AvailabilityReason } from './booking';
import type { Interval } from './rooms';

export type AvailabilityInput = {
  start: number;
  durationMinutes: number;
  roomBlocked: boolean;
  now: number;
  bookings: readonly Interval[];
};

export type AvailabilityResult = {
  isAvailable: boolean;
  reasonCode: AvailabilityReason;
  message: string;
};

const formatTime = (minutes: number) => {
  if (minutes === 1440) return '24:00';
  return String(Math.floor(minutes / 60)).padStart(2, '0') + ':' + String(minutes % 60).padStart(2, '0');
};

export function checkAvailability(input: AvailabilityInput): AvailabilityResult {
  const { start, durationMinutes, roomBlocked, now, bookings } = input;
  const end = start + durationMinutes;

  if (
    !Number.isInteger(start) || start < 0 || start >= 1440 ||
    !Number.isInteger(durationMinutes) || durationMinutes <= 0 ||
    !Number.isInteger(end) || end > 1440 ||
    !Number.isInteger(now) || now < 0 || now >= 1440
  ) {
    return {
      isAvailable: false,
      reasonCode: 'invalid_time',
      message: 'Enter a valid start time and a whole duration that ends by 24:00.',
    };
  }

  if (start <= now) {
    return { isAvailable: false, reasonCode: 'past_time', message: 'Choose a start time later than now.' };
  }

  if (durationMinutes > 120) {
    return {
      isAvailable: false,
      reasonCode: 'too_long',
      message: durationMinutes + ' minutes is too long: a booking can last at most 120 minutes. Choose 120 or less.',
    };
  }

  if (roomBlocked) {
    return { isAvailable: false, reasonCode: 'room_blocked', message: 'Room A-101 is blocked.' };
  }

  const overlap = bookings.find((booking) => start < booking.end && end > booking.start);
  if (overlap) {
    return {
      isAvailable: false,
      reasonCode: 'overlap',
      message: 'This request overlaps an existing booking, ' + formatTime(overlap.start) + '–' + formatTime(overlap.end) + '.',
    };
  }

  return {
    isAvailable: true,
    reasonCode: 'available',
    message: 'Room A-101 is available from ' + formatTime(start) + ' to ' + formatTime(end) + '.',
  };
}
