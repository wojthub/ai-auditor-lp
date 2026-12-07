import type { CSSProperties, ReactNode } from 'react';

/**
 * Makiety kroków osi „Jak to działa” (HP, PL i EN). Czysty HTML + CSS, bez obrazków.
 * Liczby są przykładowe (podpis „Przykład” pod makietą), etykiety odwzorowują panel aplikacji
 * (`wizard.*`, `apply.*` w ../ai-auditor/src/lib/i18n/translations.ts).
 *
 * `.jr-a` = element wjeżdżający po aktywacji kroku, `--d` = opóźnienie w ms (style w Journey.tsx).
 */

type Lang = 'pl' | 'en';

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

const M = {
  pl: {
    newAudit: 'Nowy audyt',
    credits: '3 kredyty',
    urlLabel: 'Adres strony',
    url: 'twojastrona.pl/pompa-ciepla',
    kwLabel: 'Fraza kluczowa',
    kw: 'pompa ciepła cena',
    kwAuto: 'dobrana automatycznie',
    run: 'Zrób audyt →',
    overall: 'Postęp ogólny',
    intent: 'Wykryto intencję',
    intentValue: 'pompa ciepła · koszt',
    top10: 'Skanujemy TOP 10 Google',
    ai: 'Kogo cytuje AI',
    dims: 'Analiza wymiarów',
    report: 'Generowanie raportu',
    yourCqs: 'Twój CQS',
    avgTop10: 'Średnia TOP 10',
    dimRows: [
      { name: 'BLUF', you: 4, top: 7 },
      { name: 'Gęstość informacji', you: 5, top: 7 },
      { name: 'Pokrycie Fan-Out i AIO', you: 3, top: 6 },
    ],
    you: 'Ty',
    before: 'Przed',
    after: 'Po',
    beforeText: 'Pompa ciepła z montażem sporo kosztuje.',
    afterText: 'Pompa ciepła z montażem kosztuje od 30 do 50 tys. zł, zależnie od mocy urządzenia.',
    recTitle: 'Konkretne liczby zamiast ogólników',
    copy: 'Kopiuj',
    previewLabel: 'Podgląd zmian',
    changed: 'Pompa ciepła z montażem kosztuje od 30 do 50 tys. zł, zależnie od mocy urządzenia.',
    plain: ' Cena obejmuje urządzenie, montaż i uruchomienie.',
    added: ' Do kosztu dolicz przegląd serwisowy raz w roku.',
    legendNew: 'nowe treści',
    legendChanged: 'zmienione treści',
    cqsBefore: 'CQS przed',
    cqsAfter: 'CQS po wdrożeniu',
    scaleAvg: 'średnia TOP 10',
    aboveAvg: 'Wynik powyżej średniej TOP 10',
    refresh: 'Odśwież audyt',
    refreshNote: 'po publikacji',
  },
  en: {
    newAudit: 'New audit',
    credits: '3 credits',
    urlLabel: 'Page URL',
    url: 'yoursite.com/heat-pump',
    kwLabel: 'Keyword',
    kw: 'heat pump cost',
    kwAuto: 'picked automatically',
    run: 'Run audit →',
    overall: 'Overall progress',
    intent: 'Detected intent',
    intentValue: 'heat pump · cost',
    top10: 'Scanning Google TOP 10',
    ai: 'Who AI cites',
    dims: 'Dimension analysis',
    report: 'Report generation',
    yourCqs: 'Your CQS',
    avgTop10: 'TOP 10 average',
    dimRows: [
      { name: 'BLUF', you: 4, top: 7 },
      { name: 'Information density', you: 5, top: 7 },
      { name: 'Fan-Out & AIO coverage', you: 3, top: 6 },
    ],
    you: 'You',
    before: 'Before',
    after: 'After',
    beforeText: 'Installing a heat pump is expensive.',
    afterText: 'An installed heat pump costs between $12,000 and $20,000, depending on its capacity.',
    recTitle: 'Specific figures instead of vague claims',
    copy: 'Copy',
    previewLabel: 'Change preview',
    changed: 'An installed heat pump costs between $12,000 and $20,000, depending on its capacity.',
    plain: ' The price covers the unit, installation and commissioning.',
    added: ' Add a yearly service check to the cost.',
    legendNew: 'new content',
    legendChanged: 'changed content',
    cqsBefore: 'CQS before',
    cqsAfter: 'CQS after applying',
    scaleAvg: 'TOP 10 average',
    aboveAvg: 'Score above the TOP 10 average',
    refresh: 'Refresh audit',
    refreshNote: 'after publishing',
  },
} as const;

