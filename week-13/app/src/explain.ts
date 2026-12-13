import type { AvailabilityReason } from './booking';

export type ExplanationInput = {
  roomLabel: string;
  start: string;
  end: string;
  isAvailable: boolean;
  reasonCode: AvailabilityReason;
};

export type ExplanationOutput = { explanation: string };
export type ExplanationAdapter = (input: ExplanationInput) => Promise<ExplanationOutput> | ExplanationOutput;

export const SYSTEM_INSTRUCTION =
  'Explain only the supplied deterministic result in one short sentence. Do not add bookings, facts, or times. Never change availability.';

const reasonCodes: AvailabilityReason[] = ['invalid_time', 'past_time', 'too_long', 'room_blocked', 'overlap', 'available'];
const validStartTime = (value: string) => /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value);
const validEndTime = (value: string) => validStartTime(value) || value === '24:00';

function expected(input: ExplanationInput): string {
  const room = input.roomLabel.trim();
  switch (input.reasonCode) {
    case 'available': return `${room} is available from ${input.start} to ${input.end}.`;
    case 'invalid_time': return `The requested time for ${room} is invalid.`;
    case 'past_time': return `The requested start time for ${room} has already passed.`;
    case 'too_long': return `The requested time for ${room} exceeds the 120-minute limit.`;
    case 'room_blocked': return `${room} is unavailable because the room is blocked.`;
    case 'overlap': return `${room} is unavailable because the requested time overlaps another booking.`;
  }
}

function validateInput(input: ExplanationInput): void {
  if (!input || typeof input !== 'object') throw new TypeError('Input must be an object');
  if (typeof input.roomLabel !== 'string' || input.roomLabel.trim().length < 1 || input.roomLabel.trim().length > 60 || /[\r\n]/.test(input.roomLabel)) throw new TypeError('roomLabel must be 1–60 trimmed characters');
  if (typeof input.start !== 'string' || !validStartTime(input.start) || typeof input.end !== 'string' || !validEndTime(input.end)) throw new TypeError('start and end must be HH:MM');
  if (typeof input.isAvailable !== 'boolean' || !reasonCodes.includes(input.reasonCode)) throw new TypeError('Invalid availability result');
  if (input.isAvailable !== (input.reasonCode === 'available')) throw new TypeError('reasonCode contradicts isAvailable');
  const startMinutes = Number(input.start.slice(0, 2)) * 60 + Number(input.start.slice(3));
  const endMinutes = input.end === '24:00' ? 1440 : Number(input.end.slice(0, 2)) * 60 + Number(input.end.slice(3));
  const invalidRange = startMinutes >= endMinutes;
  if ((input.reasonCode === 'invalid_time') !== invalidRange) throw new TypeError('reasonCode contradicts the requested time range');
  if ((input.reasonCode === 'too_long') !== (endMinutes - startMinutes > 120)) throw new TypeError('reasonCode contradicts the requested duration');
}

function validOutput(output: unknown, input: ExplanationInput): output is ExplanationOutput {
  if (!output || typeof output !== 'object' || !('explanation' in output)) return false;
  const text = (output as ExplanationOutput).explanation;
  if (typeof text !== 'string' || text.trim().length === 0 || text.length > 280) return false;
  const sentences = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? [];
  if (sentences.length > 2) return false;
  // The mock contract accepts only the deterministic sentence for this structured result.
  return text === expected(input);
}

export const mockAdapter: ExplanationAdapter = async (input) => ({ explanation: expected(input) });

export async function explainAvailability(
  input: ExplanationInput,
  adapter: ExplanationAdapter = mockAdapter,
  timeoutMs = 1000,
): Promise<ExplanationOutput> {
  validateInput(input);
  if (typeof adapter !== 'function' || !Number.isFinite(timeoutMs) || timeoutMs <= 0) throw new TypeError('Invalid adapter or timeout');
  const fallback = { explanation: expected(input) };
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const result = await Promise.race([
      Promise.resolve().then(() => adapter(input)),
      new Promise<never>((_, reject) => { timer = setTimeout(() => reject(new Error('Explanation timed out')), timeoutMs); }),
    ]);
    return validOutput(result, input) ? result : fallback;
  } catch {
    return fallback;
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}
