/**
 * Szablon podstron case study - historie klientow z liczbami przed/po.
 *
 * Ten sam wzorzec co narzedzia (tool-types.ts): dane per jezyk w case-studies-{pl,en}.ts,
 * jeden komponent CaseStudyPage, pary slugow tutaj - jedyne zrodlo hreflangow, sitemapy
 * i przelacznika jezyka.
 *
 * DRAFTY: wpis z `draft: true` renderuje sie tylko w `npm run dev` (podglad szablonu).
 * W buildzie jego sciezka nadal powstaje, bo static export odrzuca `[slug]` bez sciezek
 * (ten sam problem co `__empty` w blogu), ale strona wola notFound() - tresc 404 z noindex.
 * Draft nie trafia do sitemapy, huba, par przelacznika ani hreflangow.
 */

/** Drafty widac tylko lokalnie. `next build` zawsze ustawia NODE_ENV=production. */
export const SHOW_CASE_STUDY_DRAFTS = process.env.NODE_ENV !== 'production';

import type { DimFaq } from './dimension-types';

export type { DimFaq };

export interface CaseStudyKpi {
  /** Liczba wyeksponowana w hero, np. „+38%" albo „4 → 11". */
  value: string;
  /** Co mierzy liczba, np. „cytowania w AI Overviews". */
  label: string;
}

export interface CaseStudyMetricRow {
  metric: string;
  before: string;
  after: string;
  /** Zmiana w czytelnej formie („+38%", „x2,5"). Puste = kolumna pokazuje kreske. */
  change?: string;
}

export interface CaseStudyStep {
  title: string;
  desc: string;
}

export interface CaseStudyChart {
  src: string;
  /** Opis dla czytnikow ekranu - liczby z wykresu slowami. */
  alt: string;
  width: number;
  height: number;
}

export interface CaseStudyQuote {
  text: string;
  author: string;
  role: string;
  /** Zdjecie z `public/case-studies/`, kwadrat min. 160 px. */
  photo?: string;
}

export interface CaseStudyData {
  slug: string;
  /** Wpis widoczny tylko jako podglad szablonu - patrz komentarz na gorze pliku. */
  draft?: boolean;
  /**
   * Wpis UKRYTY: jest na produkcji pod swoim adresem (podglad dla klienta przed publikacja),
   * ale ma noindex, nofollow i na produkcji nie trafia do huba, sekcji „Pozostale”, sitemapy ani hreflangow.
   * Publikacja = usuniecie flagi + para w CASE_STUDY_SLUG_PAIRS.
   */
  hidden?: boolean;
  /** Data publikacji i ostatniej zmiany (YYYY-MM-DD) - do Article w JSON-LD i sitemapy. */
  published: string;
  updated?: string;

  client: string;
  /** Logo z `public/case-studies/` (SVG albo PNG na przezroczystym tle). */
  logo?: string;
  /** Strona klienta - link w karcie faktow. Bez niej sama nazwa. */
  clientUrl?: string;
  /** Wyrazenia pogrubiane w leadzie i akapitach (np. nazwa klienta, domena). */
  bold?: string[];

  /** <title> i meta description. */
  title: string;
  description: string;
  /** H1 - wynik w jednym zdaniu, np. „Jak X zwiekszyl cytowania w AI Overviews o 38%". */
  heading: string;
  lead: string;
  /** 2-4 liczby w hero. */
  kpis: CaseStudyKpi[];
  /** Karta faktow pod hero: branza, zakres, okres, uzyte funkcje. */
  facts: { label: string; value: string }[];

  challengeHeading: string;
  challenge: string[];

  approachHeading: string;
  approach: CaseStudyStep[];

  resultsHeading: string;
  results: string[];
  /** Wykresy pod akapitami wynikow, nad tabela. Pliki w `public/case-studies/`. */
  charts?: CaseStudyChart[];
  metrics?: CaseStudyMetricRow[];
  /** Zrodlo i okres pomiaru pod tabela - uczciwie, skad liczby. */
  metricsNote?: string;

  quote?: CaseStudyQuote;

  takeawaysHeading: string;
  takeaways: string[];

  faq?: DimFaq[];

  /** Karta na hubie: krotki opis + jedna liczba. */
  card: { summary: string; kpi: CaseStudyKpi };
}

export interface CaseStudyStrings {
  lang: 'pl' | 'en';
  basePath: string;
  hubTitle: string;
  breadcrumbAria: string;
  tocAria: string;
  /** Kolejnosc MUSI odpowiadac kolejnosci sekcji w CaseStudyPage. */
  toc: { challenge: string; approach: string; results: string; takeaways: string; faq: string };
  ids: { challenge: string; approach: string; results: string; takeaways: string; faq: string };
  labelChallenge: string;
  labelApproach: string;
  labelResults: string;
  labelTakeaways: string;
  labelQuestions: string;
  labelClient: string;
  labelWebsite: string;
  faqHeading: string;
  tableHead: [string, string, string, string];
  otherHeading: string;
  readMore: string;
  ctaHeading: string;
  ctaText: string;
  cta: string;
  ctaSuffix: string;
  appUrl: string;
  /** Hub. */
  hubHeading: string;
  hubLead: string;
  hubEmpty: string;
}

