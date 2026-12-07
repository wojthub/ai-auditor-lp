import { revealStyle } from '@/lib/reveal';
import { APP_URL } from '@/lib/appUrl';
import JourneySteps, { type JourneyStepData } from './JourneySteps';
import { JOURNEY_MOCKUPS, MOCK_CSS } from './JourneyMockups';

/**
 * Sekcja „Jak to działa” na HP (PL i EN, od 2026-12-07; zastąpiła 3 karty `HowItWorks`).
 * Lista 5 kroków + jeden ekran panelu z makietą aktywnego kroku (logika w `JourneySteps`).
 * Kroki 01-03 (audyt) w kolorze akcentu, 04-05 (wdrożenie) pomarańczowe.
 *
 * Fakty w krokach sprawdzone z aplikacją 2026-12-07: etapy paska postępu (`wizard.*`), koszt
 * Krok 04 = klient sam nanosi poprawki z tekstów Przed i Po, podgląd zmian jako dodatek; kosztu
 * „Wdróż do treści” na LP nie podajemy (decyzja usera). Pomiar CQS po wdrożeniu (bez kredytu), „Odśwież audyt”
 * (ta sama baza: SERP, konkurenci, fan-out - `refresh.*`; kosztu odświeżenia na LP nie podajemy - decyzja usera), 3 kredyty na start.
 * Wtyczki WordPress celowo nie wymieniamy.
 */

type Lang = 'pl' | 'en';

const AUDIT = '#0b7983';
const APPLY = '#e07a4a';

