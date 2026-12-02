import type { CaseStudyData } from './case-study-types';
import { SHOW_CASE_STUDY_DRAFTS } from './case-study-types';

/**
 * Case study PL. Nowy wpis = obiekt tutaj + lustro w case-studies-en.ts + para slugow
 * w CASE_STUDY_SLUG_PAIRS (case-study-types.ts). Grafiki: public/case-studies/.
 *
 * Wpis `przyklad` to SZABLON z placeholderami w nawiasach kwadratowych - widoczny tylko
 * w `npm run dev`. Pierwszy prawdziwy wpis buduj przez skopiowanie go i podmiane tresci.
 */
export const CASE_STUDIES_PL: Record<string, CaseStudyData> = {
  przyklad: {
    slug: 'przyklad',
    draft: true,
    published: '2026-12-01',

    client: '[Nazwa klienta]',
    clientUrl: 'https://example.com',

    title: '[Klient]: +[X]% cytowań w AI Overviews w [N] tygodni - case study',
    description: '[Jedno-dwa zdania: kim jest klient, co zrobił w CitationOne i jaki wynik osiągnął w jakim czasie. 140-160 znaków.]',
    heading: 'Jak [klient] zwiększył liczbę cytowań w AI Overviews o [X]%',
    lead: '[2-3 zdania: kto, z jakim problemem, co zmienił i jaki był efekt. Najważniejsza liczba w pierwszym zdaniu.]',
    kpis: [
      { value: '+[X]%', label: 'cytowań w AI Overviews' },
      { value: '[A] → [B]', label: 'średni wynik CQS' },
      { value: '[N] stron', label: 'objętych audytem' },
    ],
    facts: [
      { label: 'Branża', value: '[np. e-commerce, wyposażenie wnętrz]' },
      { label: 'Zakres', value: '[np. 40 artykułów poradnikowych]' },
      { label: 'Okres', value: '[np. sierpień - listopad 2026]' },
      { label: 'Funkcje', value: '[np. Audyt masowy, Wdrożenie w treść, wtyczka WordPress]' },
    ],

    challengeHeading: 'Punkt wyjścia: [problem w jednym zdaniu]',
    challenge: [
      '[Akapit 1: sytuacja klienta przed wdrożeniem - ruch, pozycje, obecność w odpowiedziach AI.]',
      '[Akapit 2: co konkretnie nie działało i dlaczego to był problem biznesowy.]',
    ],

    approachHeading: 'Jak wyglądało wdrożenie',
    approach: [
      { title: '[Krok 1, np. Audyt masowy z sitemapy]', desc: '[Co zrobili i co z tego wynikło.]' },
      { title: '[Krok 2, np. Priorytety z rekomendacji]', desc: '[Które wymiary poprawiali najpierw i dlaczego.]' },
      { title: '[Krok 3, np. Wdrożenie w treść]', desc: '[Jak wprowadzili zmiany i ile to trwało.]' },
      { title: '[Krok 4, np. Ponowny audyt]', desc: '[Jak zmierzyli efekt.]' },
    ],

    resultsHeading: 'Wyniki po [N] tygodniach',
    results: [
      '[Akapit z najważniejszym wynikiem i jego kontekstem.]',
    ],
    metrics: [
      { metric: 'Cytowania w AI Overviews', before: '[A]', after: '[B]', change: '+[X]%' },
      { metric: 'Średni wynik CQS', before: '[A]', after: '[B]', change: '+[X] pkt' },
      { metric: 'Kliknięcia z Google (GSC)', before: '[A]', after: '[B]', change: '+[X]%' },
    ],
    metricsNote: '[Źródło i okres pomiaru, np. Google Search Console i CitationOne, porównanie 28 dni przed i po wdrożeniu.]',

    quote: {
      text: '[Wypowiedź klienta - jedno konkretne zdanie o efekcie albo o pracy z narzędziem.]',
      author: '[Imię i nazwisko]',
      role: '[Stanowisko, firma]',
    },

    takeawaysHeading: 'Wnioski dla Twojej strony',
    takeaways: [
      '[Wniosek 1 - co czytelnik może powtórzyć u siebie.]',
      '[Wniosek 2.]',
      '[Wniosek 3.]',
    ],

    faq: [
      { q: '[Pytanie, które zada ktoś przed zakupem?]', a: '[Odpowiedź.]' },
    ],

    card: {
      summary: '[Jedno zdanie na kartę w hubie.]',
      kpi: { value: '+[X]%', label: 'cytowań w AI Overviews' },
    },
  },
};

/** Wpisy widoczne w tym buildzie, od najnowszego. */
export function caseStudiesPl(): CaseStudyData[] {
  return Object.values(CASE_STUDIES_PL)
    .filter((c) => SHOW_CASE_STUDY_DRAFTS || !c.draft)
    .sort((a, b) => b.published.localeCompare(a.published));
}

/** Wszystkie slugi - takze drafty, bo static export wymaga choc jednej sciezki. */
export function caseStudySlugsPl(): string[] {
  return Object.keys(CASE_STUDIES_PL);
}