/** Pary slugow PL ↔ EN - tylko opublikowane wpisy z obiema wersjami (drafty dopisuje sie tez tutaj). */
export const CASE_STUDY_SLUG_PAIRS: { pl: string; en: string; draft?: boolean }[] = [
  { pl: 'przyklad', en: 'example', draft: true },
];

/** Pary dla przelacznika jezyka, hreflangow i sitemapy - bez draftow. */
export const PUBLISHED_CASE_STUDY_PAIRS = CASE_STUDY_SLUG_PAIRS.filter((p) => !p.draft);

/**
 * Czy dzial ma choc jeden opublikowany wpis. Bez tego hub ma noindex, wypada z sitemapy
 * i nie powinien byc linkowany w menu (zasada pustego dzialu jak w blogu).
 * Kazdy case study wychodzi w obu jezykach naraz, wiec licznik jest wspolny.
 */
const HAS_ANY = PUBLISHED_CASE_STUDY_PAIRS.length > 0;
export const HAS_CASE_STUDIES: Record<'pl' | 'en', boolean> = { pl: HAS_ANY, en: HAS_ANY };

export function caseStudyEnSlugForPl(pl: string): string | undefined {
  return CASE_STUDY_SLUG_PAIRS.find((p) => p.pl === pl)?.en;
}

export function caseStudyPlSlugForEn(en: string): string | undefined {
  return CASE_STUDY_SLUG_PAIRS.find((p) => p.en === en)?.pl;
}

export const CASE_STUDY_STRINGS_PL: CaseStudyStrings = {
  lang: 'pl',
  basePath: '/pl/case-study',
  hubTitle: 'Case study',
  breadcrumbAria: 'Ścieżka nawigacji',
  tocAria: 'Na tej stronie',
  toc: { challenge: 'Wyzwanie', approach: 'Wdrożenie', results: 'Wyniki', takeaways: 'Wnioski', faq: 'FAQ' },
  ids: { challenge: 'wyzwanie', approach: 'wdrozenie', results: 'wyniki', takeaways: 'wnioski', faq: 'faq' },
  labelChallenge: 'Wyzwanie',
  labelApproach: 'Wdrożenie',
  labelResults: 'Wyniki',
  labelTakeaways: 'Wnioski',
  labelQuestions: 'Pytania',
  labelClient: 'Klient',
  labelWebsite: 'Strona',
  faqHeading: 'Najczęstsze pytania',
  tableHead: ['Wskaźnik', 'Przed', 'Po', 'Zmiana'],
  otherHeading: 'Pozostałe case study',
  readMore: 'Czytaj case study',
  ctaHeading: 'Sprawdź, jak AI widzi Twoje treści',
  ctaText: 'Pierwszy audyt pokaże, które elementy strony podnoszą szansę na cytowanie, a które ją obniżają.',
  cta: 'Zrób audyt strony',
  ctaSuffix: 'lang=pl',
  appUrl: 'https://app.citationone.com',
  hubHeading: 'Case study klientów CitationOne',
  hubLead: 'Historie wdrożeń z liczbami przed i po: co klienci zmienili w treściach i jak zmieniła się ich widoczność w odpowiedziach AI.',
  hubEmpty: 'Pierwsze historie wdrożeń są w przygotowaniu.',
};

export const CASE_STUDY_STRINGS_EN: CaseStudyStrings = {
  lang: 'en',
  basePath: '/case-studies',
  hubTitle: 'Case studies',
  breadcrumbAria: 'Breadcrumb',
  tocAria: 'On this page',
  toc: { challenge: 'Challenge', approach: 'Approach', results: 'Results', takeaways: 'Takeaways', faq: 'FAQ' },
  ids: { challenge: 'challenge', approach: 'approach', results: 'results', takeaways: 'takeaways', faq: 'faq' },
  labelChallenge: 'Challenge',
  labelApproach: 'Approach',
  labelResults: 'Results',
  labelTakeaways: 'Takeaways',
  labelQuestions: 'Questions',
  labelClient: 'Client',
  labelWebsite: 'Website',
  faqHeading: 'Frequently asked questions',
  tableHead: ['Metric', 'Before', 'After', 'Change'],
  otherHeading: 'More case studies',
  readMore: 'Read the case study',
  ctaHeading: 'See how AI reads your content',
  ctaText: 'Your first audit shows which parts of a page raise the chance of being cited and which lower it.',
  cta: 'Audit your page',
  ctaSuffix: 'lang=en',
  appUrl: 'https://app.citationone.com',
  hubHeading: 'CitationOne customer case studies',
  hubLead: 'Implementation stories with before and after numbers: what customers changed in their content and how their visibility in AI answers changed.',
  hubEmpty: 'The first implementation stories are in progress.',
};
