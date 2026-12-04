// Pary odpowiadajacych sobie adresow EN <-> PL - JEDNO ZRODLO dla przelacznika jezyka
// w obu Navbarach. Dodajac nowa STATYCZNA podstrone dopisz tu jedna pare, inaczej przelacznik
// cicho wyrzuci uzytkownika na strone glowna zamiast na tlumaczenie tej samej tresci.
//
// Slugi PL sa historyczne (jak-to-dziala, cennik, wymiary); nowe route'y nazywamy po
// angielsku w obu jezykach (patrz `/api` i `/pl/api`), wiec dla nich para jest trywialna.
//
// Podstrony wymiarow i narzedzi maja rozne slugi w obu jezykach, wiec NIE dopisujemy ich tu
// recznie - pary generujemy z tych samych tablic, ktore zasilaja hreflangi i sitemape.
// Dzieki temu nowy wymiar/narzedzie dziala w przelaczniku od razu, bez drugiego wpisu.
import { DIMENSION_SLUG_PAIRS } from '@/data/dimension-types';
import { TOOL_SLUG_PAIRS } from '@/data/tool-types';
import { BLOG_SLUG_PAIRS } from '@/data/blog';
import { CASE_STUDY_SLUG_PAIRS } from '@/data/case-study-types';

export const SITE = 'https://citationone.com';

export const STATIC_PAIRS: ReadonlyArray<readonly [en: string, pl: string]> = [
  ['/', '/pl'],
  ['/how-it-works', '/pl/jak-to-dziala'],
  ['/pricing', '/pl/cennik'],
  ['/dimensions', '/pl/wymiary'],
  ['/api', '/pl/api'],
  ['/affiliate', '/pl/affiliate'],
  ['/changelog', '/pl/changelog'],
  ['/blog', '/pl/blog'],
  ['/mcp', '/pl/mcp'],
  ['/case-studies', '/pl/case-study'],
];

const PAIRS: ReadonlyArray<readonly [en: string, pl: string]> = [
  ...STATIC_PAIRS,
  ...DIMENSION_SLUG_PAIRS.map(({ en, pl }) => [`/dimensions/${en}`, `/pl/wymiary/${pl}`] as const),
  ...TOOL_SLUG_PAIRS.map(({ en, pl }) => [`/tools/${en}`, `/pl/narzedzia/${pl}`] as const),
  ...BLOG_SLUG_PAIRS.map(({ en, pl }) => [`/blog/${en}`, `/pl/blog/${pl}`] as const),
  // Wszystkie pary, takze drafty: przelacznik ma dzialac przy podgladzie szablonu w dev.
  // Hreflangi case study licza sie osobno (lib/caseStudySeo.ts) i drafty pomijaja.
  ...CASE_STUDY_SLUG_PAIRS.map(({ en, pl }) => [`/case-studies/${en}`, `/pl/case-study/${pl}`] as const),
];

/** `/pricing` → `/pricing`, `/pricing/` → `/pricing`, `` → `/`. */
function normalize(pathname: string): string {
  const clean = (pathname || '/').split('?')[0].split('#')[0];
  const trimmed = clean.length > 1 ? clean.replace(/\/+$/, '') : clean;
  return trimmed || '/';
}

/** `/` → `https://citationone.com` (bez koncowego slasha, jak w reszcie metadanych). */
function abs(path: string): string {
  return path === '/' ? SITE : `${SITE}${path}`;
}

/**
 * `alternates` do `metadata` podstrony: self-canonical + hreflangi obu wersji.
 *
 * Layouty deklaruja hreflangi STRON GLOWNYCH, a Next dziedziczy metadane w dol drzewa -
 * podstrona bez wlasnego `alternates` mowi wiec Google'owi, ze jej odpowiednikiem w drugim
 * jezyku jest HP. Kazda statyczna podstrona musi to nadpisac (rodziny `[slug]` licza pary
 * z wlasnych slownikow). Nieznana sciezka dostaje pare HP - ten sam fallback co przelacznik.
 */
export function alternatesFor(pathname: string) {
  const path = normalize(pathname);
  const pair = PAIRS.find(([en, pl]) => en === path || pl === path) ?? ['/', '/pl'];
  return {
    canonical: abs(path),
    languages: {
      en: abs(pair[0]),
      pl: abs(pair[1]),
      // Bez wskazania domyslnej wersji wybor dla zapytan bez preferencji jezykowej zostaje
      // po stronie wyszukiwarki; EN jest wersja na roocie, wiec to ona.
      'x-default': abs(pair[0]),
    },
  };
}

/** Adres PL odpowiadajacy biezacej stronie EN. Nieznana sciezka → `/pl`. */
export function plCounterpart(pathname: string): string {
  const path = normalize(pathname);
  // Wpis bloga albo case study bez tlumaczenia prowadzi na liste w drugim jezyku, a nie na HP.
  return PAIRS.find(([en]) => en === path)?.[1] ?? (path.startsWith('/blog/') ? '/pl/blog' : path.startsWith('/case-studies/') ? '/pl/case-study' : '/pl');
}

/** Adres EN odpowiadajacy biezacej stronie PL. Nieznana sciezka → `/`. */
export function enCounterpart(pathname: string): string {
  const path = normalize(pathname);
  return PAIRS.find(([, pl]) => pl === path)?.[0] ?? (path.startsWith('/pl/blog/') ? '/blog' : path.startsWith('/pl/case-study/') ? '/case-studies' : '/');
}
