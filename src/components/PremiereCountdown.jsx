import { useEffect, useState } from 'react';

const units = [
  ['Dias', 86400],
  ['Horas', 3600, 24],
  ['Minutos', 60, 60],
  ['Segundos', 1, 60],
];

export function PremiereCountdown({ startsAt }) {
  const deadline = Date.parse(startsAt);
  const [now, setNow] = useState(Date.now);
  const [turns, setTurns] = useState(0);
  const scheduled = Number.isFinite(deadline);
  const remaining = scheduled ? Math.max(0, Math.ceil((deadline - now) / 1000)) : null;

  const finished = remaining === 0;

  useEffect(() => {
    if (!scheduled || finished) return;
    const tick = () => setNow(Date.now());
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, [scheduled, finished]);

  return <div className="premiere-countdown">
    <button className="hourglass-button" type="button" aria-label="Girar ampulheta"
      onClick={() => setTurns((count) => count + 1)}>
      <span className="hourglass" aria-hidden="true" style={{ '--turns': turns }}>
        <span className="hourglass-glass">
          <span className="hourglass-sand" />
        </span>
      </span>
    </button>
    <div className="countdown-copy">
      <dl className="countdown-clock" role="timer" aria-label="Tempo até a estreia">
        {units.map(([label, seconds, cycle]) => {
          const value = Math.floor(remaining / seconds);
          return <div key={label}>
            <dt>{label}</dt>
            <dd>{scheduled ? String(cycle ? value % cycle : value).padStart(2, '0') : '–'}</dd>
          </div>;
        })}
      </dl>
      <p className="countdown-status" role="status">
        {!scheduled && 'A contagem começa quando a data e o horário forem confirmados.'}
        {finished && 'Chegou a hora da estreia.'}
      </p>
    </div>
  </div>;
}
