'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

/**
 * Lista kroków + jeden ekran panelu (sekcja „Jak to działa” na HP, PL i EN).
 *
 * Desktop (>= 960 px): po lewej lista 01-05, po prawej ramka z makietą aktywnego kroku.
 * Kroki przełączają się same co `STEP_MS`, gdy sekcja jest na ekranie; pasek pod aktywnym
 * krokiem pokazuje czas do następnego. Pierwsze kliknięcie wyłącza autoodtwarzanie na stałe,
 * a przy `prefers-reduced-motion` ono nie startuje.
 *
 * Telefon: wszystkie kroki rozwinięte, każdy z własną makietą pod opisem (ramka jest ukryta).
 * Makiety przychodzą z serwera jako gotowe elementy (`mocks`), więc ten sam element
 * renderuje się w ramce i w wersji mobilnej.
 */

const STEP_MS = 6500;

export interface JourneyStepData {
  title: string;
  body: string;
  meta: string[];
  caption: string;
  color: string;
}

export default function JourneySteps({
  steps,
  mocks,
  frameUrl,
}: {
  steps: JourneyStepData[];
  mocks: ReactNode[];
  frameUrl: string;
}) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setAuto(false);
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const playing = auto && inView;

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % steps.length), STEP_MS);
    return () => window.clearTimeout(id);
  }, [playing, active, steps.length]);

  return (
    <div ref={rootRef} className="jr-grid" data-playing={playing ? '1' : undefined}>
      <ol className="jr-list">
        {steps.map((step, i) => {
          const on = i === active;
          return (
            <li key={step.title} className="jr-item" data-on={on ? '1' : undefined} style={{ '--jr-c': step.color } as CSSProperties}>
              <button
                type="button"
                className="jr-item-btn"
                aria-expanded={on}
                onClick={() => { setAuto(false); setActive(i); }}
              >
                <span className="jr-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="jr-item-title">{step.title}</span>
              </button>
              <div className="jr-item-body">
                <p>{step.body}</p>
                <ul className="jr-meta">
                  {step.meta.map((m) => <li key={m}>{m}</li>)}
                </ul>
                <div className="jr-item-mock" aria-hidden data-nosnippet="">
                  {mocks[i]}
                  <p className="jr-caption">{step.caption}</p>
                </div>
              </div>
              <span className="jr-progress" aria-hidden>
                {on && <span key={`${active}-${playing}`} className="jr-progress-fill" style={{ animationDuration: `${STEP_MS}ms` }} />}
              </span>
            </li>
          );
        })}
      </ol>

      <div className="jr-frame" aria-hidden data-nosnippet="">
        <div className="jr-frame-bar">
          <span className="jr-frame-dots"><i /><i /><i /></span>
          <span className="jr-frame-url">{frameUrl}</span>
          <span className="jr-frame-step">{String(active + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}</span>
        </div>
        <div className="jr-frame-screen">
          {mocks.map((mock, i) => (
            <div key={i} className="jr-panel" data-on={i === active ? '1' : undefined}>
              {mock}
            </div>
          ))}
        </div>
        <p className="jr-caption">{steps[active].caption}</p>
      </div>
    </div>
  );
}