function Check({ delay }: { delay: number }) {
  return (
    <span className="jr-check jr-a" style={d(delay)} aria-hidden>
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    </span>
  );
}

function Bar({ pct, delay, color = '#0b7983' }: { pct: number; delay: number; color?: string }) {
  return (
    <span className="jr-bar">
      <span className="jr-bar-fill" style={{ ...d(delay), width: `${pct}%`, background: color }} />
    </span>
  );
}

function Card({ children, accent }: { children: ReactNode; accent?: boolean }) {
  return <div className={accent ? 'jr-card jr-card-accent' : 'jr-card'}>{children}</div>;
}

function Step1({ lang }: { lang: Lang }) {
  const t = M[lang];
  return (
    <Card>
      <div className="jr-card-head">
        <span>{t.newAudit}</span>
        <span className="jr-pill">{t.credits}</span>
      </div>
      <div className="jr-field jr-a" style={d(100)}>
        <span className="jr-field-label">{t.urlLabel}</span>
        <span className="jr-field-value">{t.url}</span>
      </div>
      <div className="jr-field jr-a" style={d(350)}>
        <span className="jr-field-label">{t.kwLabel}<span className="jr-auto">{t.kwAuto}</span></span>
        <span className="jr-field-value">{t.kw}<span className="jr-caret" /></span>
      </div>
      <div className="jr-run jr-a" style={d(600)}>{t.run}</div>
    </Card>
  );
}

function Step2({ lang }: { lang: Lang }) {
  const t = M[lang];
  return (
    <Card>
      <div className="jr-card-head">
        <span>{t.overall}</span>
        <span className="jr-muted">72%</span>
      </div>
      <Bar pct={72} delay={100} />
      <ul className="jr-rows">
        <li>
          <Check delay={200} />
          <span className="jr-row-label">{t.intent}</span>
          <span className="jr-pill jr-a" style={d(250)}>{t.intentValue}</span>
        </li>
        <li>
          <Check delay={500} />
          <span className="jr-row-label">{t.top10}</span>
          <span className="jr-serp" aria-hidden>
            {Array.from({ length: 10 }, (_, i) => (
              <span key={i} className="jr-serp-dot jr-a" style={d(300 + i * 60)} />
            ))}
          </span>
        </li>
        <li>
          <Check delay={1000} />
          <span className="jr-row-label">{t.ai}</span>
          <span className="jr-chips">
            {['AI Overviews', 'AI Mode', 'ChatGPT'].map((c, i) => (
              <span key={c} className="jr-chip jr-a" style={d(850 + i * 90)}>{c}</span>
            ))}
          </span>
        </li>
        <li>
          <span className="jr-spin" aria-hidden />
          <span className="jr-row-label">{t.dims}</span>
          <span className="jr-row-bar">
            <Bar pct={64} delay={1100} />
            <span className="jr-muted">7/11</span>
          </span>
        </li>
        <li className="jr-row-wait">
          <span className="jr-wait" aria-hidden />
          <span className="jr-row-label">{t.report}</span>
        </li>
      </ul>
    </Card>
  );
}

function Step3({ lang }: { lang: Lang }) {
  const t = M[lang];
  return (
    <Card>
      <div className="jr-scores">
        <div>
          <span className="jr-score-label">{t.yourCqs}</span>
          <span className="jr-score jr-score-warn">58</span>
        </div>
        <div>
          <span className="jr-score-label">{t.avgTop10}</span>
          <span className="jr-score jr-score-muted">71</span>
        </div>
      </div>
      <ul className="jr-dims">
        {t.dimRows.map((row, i) => (
          <li key={row.name}>
            <span className="jr-dim-name">{row.name}</span>
            <span className="jr-dim-bar">
              <span className="jr-bar-fill" style={{ ...d(150 + i * 120), width: `${row.you * 10}%`, background: '#e07a4a' }} />
              <span className="jr-dim-mark" style={{ left: `${row.top * 10}%` }} />
            </span>
            <span className="jr-dim-val">{row.you}/10</span>
          </li>
        ))}
      </ul>
      <div className="jr-ba jr-a" style={d(600)}>
        <div className="jr-ba-row">
          <span className="jr-ba-tag jr-ba-before">{t.before}</span>
          <span className="jr-ba-text jr-strike">{t.beforeText}</span>
        </div>
        <div className="jr-ba-row">
          <span className="jr-ba-tag jr-ba-after">{t.after}</span>
          <span className="jr-ba-text">{t.afterText}</span>
        </div>
      </div>
    </Card>
  );
}

