// How it works: the person's lane, the orchestrator's lane, the stations as
// tabs, the records each station leaves, and a window onto the run at the
// selected station. The run is illustrative.
//
// The stations follow the tabs pattern: the tablist holds the tabs alone,
// the arrow keys, Home and End select a station and move the focus with it,
// and Tab moves from the selected tab into its panel. While the island plays,
// the selected tab's bar fills over `--duration-step`, and the next station
// is selected when it ends. It plays only while at least 30% of the window is
// in view, the pointer is over neither the rail nor the window, and the focus
// is inside neither. Choosing a station stops it; the button under the window
// pauses and resumes it. Under `prefers-reduced-motion: reduce` it does not
// play, the button is not drawn and the bar does not fill. Without script
// the page shows the first station and its panel.
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import type { Kind } from '../content/page';
import type { How, MiniPr, PanelLine, Piece } from '../i18n/ui';

interface Props {
  copy: How;
  kinds: Kind[];
}

// The name of the keyframes in `site.css` that fill the selected tab's bar.
const fill = 'step-fill';

const reduceQuery = '(prefers-reduced-motion: reduce)';

function renderPiece(p: Piece, key: number): ReactNode {
  if (typeof p === 'string') return p;
  if ('chip' in p) {
    return (
      <span key={key} className={p.tone ? `chip ${p.tone}` : 'chip'}>
        {p.chip}
      </span>
    );
  }
  if ('mark' in p) {
    return (
      <span key={key}>
        <span className={p.tone ? `c-${p.tone}` : undefined} aria-hidden="true">
          {p.mark}
        </span>
        {p.says && <span className="visually-hidden">{p.says}</span>}
      </span>
    );
  }
  return (
    <span key={key} className={`c-${p.tone}`}>
      {p.text}
    </span>
  );
}

function Lines({ lines, from = 0 }: { lines: PanelLine[]; from?: number }) {
  return (
    <>
      {lines.map((line, n) => (
        <div key={n} className="l" style={{ '--i': from + n } as CSSProperties}>
          {line.length > 0 ? line.map(renderPiece) : ' '}
        </div>
      ))}
    </>
  );
}

function Tick() {
  return (
    <span className="tick" aria-hidden="true">
      <svg viewBox="0 0 12 12">
        <path d="M2.5 6.3l2.4 2.4 4.6-5" />
      </svg>
    </span>
  );
}

function Pr({ pr }: { pr: MiniPr }) {
  return (
    <div className="prmini l" style={{ '--i': 0 } as CSSProperties}>
      <div className="t">
        {pr.title} <span className="c-dim">{pr.number}</span>
      </div>
      <div className="prmini-sub">{pr.sub}</div>
      <div className="checks">
        {pr.checks.map((k) => (
          <div key={k.name} className={k.key ? 'ck key' : 'ck'}>
            <Tick />
            {k.name}
            <span className="r">{k.state}</span>
          </div>
        ))}
      </div>
      <div className="merge">
        <span className="mbtn still">{pr.merge}</span>
        <span className="mine">{pr.mine}</span>
      </div>
    </div>
  );
}

function Arrow({ up }: { up: boolean }) {
  return (
    <svg viewBox="0 0 10 18">
      <path d={up ? 'M5 17V2M1.5 5.5L5 2l3.5 3.5' : 'M5 1v15M1.5 12.5L5 16l3.5-3.5'} />
    </svg>
  );
}

