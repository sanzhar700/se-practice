import { describe, expect, test } from 'vitest';
import { availabilityReason, canBook } from './booking';
import { explainAvailability, mockAdapter } from './explain';

const available = { roomLabel: 'Fictional Room 1', start: '11:00', end: '12:00', isAvailable: true as const, reasonCode: 'available' as const };
const unavailable = { roomLabel: 'Fictional Room 1', start: '10:00', end: '11:00', isAvailable: false as const, reasonCode: 'overlap' as const };

describe('explainAvailability', () => {
  test('E1 F2: available explanation agrees with the deterministic result', async () => {
    expect(await explainAvailability(available)).toEqual({ explanation: 'Fictional Room 1 is available from 11:00 to 12:00.' });
  });
  test('E2 F2: overlap explanation preserves unavailable status', async () => {
    expect((await explainAvailability(unavailable)).explanation).toContain('overlaps another booking');
  });
  test('E3 F2: blocked room has its own deterministic reason', async () => {
    const reasonCode = availabilityReason({ start: 660, end: 720, now: 540, blocked: true, bookings: [] });
    expect(reasonCode).toBe('room_blocked');
    expect((await explainAvailability({ ...available, isAvailable: false, reasonCode })).explanation).toContain('room is blocked');
  });
  test('E4 F3: invalid time reason is rejected as a contradictory result', async () => {
    const input = { ...available, start: '12:00', end: '11:00', isAvailable: false, reasonCode: 'invalid_time' as const };
    expect(availabilityReason({ start: 720, end: 660, now: 540, blocked: false, bookings: [] })).toBe('invalid_time');
    await expect(explainAvailability(input)).resolves.toHaveProperty('explanation', 'The requested time for Fictional Room 1 is invalid.');
  });
  test('E5 F3: past time maps to the past_time reason', async () => {
    const reasonCode = availabilityReason({ start: 500, end: 550, now: 540, blocked: false, bookings: [] });
    expect(reasonCode).toBe('past_time');
    expect((await explainAvailability({ ...available, isAvailable: false, reasonCode })).explanation).toContain('already passed');
  });
  test('E6 F3: empty room label is rejected', async () => {
    await expect(explainAvailability({ ...available, roomLabel: '   ' })).rejects.toThrow('roomLabel');
  });
  test('E7 F3: room label longer than 60 characters is rejected', async () => {
    await expect(explainAvailability({ ...available, roomLabel: 'x'.repeat(61) })).rejects.toThrow('roomLabel');
  });
  test('V2 F3: 24:00 is valid only as an end time', async () => {
    await expect(explainAvailability({ ...available, start: '24:00' })).rejects.toThrow('start and end');
    await expect(explainAvailability({ ...available, start: '23:00', end: '24:00' })).resolves.toHaveProperty('explanation', 'Fictional Room 1 is available from 23:00 to 24:00.');
  });
  test('V1 F2: an available result cannot describe an invalid time range', async () => {
    await expect(explainAvailability({ ...available, start: '12:00', end: '11:00' })).rejects.toThrow('reasonCode contradicts');
  });
  test('E8 F4: a never-resolving adapter times out into the fallback', async () => {
    const never = () => new Promise<never>(() => {});
    await expect(explainAvailability(available, never, 5)).resolves.toEqual({ explanation: 'Fictional Room 1 is available from 11:00 to 12:00.' });
  });
  test('E9 F4: an adapter failure or contradicting answer returns the fallback', async () => {
    const failed = await explainAvailability(available, async () => { throw new Error('offline'); });
    const invented = await explainAvailability(available, async () => ({ explanation: 'Fictional Room 1 is available at 15:00.' }));
    expect(failed).toEqual(invented);
    expect(failed).toEqual(await mockAdapter(available));
  });
  test('E9 F2: invalid output cannot override the deterministic booking decision', async () => {
    const result = await explainAvailability(unavailable, async () => ({ explanation: 'Available, you can book it.' }));
    expect(result.explanation).toContain('unavailable');
    expect(canBook({ start: 600, end: 660, now: 540, blocked: false, bookings: [{ start: 600, end: 660 }] })).toBe(false);
  });
});