function Step4({ lang }: { lang: Lang }) {
  const t = M[lang];
  return (
    <Card>
      <div className="jr-rec jr-a" style={d(100)}>
        <span className="jr-rec-title">{t.recTitle}</span>
        <div className="jr-rec-after">
          <span className="jr-ba-tag jr-ba-after">{t.after}</span>
          <span className="jr-ba-text">{t.afterText}</span>
        </div>
        <span className="jr-copy">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden>
            <rect x="9" y="9" width="11" height="11" rx="2" />
            <path d="M5 15V6a2 2 0 0 1 2-2h9" strokeLinecap="round" />
          </svg>
          {t.copy}
        </span>
      </div>
      <span className="jr-preview-label jr-a" style={d(450)}>{t.previewLabel}</span>
      <p className="jr-doc jr-a" style={d(600)}>
        <mark className="jr-mark-changed">{t.changed}</mark>
        {t.plain}
        <mark className="jr-mark-new">{t.added}</mark>
      </p>
      <div className="jr-legend jr-a" style={d(750)}>
        <span><i className="jr-dot-new" />{t.legendNew}</span>
        <span><i className="jr-dot-changed" />{t.legendChanged}</span>
      </div>
    </Card>
  );
}

function Step5({ lang }: { lang: Lang }) {
  const t = M[lang];
  return (
    <Card accent>
      <div className="jr-scores">
        <div>
          <span className="jr-score-label">{t.cqsBefore}</span>
          <span className="jr-score jr-score-muted">58</span>
        </div>
        <span className="jr-arrow" aria-hidden>→</span>
        <div>
          <span className="jr-score-label">{t.cqsAfter}</span>
          <span className="jr-score jr-score-good jr-a" style={d(300)}>79</span>
        </div>
        <span className="jr-gain jr-a" style={d(550)}>+21</span>
      </div>
      <div className="jr-scale">
        <span className="jr-scale-track">
          <span className="jr-bar-fill" style={{ ...d(200), width: '79%', background: '#0b7983' }} />
          <span className="jr-scale-before" style={{ left: '58%' }} />
          <span className="jr-dim-mark" style={{ left: '71%' }} />
        </span>
        <span className="jr-scale-legend">
          <span>0</span>
          <span className="jr-muted">▲ 71 {t.scaleAvg}</span>
          <span>100</span>
        </span>
      </div>
      <div className="jr-above jr-a" style={d(700)}>
        <Check delay={700} />
        {t.aboveAvg}
      </div>
      <div className="jr-refresh jr-a" style={d(950)}>
        <span className="jr-refresh-btn">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h5M20 20v-5h-5M5.5 15a7 7 0 0 0 12.4 2M18.5 9A7 7 0 0 0 6.1 7" />
          </svg>
          {t.refresh}
        </span>
        <span className="jr-muted">{t.refreshNote}</span>
      </div>
    </Card>
  );
}

export const JOURNEY_MOCKUPS = [Step1, Step2, Step3, Step4, Step5];