export default function HowItWorks({ copy, kinds }: Props) {
  const count = copy.stations.length;
  const [selected, setSelected] = useState(0);
  // Each selection restarts the selected panel's lines.
  const [run, setRun] = useState(0);
  const [auto, setAuto] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [reduce, setReduce] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState({ rail: false, window: false });
  const [focus, setFocus] = useState({ rail: false, window: false });
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const windowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    const query = matchMedia(reduceQuery);
    setReduce(query.matches);
    const changed = () => setReduce(query.matches);
    query.addEventListener('change', changed);
    return () => query.removeEventListener('change', changed);
  }, []);

  useEffect(() => {
    const el = windowRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting && entry.intersectionRatio >= 0.3),
      { threshold: [0, 0.3] },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const select = (n: number) => {
    setSelected(n);
    setRun((r) => r + 1);
  };

  const choose = (n: number, moveFocus: boolean) => {
    setAuto(false);
    select(n);
    if (moveFocus) tabs.current[n]?.focus();
  };

  const onKey = (e: KeyboardEvent, k: number) => {
    const to: Record<string, number> = {
      ArrowLeft: (k - 1 + count) % count,
      ArrowUp: (k - 1 + count) % count,
      ArrowRight: (k + 1) % count,
      ArrowDown: (k + 1) % count,
      Home: 0,
      End: count - 1,
    };
    if (!(e.key in to)) return;
    e.preventDefault();
    choose(to[e.key], true);
  };

  // React's focus and blur bubble, so focus moving inside a part blurs it and
  // focuses it again, and the part ends focused.
  const focusOf = (part: 'rail' | 'window', inside: boolean) => () => {
    setFocus((f) => (f[part] === inside ? f : { ...f, [part]: inside }));
  };

  const playing = mounted && auto && !reduce;
  const running = playing && visible && !hover.rail && !hover.window && !focus.rail && !focus.window;
  const kind = kinds[selected];
  const panel = copy.panels[selected];
  const railClass = ['how-rail', playing && 'playing', playing && !running && 'paused'].filter(Boolean).join(' ');

  return (
    <div className="how">
      <div
        className={railClass}
        onPointerEnter={() => setHover((h) => ({ ...h, rail: true }))}
        onPointerLeave={() => setHover((h) => ({ ...h, rail: false }))}
        onFocus={focusOf('rail', true)}
        onBlur={focusOf('rail', false)}
      >
        <div className="lane-you">
          <span className="ynode first" aria-hidden="true">
            {copy.youFirst}
          </span>
          <p className="stepin">{copy.youLine}</p>
          <span className="ynode last" aria-hidden="true">
            {copy.youLast}
          </span>
        </div>
        <p className="lane-orch">
          <b>{copy.orchName}</b>
          <span>{copy.orchLine}</span>
        </p>
        <div className="tabs" role="tablist" aria-label={copy.railLabel}>
          {copy.stations.map((s, k) => {
            const on = k === selected;
            return (
              <button
                key={k}
                ref={(el) => {
                  tabs.current[k] = el;
                }}
                type="button"
                role="tab"
                id={`how-tab-${k}`}
                className={`card ${kinds[k]}`}
                aria-selected={on}
                aria-controls={`how-panel-${k}`}
                aria-labelledby={`how-title-${k}`}
                aria-describedby={`how-role-${k} how-line-${k}`}
                tabIndex={on ? 0 : -1}
                onClick={() => choose(k, false)}
                onKeyDown={(e) => onKey(e, k)}
                onAnimationEnd={(e) => {
                  if (e.animationName === fill && on && playing) select((k + 1) % count);
                }}
              >
                <span className="role" id={`how-role-${k}`}>
                  {s.role}
                </span>
                <span className="title" id={`how-title-${k}`}>
                  {typeof s.title === 'string' ? (
                    s.title
                  ) : (
                    <>
                      <span aria-hidden="true">{`${s.title[0]} ⇄ ${s.title[1]}`}</span>
                      <span className="visually-hidden">{`${s.title[0]}${copy.and}${s.title[1]}`}</span>
                    </>
                  )}
                </span>
                <span className="line" id={`how-line-${k}`}>
                  {s.line}
                </span>
                <span className="rec-inline" aria-hidden="true">
                  {s.record}
                </span>
                <i className="bar" aria-hidden="true"></i>
              </button>
            );
          })}
        </div>
        <div className="io-row" aria-hidden="true">
          {copy.stations.map((s, k) => (
            <div key={k} className={k === selected ? 'io sel' : 'io'}>
              {s.io.map((d) => (
                <span key={d}>
                  <Arrow up={d !== 'writes'} />
                  {copy.io[d]}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="rec-row" aria-hidden="true">
          {copy.stations.map((s, k) => (
            <div key={k} className={k === selected ? 'rec sel' : 'rec'}>
              {s.record}
            </div>
          ))}
        </div>
      </div>
      <div className="rail-cap">
        <span>
          <b>{copy.recordsName}</b>
          {copy.recordsLine}
        </span>
        <span className="legend">
          <span>
            <i className="you" aria-hidden="true"></i>
            {copy.legend.you}
          </span>
          <span>
            <i className="ai" aria-hidden="true"></i>
            {copy.legend.ai}
          </span>
          <span>
            <i className="script" aria-hidden="true"></i>
            {copy.legend.script}
          </span>
        </span>
      </div>

      <div
        className="window"
        ref={windowRef}
        onPointerEnter={() => setHover((h) => ({ ...h, window: true }))}
        onPointerLeave={() => setHover((h) => ({ ...h, window: false }))}
        onFocus={focusOf('window', true)}
        onBlur={focusOf('window', false)}
      >
        <div className="win-top">
          <span className="dots" aria-hidden="true">
            <i></i>
            <i></i>
            <i></i>
          </span>
          <span className="path">{panel.path}</span>
          <span className="branch">{copy.branch}</span>
        </div>
        <aside className="side" aria-hidden="true">
          <div className="ph">{copy.recordsName}</div>
          {copy.side.map((f) => (
            <div
              key={f.name}
              className={['f', f.at === 0 && 'you', f.at === selected && 'on', f.at < selected && 'was'].filter(Boolean).join(' ')}
            >
              {f.name} <span className="new">{f.at === 0 ? copy.sideYou : copy.sideNew}</span>
            </div>
          ))}
        </aside>
        <div className="main">
          <div className={`ctx ${kind}`}>
            <span className="who">{panel.who}</span>
            {panel.reads.length > 0 && (
              <span className="kv">
                <i>{copy.ctxReads}</i>
                {panel.reads.map((r) => (
                  <span key={r} className="chip">
                    {r}
                  </span>
                ))}
              </span>
            )}
            <span className="kv">
              <i>{copy.ctxWrites}</i>
              {panel.writes.map((w) => (
                <span key={w} className="chip">
                  {w}
                </span>
              ))}
            </span>
          </div>
          <div className="panes">
            {copy.panels.map((p, k) => (
              <div
                key={k}
                className="pane"
                role="tabpanel"
                id={`how-panel-${k}`}
                aria-labelledby={`how-title-${k}`}
                tabIndex={0}
                hidden={k !== selected}
              >
                {k === selected && (
                  <div key={run} className="pane-lines">
                    {p.pr && <Pr pr={p.pr} />}
                    <Lines lines={p.lines} from={p.pr ? 3 : 0} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="caption">
        <b>{copy.captionLead}</b>
        {copy.caption}
        {mounted && !reduce && (
          <button type="button" className="how-play" onClick={() => setAuto((a) => !a)}>
            {auto ? copy.pause : copy.play}
          </button>
        )}
      </p>
    </div>
  );
}
