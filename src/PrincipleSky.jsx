import { useEffect, useMemo, useState } from 'react';
import { PRINCIPLES } from './principles.js';

// The principles are stars around the globe, one constellation per section.
// The sky drifts slowly, one star at a time lights up, and its title appears
// in a single caption slot below the globe so labels never overlap.
export const HIGHLIGHT_MS = 3800;

// Deterministic placement on a ring band around the globe (percent of stage).
function placeStars(principles) {
  const count = principles.length;
  return principles.map((p, i) => {
    const angle = (i / count) * Math.PI * 2 - Math.PI / 2;
    const radius = 38 + ((i * 7) % 5) * 2.4; // 38%–47.6% of the stage
    return {
      ...p,
      x: 50 + radius * Math.cos(angle),
      y: 50 + radius * Math.sin(angle),
    };
  });
}

export default function PrincipleSky({ children }) {
  const stars = useMemo(() => placeStars(PRINCIPLES), []);
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(null); // index under hover/focus

  useEffect(() => {
    if (held !== null) return undefined;
    const id = setInterval(() => {
      setActive((i) => (i + 1) % stars.length);
    }, HIGHLIGHT_MS);
    return () => clearInterval(id);
  }, [held, stars.length]);

  const current = stars[held ?? active];
  const hold = (i) => () => {
    setHeld(i);
    setActive(i);
  };
  const release = () => setHeld(null);

  // Constellation lines join consecutive stars within a section.
  const lines = stars.slice(1).flatMap((s, i) =>
    s.section === stars[i].section ? [{ a: stars[i], b: s }] : [],
  );

  return (
    <div className="sky-wrap">
      <div className="sky-stage" data-testid="sky">
        <div className="sky">
          <svg className="constellations" viewBox="0 0 100 100" aria-hidden="true">
            {lines.map(({ a, b }) => (
              <line
                key={`${a.number}-${b.number}`}
                className={
                  'constellation-line' +
                  (current.section === a.section ? ' is-lit' : '')
                }
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
              />
            ))}
          </svg>
          {stars.map((s, i) => (
            <button
              key={s.number}
              type="button"
              className={'star' + (s === current ? ' is-active' : '')}
              style={{
                left: `${s.x}%`,
                top: `${s.y}%`,
                animationDelay: `${(-(i * 0.73) % 4).toFixed(2)}s`,
              }}
              aria-describedby={s === current ? 'principle-caption' : undefined}
              onMouseEnter={hold(i)}
              onMouseLeave={release}
              onFocus={hold(i)}
              onBlur={release}
            >
              <span className="sr-only">{s.title}</span>
            </button>
          ))}
        </div>
        <div className="sky-center">{children}</div>
      </div>
      <div className="caption" id="principle-caption" aria-live="polite">
        <p className="caption-eyebrow">
          {current.number} / {stars.length} · {current.section}
        </p>
        <p className="caption-title" data-testid="caption-title">
          {current.title}
        </p>
        <p className={'caption-detail' + (held !== null ? ' is-shown' : '')}>
          {current.explanation}
        </p>
      </div>
    </div>
  );
}