/** Style makiet - wstawiane przez Journey.tsx. */
export const MOCK_CSS = `
        .jr-card { position: relative; background: #ffffff; border: 1px solid #dfe1e7; border-radius: 16px; padding: 22px 24px; box-shadow: 0 18px 48px -20px rgba(13,13,18,0.18), 0 2px 6px rgba(13,13,18,0.04); font-size: 13.5px; color: #36394a; max-width: 520px; margin: 0 auto; }
        .jr-card-accent { border-color: color-mix(in srgb, #e07a4a 35%, #dfe1e7); }
        .jr-card-head { display: flex; justify-content: space-between; align-items: center; font-weight: 600; color: #0d0d12; margin-bottom: 14px; }
        .jr-pill { display: inline-flex; padding: 3px 10px; border-radius: 999px; background: #eef7f8; color: #0b7983; font-size: 12px; font-weight: 600; }
        .jr-muted { color: #818898; font-size: 12.5px; font-weight: 500; }
        .jr-field { display: flex; flex-direction: column; gap: 4px; border: 1.5px solid #dfe1e7; border-radius: 10px; padding: 9px 12px; margin-bottom: 10px; }
        .jr-field-label { font-size: 11px; color: #818898; text-transform: uppercase; letter-spacing: 0.06em; font-weight: 600; }
        .jr-field-value { font-size: 14.5px; color: #0d0d12; }
        .jr-caret { display: inline-block; width: 1.5px; height: 1.05em; background: #0b7983; margin-left: 2px; vertical-align: text-bottom; animation: jr-blink 1s steps(1) infinite; }
        .jr-run { display: flex; justify-content: center; padding: 11px 16px; border-radius: 9px; background: #0b7983; color: #ffffff; font-weight: 600; font-size: 14px; margin-top: 4px; }

        .jr-bar { display: block; height: 6px; border-radius: 3px; background: #eef0f3; overflow: hidden; flex: 1; }
        .jr-bar-fill { display: block; height: 100%; border-radius: 3px; transform-origin: left; transition: transform 0.9s cubic-bezier(.2,.7,.2,1) var(--d, 0ms); }
        .jr-rows { list-style: none; margin: 16px 0 0; padding: 0; display: flex; flex-direction: column; gap: 12px; }
        .jr-rows li { display: flex; align-items: center; gap: 10px; min-height: 24px; }
        .jr-row-label { white-space: nowrap; }
        .jr-row-wait { color: #a4acb9; }
        .jr-row-bar { display: flex; align-items: center; gap: 10px; flex: 1; margin-left: auto; max-width: 160px; }
        .jr-rows .jr-pill, .jr-serp, .jr-chips { margin-left: auto; }
        .jr-check { flex: none; display: inline-flex; align-items: center; justify-content: center; width: 18px; height: 18px; border-radius: 50%; background: #16a34a; color: #ffffff; }
        .jr-spin { flex: none; width: 16px; height: 16px; margin: 1px; border-radius: 50%; border: 2px solid #d5ebed; border-top-color: #0b7983; animation: jr-spin 0.9s linear infinite; }
        .jr-wait { flex: none; width: 16px; height: 16px; margin: 1px; border-radius: 50%; border: 2px dashed #c9cdd6; }
        .jr-serp { display: inline-flex; gap: 4px; }
        .jr-serp-dot { width: 9px; height: 9px; border-radius: 2px; background: #0b7983; opacity: 0.8; }
        .jr-chips { display: inline-flex; gap: 5px; flex-wrap: wrap; justify-content: flex-end; }
        .jr-chip { padding: 2px 8px; border-radius: 6px; background: #f3f4f6; font-size: 11.5px; color: #36394a; white-space: nowrap; }

        .jr-scores { display: flex; align-items: flex-end; gap: 28px; margin-bottom: 18px; }
        .jr-scores > div { display: flex; flex-direction: column; gap: 2px; }
        .jr-score-label { font-size: 11px; color: #818898; text-transform: uppercase; letter-spacing: 0.06em; font-weight: 600; }
        .jr-score { font-size: 40px; font-weight: 800; letter-spacing: -0.04em; line-height: 1; }
        .jr-score-warn { color: #e07a4a; }
        .jr-score-muted { color: #a4acb9; }
        .jr-score-good { color: #0b7983; }
        .jr-arrow { font-size: 22px; color: #a4acb9; padding-bottom: 6px; }
        .jr-gain { margin-left: auto; align-self: center; padding: 4px 12px; border-radius: 999px; background: #e7f6ec; color: #15803d; font-weight: 700; font-size: 15px; }

        .jr-dims { list-style: none; margin: 0 0 16px; padding: 0; display: flex; flex-direction: column; gap: 10px; }
        .jr-dims li { display: grid; grid-template-columns: 150px 1fr 38px; align-items: center; gap: 10px; }
        .jr-dim-name { font-size: 12.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .jr-dim-bar { position: relative; display: block; height: 8px; border-radius: 4px; background: #eef0f3; }
        .jr-dim-bar .jr-bar-fill { position: absolute; left: 0; top: 0; }
        .jr-dim-mark { position: absolute; top: -3px; width: 2px; height: 14px; margin-left: -1px; background: #36394a; border-radius: 1px; }
        .jr-dim-val { font-size: 12px; color: #818898; text-align: right; }

        .jr-ba { border: 1px solid #eef0f3; border-radius: 10px; padding: 12px; display: flex; flex-direction: column; gap: 10px; background: #fafbfc; }
        .jr-ba-row { display: flex; gap: 10px; align-items: baseline; }
        .jr-ba-tag { flex: none; font-size: 10.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; padding: 2px 7px; border-radius: 5px; }
        .jr-ba-before { background: #fdecec; color: #b42318; }
        .jr-ba-after { background: #e7f6ec; color: #15803d; }
        .jr-ba-text { font-size: 13px; line-height: 1.5; }
        .jr-strike { color: #818898; text-decoration: line-through; text-decoration-color: #e5a3a3; }

        .jr-doc { margin: 0 0 10px; font-size: 13.5px; line-height: 1.75; color: #36394a; border-left: 2px solid #eef0f3; padding-left: 12px; }
        .jr-mark-changed { background: #fdf3c4; color: inherit; border-radius: 3px; padding: 1px 0; }
        .jr-mark-new { background: #d9f2e1; color: inherit; border-radius: 3px; padding: 1px 0; }
        .jr-legend { display: flex; gap: 16px; font-size: 12px; color: #818898; margin-bottom: 10px; }
        .jr-legend span { display: inline-flex; align-items: center; gap: 6px; }
        .jr-legend i { width: 10px; height: 10px; border-radius: 3px; display: inline-block; }
        .jr-dot-new { background: #bfe8cc; }
        .jr-dot-changed { background: #f8e38a; }

        .jr-scale { margin-bottom: 14px; }
        .jr-scale-track { position: relative; display: block; height: 10px; border-radius: 5px; background: #eef0f3; }
        .jr-scale-track .jr-bar-fill { position: absolute; left: 0; top: 0; }
        .jr-scale-before { position: absolute; top: 1px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: #ffffff; border: 2px solid #a4acb9; box-sizing: border-box; }
        .jr-scale-legend { display: flex; justify-content: space-between; margin-top: 8px; font-size: 11.5px; color: #a4acb9; }
        .jr-refresh { display: flex; align-items: center; gap: 10px; margin-top: 14px; padding-top: 14px; border-top: 1px solid #eef0f3; }
.jr-refresh-btn { display: inline-flex; align-items: center; gap: 6px; padding: 7px 12px; border-radius: 8px; border: 1.5px solid #dfe1e7; font-weight: 600; font-size: 13px; color: #0d0d12; }
.jr-rec { position: relative; border: 1px solid #eef0f3; border-radius: 10px; padding: 12px; background: #fafbfc; margin-bottom: 16px; }
.jr-rec-title { display: block; font-weight: 600; color: #0d0d12; font-size: 13px; margin-bottom: 8px; padding-right: 76px; }
.jr-rec-after { display: flex; gap: 10px; align-items: baseline; }
.jr-copy { position: absolute; top: 9px; right: 10px; display: inline-flex; align-items: center; gap: 5px; padding: 4px 9px; border-radius: 6px; border: 1px solid #dfe1e7; background: #ffffff; font-size: 12px; font-weight: 600; color: #36394a; }
.jr-preview-label { display: block; font-size: 11px; color: #818898; text-transform: uppercase; letter-spacing: 0.06em; font-weight: 600; margin-bottom: 8px; }
.jr-auto { margin-left: 8px; padding: 1px 7px; border-radius: 999px; background: #eef7f8; color: #0b7983; font-size: 10.5px; letter-spacing: 0; text-transform: none; }
.jr-above { display: flex; align-items: center; gap: 8px; font-weight: 600; color: #15803d; font-size: 13.5px; }

`;
