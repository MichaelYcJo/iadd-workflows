// One commit: the three states of an inspection as buttons, read from the
// specification's names row, beside an illustrative branch whose commits
// and verdict line follow the state chosen. Exactly one button is pressed,
// and only the verdict line is announced when the state changes. Without
// script the page shows the first state.
import { useState } from 'react';
import type { State } from '../lib/spec';
import type { Commit } from '../i18n/ui';

interface Props {
  states: State[];
  copy: Commit;
}

// The colour each state is drawn in, in the states' order: cleared, lapsed,
// not cleared. Each chip and the verdict line also write the state.
const looks = ['cleared', 'lapsed', 'not'] as const;

function Mark({ look }: { look: (typeof looks)[number] }) {
  const path = { cleared: 'M2.5 6.3l2.4 2.4 4.6-5', lapsed: 'M3 3l6 6M9 3l-6 6', not: 'M6 2.8v4M6 9.2v.1' }[look];
  return (
    <span className="ic" aria-hidden="true">
      <svg viewBox="0 0 12 12">
        <path d={path} />
      </svg>
    </span>
  );
}

export default function OneCommit({ states, copy }: Props) {
  const [at, setAt] = useState(0);
  const look = looks[at] ?? looks[0];
  const verdict = copy.verdicts[at];

  return (
    <>
      <div className="states" role="group" aria-label={copy.statesLabel}>
        {states.map((s, i) => (
          <button
            key={s.name}
            type="button"
            className="sbtn"
            data-s={looks[i]}
            aria-pressed={i === at}
            onClick={() => setAt(i)}
          >
            <i aria-hidden="true" />
            <b>{s.name}</b>
            <span className="def">{s.definition}</span>
          </button>
        ))}
      </div>
      <div className="graph" data-state={look}>
        <div className="graph-top">
          <span>{copy.branch}</span>
          <span className="r">{copy.note}</span>
        </div>
        <ol className="commits">
          {copy.commits.map((c) => {
            const chip = c.chips[at];
            if (!chip) return null;
            const kind = [c.inspected && 'insp', chip.tone === 'bad' && 'bad'].filter(Boolean).join(' ');
            return (
              <li key={c.sha} className={kind ? `cm ${kind}` : 'cm'}>
                <i className="nd" aria-hidden="true" />
                <span className="sha">{c.sha}</span>
                <span className="msg">
                  {c.message}
                  <small>{c.path}</small>
                </span>
                <span className={chip.tone ? `chip ${chip.tone}` : 'chip'}>{chip.text}</span>
              </li>
            );
          })}
        </ol>
        <div className="verdict" aria-live="polite">
          <Mark look={look} />
          <div>
            <b>{verdict?.title}</b>
            <span>{verdict?.line}</span>
          </div>
          <span className="gate">{verdict?.gate}</span>
        </div>
      </div>
    </>
  );
}
