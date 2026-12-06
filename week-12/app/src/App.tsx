import { useState } from 'react';
import { validateAndCheckAvailability } from './validation';
import { ROOMS } from './rooms';
import type { AvailabilityResult } from './availability';

export default function App() {
  const room = ROOMS[0];
  const [now, setNow] = useState('09:00');
  const [start, setStart] = useState('11:30');
  const [durationMinutes, setDurationMinutes] = useState('60');
  const [roomBlocked, setRoomBlocked] = useState(false);
  const [result, setResult] = useState<AvailabilityResult | null>(null);

  function check() {
    setResult(validateAndCheckAvailability({
      start,
      durationMinutes,
      roomBlocked,
      now,
      bookings: room.bookings,
    }));
  }

  function update<T>(setter: (value: T) => void, value: T) {
    setter(value);
    setResult(null);
  }

  return (
    <main className="page">
      <header>
        <p className="eyebrow">Smart Campus · Availability checker</p>
        <h1>Room A-101</h1>
        <p className="intro">Check a future start time and duration against the room’s fixed bookings.</p>
      </header>

      <section className="panel" aria-labelledby="request-heading">
        <h2 id="request-heading">Check a time</h2>
        <div className="form-grid">
          <label>
            Current time
            <input type="time" value={now} onChange={(event) => update(setNow, event.target.value)} />
          </label>
          <label>
            Start time
            <input type="time" value={start} onChange={(event) => update(setStart, event.target.value)} />
          </label>
          <label>
            Duration (minutes)
            <input
              type="number"
              inputMode="numeric"
              step="1"
              value={durationMinutes}
              onChange={(event) => update(setDurationMinutes, event.target.value)}
            />
          </label>
          <label className="blocked-control">
            <input
              type="checkbox"
              checked={roomBlocked}
              onChange={(event) => update(setRoomBlocked, event.target.checked)}
            />
            Room is blocked
          </label>
        </div>

        <button type="button" onClick={check}>Check availability</button>

        {result && (
          <section className={'result ' + (result.isAvailable ? 'available' : 'unavailable')} aria-live="polite">
            <h3>{result.isAvailable ? 'Available' : 'Unavailable'}</h3>
            <dl>
              <div><dt>isAvailable</dt><dd>{String(result.isAvailable)}</dd></div>
              <div><dt>reasonCode</dt><dd><code>{result.reasonCode}</code></dd></div>
            </dl>
            <p>{result.message}</p>
          </section>
        )}
      </section>

      <section className="bookings" aria-labelledby="bookings-heading">
        <div>
          <p className="eyebrow">Fixed data</p>
          <h2 id="bookings-heading">Existing bookings</h2>
        </div>
        <ul>
          {room.bookings.map((booking, index) => (
            <li key={booking.start}>
              <span className="booking-id">B{index + 1}</span>
              <span>{String(Math.floor(booking.start / 60)).padStart(2, '0')}:{String(booking.start % 60).padStart(2, '0')}–{String(Math.floor(booking.end / 60)).padStart(2, '0')}:{String(booking.end % 60).padStart(2, '0')}</span>
            </li>
          ))}
        </ul>
        <p className="note">Availability checks do not change these bookings.</p>
      </section>
    </main>
  );
}