const COPY: Record<Lang, {
  id: string;
  label: string;
  h2: string;
  lead: string;
  cta: string;
  ctaNote: string;
  steps: JourneyStepData[];
}> = {
  pl: {
    id: 'jak-dziala',
    label: 'Jak to działa?',
    h2: 'Audyt i wdrożenie w pięciu krokach',
    lead: 'Porównujemy Twoją stronę z Top 10 Google, wskazujemy poprawki i nanosimy je na tekst. Wynik po zmianach widzisz przed publikacją.',
    cta: 'Wygeneruj raport w 5 minut',
    ctaNote: '3 darmowe audyty na start, bez podpinania karty',
    steps: [
      {
        title: 'Adres i fraza kluczowa',
        body: 'Wklejasz link, roboczy tekst albo całą sitemapę. Frazę, przy której chcesz trafić do odpowiedzi AI, wpisujesz sam albo zostawiasz systemowi - dobierze ją automatycznie. Konto zakładasz przez Google albo e-mail.',
        meta: ['fraza wpisana lub automatyczna', '3 darmowe audyty na start'],
        caption: 'Etapy jak w panelu CitationOne.', color: AUDIT,
      },
      {
        title: 'Benchmark Top 10 i odpowiedzi AI',
        body: 'Wykrywamy intencję frazy, pobieramy 10 najwyżej ocenianych stron i sprawdzamy, kogo cytują Google, AI Mode i ChatGPT. Postęp widać na żywo.',
        meta: ['do 5 minut', 'AI Overviews, AI Mode, ChatGPT'],
        caption: 'Etapy jak w panelu CitationOne.', color: AUDIT,
      },
      {
        title: 'Raport z poprawkami Przed i Po',
        body: 'Wynik CQS na tle średniej Top 10, 11 wymiarów z sygnałami E-E-A-T i lista poprawek. Każda wskazuje konkretny akapit.',
        meta: ['11 wymiarów', 'raport online i PDF'],
        caption: 'Przykład.', color: AUDIT,
      },
      {
        title: 'Wdrażasz poprawki',
        body: 'Każda poprawka ma gotowy tekst Przed i Po, więc nanosisz ją sam w swoim CMS-ie. Całą treść z naniesionymi zmianami możesz też obejrzeć w podglądzie: nowe fragmenty na zielono, zmienione na żółto.',
        meta: ['gotowe teksty Przed i Po', 'podgląd zmian'],
        caption: 'Przykład.', color: APPLY,
      },
      {
        title: 'Wynik po wdrożeniu',
        body: 'Przed publikacją widzisz CQS poprawionej treści. Po publikacji odświeżasz audyt na tej samej bazie (SERP i konkurenci) i widzisz efekt poprawek.',
        meta: ['pomiar bez dodatkowego kredytu', 'odświeżenie audytu po publikacji'],
        caption: 'Przykład.', color: APPLY,
      },
    ],
  },
  en: {
    id: 'how-it-works',
    label: 'How it works',
    h2: 'Audit and apply in five steps',
    lead: 'We compare your page with the Google Top 10, point out the fixes and work them into your text. You see the new score before you publish.',
    cta: 'Generate a report in 5 minutes',
    ctaNote: '3 free audits to start, no card required',
    steps: [
      {
        title: 'URL and keyword',
        body: 'Paste a link, a draft or a whole sitemap. Enter the keyword you want AI answers to cite you for, or let the system pick it automatically. Sign up with Google or email.',
        meta: ['your keyword or automatic', '3 free audits to start'],
        caption: 'Same steps as in the CitationOne panel.', color: AUDIT,
      },
      {
        title: 'Top 10 and AI answers benchmark',
        body: 'We detect the search intent, fetch the 10 top-ranking pages and check whom Google, AI Mode and ChatGPT cite. You can watch the progress live.',
        meta: ['up to 5 minutes', 'AI Overviews, AI Mode, ChatGPT'],
        caption: 'Same steps as in the CitationOne panel.', color: AUDIT,
      },
      {
        title: 'Report with Before and After fixes',
        body: 'Your CQS against the Top 10 average, 11 dimensions including E-E-A-T signals and a list of fixes. Each one points to a specific paragraph.',
        meta: ['11 dimensions', 'online report and PDF'],
        caption: 'Example.', color: AUDIT,
      },
      {
        title: 'You apply the fixes',
        body: 'Every fix comes with ready Before and After text, so you make the change yourself in your CMS. You can also view the whole content with the changes applied: new passages in green, changed ones in yellow.',
        meta: ['ready Before and After text', 'change preview'],
        caption: 'Example.', color: APPLY,
      },
      {
        title: 'Score after applying',
        body: 'Before publishing, you see the CQS of the revised content. After publishing, you refresh the audit against the same baseline (SERP and competitors) and see the effect of your edits.',
        meta: ['measurement at no extra credit', 'audit refresh after publishing'],
        caption: 'Example.', color: APPLY,
      },
    ],
  },
};

