// The chain scene: the steps of the specification's diagram, with a current
// step that a timer moves and a button pauses. The step's duration is the
// `--duration-step` token, which `tokens.css` sets to 0 under
// `prefers-reduced-motion: reduce`; at 0 no timer runs and every step rests.
import { useEffect, useState } from 'react';

interface Props {
  steps: string[];
  caption?: string;
  // The step the caption speaks of, which the specification's diagram marks.
  at?: number;
  pause: string;
  resume: string;
}

// A duration token, written as `2000ms` or `2s`, in milliseconds.
function tokenMs(name: string): number {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const match = /^(\d+(?:\.\d+)?)(ms|s)$/.exec(value);
  if (!match) throw new Error(`the token ${name} reads "${value}", which is not a duration`);
  return Number(match[1]) * (match[2] === 's' ? 1000 : 1);
}

export default function Chain({ steps, caption, at, pause, resume }: Props) {
  // null until the island has read the token in the browser.
  const [duration, setDuration] = useState<number | null>(null);
  const [current, setCurrent] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const read = () => setDuration(tokenMs('--duration-step'));
    read();
    media.addEventListener('change', read);
    return () => media.removeEventListener('change', read);
  }, []);

  const moving = duration !== null && duration > 0;

  useEffect(() => {
    if (!moving) {
      setCurrent(null);
      return;
    }
    setCurrent((c) => c ?? 0);
    if (paused) return;
    const timer = window.setInterval(() => setCurrent((c) => ((c ?? 0) + 1) % steps.length), duration);
    return () => window.clearInterval(timer);
  }, [moving, paused, duration, steps.length]);

  const state = duration === null ? 'static' : !moving ? 'rest' : paused ? 'paused' : 'playing';

  return (
    <figure className="chain" data-state={state}>
      <ol className="chain-steps">
        {steps.map((step, i) => (
          <li
            key={i}
            className="chain-step"
            data-caption-at={caption && i === at ? '' : undefined}
            aria-describedby={caption && i === at ? 'chain-caption' : undefined}
            aria-current={i === current ? 'step' : undefined}
          >
            {step}
          </li>
        ))}
      </ol>
      {caption && (
        <figcaption id="chain-caption" className="chain-caption">
          {caption}
        </figcaption>
      )}
      {moving && (
        <button type="button" className="chain-toggle" onClick={() => setPaused((p) => !p)}>
          {paused ? resume : pause}
        </button>
      )}
    </figure>
  );
}
