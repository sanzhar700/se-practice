import { useState } from 'react';
import { availabilityReason, canBook } from './booking';
import { explainAvailability, mockAdapter } from './explain';
import { ROOMS } from './rooms';

// Starter for students with no Week 06 project. The availability decision lives INSIDE this
// component on purpose: Task 1 of Practice #07 is to extract it into src/booking.ts as
// canBook({ start, end, now, blocked, bookings }) without changing what the page does.

const toMinutes = (value: string) => {
  const [h, m] = value.split(':').map(Number);
  return h * 60 + m;
};
const fmt = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

export default function App() {
  const [roomId, setRoomId] = useState('a101');
  const [now, setNow] = useState('09:00');
  const [blocked, setBlocked] = useState(false);
  const [start, setStart] = useState('11:00');
  const [end, setEnd] = useState('12:00');
  const [endOfDay, setEndOfDay] = useState(false);
  const [result, setResult] = useState<boolean | null>(null);
  const [error, setError] = useState('');
  const [explanation, setExplanation] = useState('');
  const [explaining, setExplaining] = useState(false);
  const [simulateFailure, setSimulateFailure] = useState(false);

  const room = ROOMS.find(r => r.id === roomId)!;

  function invalidateDecision() {
    setResult(null);
    setError('');
    setExplanation('');
  }

  function check() {
    setResult(null);
    setExplanation('');
    if (!start || !now || (!end && !endOfDay)) {
      setError('Fill in the current time, the start and the end.');
      return;
    }
    const s = toMinutes(start);
    const e = endOfDay ? 1440 : toMinutes(end);
    const n = toMinutes(now);
    if (!(s < e)) {
      setError('The end time must be after the start time.');
    } else {
      setError('');
    }

    const ok = canBook({ start: s, end: e, now: n, blocked, bookings: room.bookings });
    setResult(ok);
  }

  async function explain() {
    if (result === null || error) return;
    setExplaining(true);
    const s = toMinutes(start);
    const e = endOfDay ? 1440 : toMinutes(end);
    const reasonCode = availabilityReason({ start: s, end: e, now: toMinutes(now), blocked, bookings: room.bookings });
    const adapter = simulateFailure
      ? async () => { throw new Error('Simulated adapter failure'); }
      : mockAdapter;
    const response = await explainAvailability({
      roomLabel: room.name,
      start: endOfDay ? start : start,
      end: endOfDay ? '24:00' : end,
      isAvailable: result,
      reasonCode,
    }, adapter);
    setExplanation(response.explanation);
    setExplaining(false);
  }

  return (
    <main className="page">
      <h1>Smart Campus Room Availability</h1>
      <div className="row">
        <label>Room
          <select value={roomId} onChange={e => { invalidateDecision(); setRoomId(e.target.value); }}>
            {ROOMS.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
        </label>
        <label>Current time<input type="time" value={now} onChange={e => { invalidateDecision(); setNow(e.target.value); }} /></label>
        <label>Start<input type="time" value={start} onChange={e => { invalidateDecision(); setStart(e.target.value); }} /></label>
        <label>End<input type="time" value={end} disabled={endOfDay} onChange={e => { invalidateDecision(); setEnd(e.target.value); }} /></label>
        <label className="inline"><input type="checkbox" checked={endOfDay} onChange={e => { invalidateDecision(); setEndOfDay(e.target.checked); }} /> Ends at 24:00</label>
        <label className="inline"><input type="checkbox" checked={blocked} onChange={e => { invalidateDecision(); setBlocked(e.target.checked); }} /> Room blocked</label>
      </div>
      <button onClick={check}>Check availability</button>
      {error && <p className="error">{error}</p>}
      {result !== null && (
        <p className={`result ${result ? 'available' : 'unavailable'}`}>{result ? 'Available' : 'Unavailable'}</p>
      )}
      {result !== null && !error && <button onClick={explain} disabled={explaining}>{explaining ? 'Explaining…' : 'Explain availability'}</button>}
      {result !== null && !error && <label className="inline"><input type="checkbox" checked={simulateFailure} onChange={e => setSimulateFailure(e.target.checked)} /> Simulate explanation failure</label>}
      {explanation && <section aria-live="polite"><strong>Generated explanation (mock), not a booking decision</strong><p>{explanation}</p></section>}
      <h2>Existing bookings</h2>
      <ul>{room.bookings.length ? room.bookings.map((b, i) => <li key={i}>{fmt(b.start)}–{fmt(b.end)}</li>) : <li>none</li>}</ul>
    </main>
  );
}