/** `surface` = szare tło sekcji (podstrony „Jak to działa”, gdzie sekcje przeplatają tła). */
export default function Journey({ lang, surface = false }: { lang: Lang; surface?: boolean }) {
  const c = COPY[lang];
  const mocks = JOURNEY_MOCKUPS.map((Mock, i) => <Mock key={i} lang={lang} />);

  return (
    <section id={c.id} className={surface ? 'jr-section jr-surface' : 'jr-section'}>
      <div className="jr-wrap">
        <div className="jr-head reveal" style={revealStyle({ y: 20, duration: 0.6 })}>
          <div className="jr-label">
            <span className="jr-label-line" />
            <span>{c.label}</span>
            <span className="jr-label-line" />
          </div>
          <h2 className="jr-h2">{c.h2}</h2>
          <p className="jr-lead">{c.lead}</p>
        </div>

        <div className="reveal" style={revealStyle({ y: 24, duration: 0.6 })}>
          <JourneySteps steps={c.steps} mocks={mocks} frameUrl="app.citationone.com" />
        </div>

        <div className="jr-cta reveal" style={revealStyle({ y: 16, duration: 0.5 })}>
          <a className="btn-pop jr-cta-btn" href={`${APP_URL}/register?lang=${lang}`}>
            {c.cta}
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
          <p className="jr-cta-note">{c.ctaNote}</p>
        </div>
      </div>

      <style>{`
        .jr-section { background: #ffffff; padding: 90px 0; }
        .jr-surface { background: #f8fafb; }
        .jr-surface .jr-item[data-on] { background: #ffffff; box-shadow: 0 1px 3px rgba(13,13,18,0.05); }
        .jr-wrap { max-width: 1120px; margin: 0 auto; padding: 0 24px; }
        .jr-head { text-align: center; max-width: 620px; margin: 0 auto 56px; }
        .jr-label { display: flex; align-items: center; justify-content: center; gap: 8px; margin-bottom: 20px; font-size: 11px; font-weight: 600; color: #818898; text-transform: uppercase; letter-spacing: 0.08em; }
        .jr-label-line { width: 20px; height: 2px; background: ${AUDIT}; border-radius: 1px; }
        .jr-h2 { font-size: clamp(1.75rem, 4vw, 2.25rem); font-weight: 700; color: #0d0d12; letter-spacing: -0.03em; margin: 0 0 14px; text-wrap: balance; }
        .jr-lead { font-size: 16px; color: #666d80; line-height: 1.65; margin: 0; }

        .jr-grid { display: grid; grid-template-columns: minmax(0, 400px) minmax(0, 1fr); gap: 48px; align-items: start; }
        .jr-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
        .jr-item { position: relative; border-radius: 12px; transition: background 0.25s; }
        .jr-item[data-on] { background: #f8fafb; }
        .jr-item-btn { display: flex; align-items: baseline; gap: 16px; width: 100%; padding: 16px 18px 6px; background: none; border: none; text-align: left; cursor: pointer; font: inherit; }
        .jr-item:not([data-on]) .jr-item-btn { padding-bottom: 16px; }
        .jr-num { font-size: 22px; font-weight: 800; letter-spacing: -0.04em; color: #c9cdd6; transition: color 0.25s; min-width: 30px; }
        .jr-item[data-on] .jr-num, .jr-item-btn:hover .jr-num { color: var(--jr-c); }
        .jr-item-title { font-size: 17px; font-weight: 600; color: #666d80; letter-spacing: -0.02em; line-height: 1.3; transition: color 0.25s; }
        .jr-item[data-on] .jr-item-title, .jr-item-btn:hover .jr-item-title { color: #0d0d12; }
        .jr-item-body { display: none; padding: 0 18px 18px 64px; }
        .jr-item[data-on] .jr-item-body { display: block; }
        .jr-item-body > p { font-size: 14.5px; color: #36394a; line-height: 1.65; margin: 0 0 12px; }
        .jr-meta { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
        .jr-meta li { font-size: 12px; font-weight: 600; color: var(--jr-c); background: color-mix(in srgb, var(--jr-c) 9%, #ffffff); border-radius: 6px; padding: 3px 9px; }
        .jr-item-mock { display: none; }
        .jr-progress { position: absolute; left: 18px; right: 18px; bottom: 0; height: 2px; border-radius: 1px; overflow: hidden; }
        .jr-progress-fill { display: block; height: 100%; background: var(--jr-c); transform-origin: left; transform: scaleX(0); }
        [data-playing] .jr-progress-fill { animation: jr-progress linear forwards; }
        @keyframes jr-progress { to { transform: scaleX(1); } }

        .jr-frame { position: sticky; top: 96px; border: 1px solid #dfe1e7; border-radius: 14px; background: #ffffff; box-shadow: 0 24px 60px -28px rgba(13,13,18,0.25); overflow: hidden; }
        .jr-frame-bar { display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-bottom: 1px solid #eef0f3; background: #fafbfc; }
        .jr-frame-dots { display: inline-flex; gap: 5px; }
        .jr-frame-dots i { width: 9px; height: 9px; border-radius: 50%; background: #dfe1e7; }
        .jr-frame-url { flex: 1; font-size: 12px; color: #818898; background: #ffffff; border: 1px solid #eef0f3; border-radius: 6px; padding: 3px 10px; }
        .jr-frame-step { font-size: 12px; font-weight: 600; color: #a4acb9; font-variant-numeric: tabular-nums; }
        .jr-frame-screen { display: grid; padding: 36px 32px; background-color: #f6f8f9; background-image: radial-gradient(#e3e6eb 1px, transparent 1px); background-size: 18px 18px; }
        .jr-panel { grid-area: 1 / 1; align-self: center; opacity: 0; visibility: hidden; transition: opacity 0.35s, visibility 0s linear 0.35s; }
        .jr-panel[data-on] { opacity: 1; visibility: visible; transition: opacity 0.35s; }
        .jr-frame .jr-caption { margin: 0; padding: 10px 14px; border-top: 1px solid #eef0f3; }
        .jr-caption { font-size: 12.5px; color: #a4acb9; text-align: center; }

        .jr-cta { text-align: center; margin-top: 56px; }
        .jr-cta-btn { display: inline-flex; align-items: center; gap: 8px; padding: 15px 36px; border-radius: 8px; background: ${AUDIT}; color: #ffffff; font-weight: 700; font-size: 15px; text-decoration: none; letter-spacing: -0.01em; box-shadow: 0 4px 20px rgba(11,121,131,0.25); }
        .jr-cta-note { margin: 12px 0 0; font-size: 13px; color: #818898; }

        ${MOCK_CSS}

        /* Animacje makiet: element wjeżdża, gdy jego panel w ramce staje się aktywny. */
        .jr-a { transition: opacity 0.5s ease var(--d, 0ms), translate 0.5s ease var(--d, 0ms); }
        .jr-panel:not([data-on]) .jr-a { opacity: 0; translate: 0 8px; transition: none; }
        .jr-panel:not([data-on]) .jr-bar-fill { transform: scaleX(0); transition: none; }
        @keyframes jr-blink { 50% { opacity: 0; } }
        @keyframes jr-spin { to { transform: rotate(360deg); } }

        @media (max-width: 959px) {
          .jr-grid { grid-template-columns: 1fr; gap: 0; }
          .jr-frame { display: none; }
          .jr-list { gap: 36px; }
          .jr-item, .jr-item[data-on], .jr-surface .jr-item[data-on] { background: none; box-shadow: none; }
          .jr-item-btn, .jr-item:not([data-on]) .jr-item-btn { padding: 0 0 10px; cursor: default; }
          .jr-num, .jr-item-btn:hover .jr-num { color: var(--jr-c); }
          .jr-item-title { color: #0d0d12; font-size: 19px; }
          .jr-item-body, .jr-item[data-on] .jr-item-body { display: block; padding: 0 0 0 46px; }
          .jr-item-mock { display: block; margin-top: 20px; }
          .jr-item-mock .jr-caption { margin: 10px 0 0; }
          .jr-progress { display: none; }
        }
        @media (max-width: 640px) {
          .jr-section { padding: 56px 0; }
          .jr-item-body, .jr-item[data-on] .jr-item-body { padding-left: 0; }
          .jr-card { padding: 18px 16px; }
          .jr-dims li { grid-template-columns: 112px 1fr 34px; }
          .jr-scores { gap: 18px; }
          .jr-score { font-size: 34px; }
          .jr-rows li { flex-wrap: wrap; row-gap: 6px; }
          .jr-rows .jr-row-label { flex: 1 0 calc(100% - 28px); }
          .jr-rows li > :nth-child(3) { margin-left: 28px; justify-content: flex-start; max-width: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .jr-a, .jr-bar-fill, .jr-panel { transition: none !important; }
          .jr-caret, .jr-spin { animation: none; }
        }
      `}</style>
    </section>
  );
}
