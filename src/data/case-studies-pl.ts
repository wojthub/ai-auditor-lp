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
  /**
   * Zrodla liczb (stan na 2026-12-03):
   * - Senuto i GSC sklepu: case study agencji https://seodrive24.pl/maszyny-komunalne - wynik CALEJ wspolpracy SEO;
   * - CitationOne: 28 audytow maszyny-komunalne.eu z 2026-11-08 (12 kategorii, 16 produktow), konta agencji.
   *   Porownanie z mediana TOP10 = estimatedCQS konkurentow z tych samych audytow (27 audytow z konkurencja).
   *   AIO: 7 z 27 fraz mialo AI Overview, domena sklepu w zrodlach 5 z 7. ChatGPT: domena w annotations 6 z 27.
   * Jeden pomiar - bez CQS przed/po. Dane AIO z Ahrefs dosle user.
   */
  'seo-drive-maszyny-komunalne': {
    slug: 'seo-drive-maszyny-komunalne',
    // Ukryty na produkcji (noindex, bez linkow) do decyzji o publikacji i wersji EN.
    hidden: true,
    published: '2026-12-03',

    client: 'SEO Drive',
    clientUrl: 'https://seodrive24.pl/',
    bold: ['maszyny-komunalne.eu', 'SEO Drive'],

    title: 'SEO Drive: CitationOne w pozycjonowaniu sklepu z maszynami - case study',
    description: 'Jak agencja SEO Drive używa CitationOne do opisów kategorii i produktów sklepu z maszynami rolniczymi i komunalnymi. Proces, liczby i wnioski.',
    heading: 'Jak SEO Drive pisze opisy kategorii i produktów z CitationOne',
    lead: 'SEO Drive wyprowadziło sklep maszyny-komunalne.eu z zera do 807 fraz w TOP10 Google w niespełna rok. CitationOne odpowiadał w tym procesie za warstwę treści: analizę stron z TOP10 i ocenę opisów kategorii oraz produktów przed publikacją.',
    kpis: [
      { value: '0 → 807', label: 'fraz sklepu w TOP10 Google' },
      { value: '28', label: 'stron sklepu z audytem' },
      { value: '3000+', label: 'raportów agencji' },
    ],
    facts: [
      { label: 'Sklep', value: 'maszyny-komunalne.eu' },
      { label: 'Branża', value: 'maszyny rolnicze i komunalne' },
      { label: 'Okres', value: 'styczeń - listopad 2026' },
      { label: 'Zakres', value: '12 kategorii, 15 produktów' },
      { label: 'Funkcje', value: 'audyt, analiza TOP10, API' },
    ],

    challengeHeading: 'Punkt wyjścia: sklep bez widoczności w branży z silną konkurencją',
    challenge: [
      'W styczniu 2026 roku sklep maszyny-komunalne.eu miał według Senuto zero fraz w TOP10 Google i jedną w TOP50. Oferta obejmuje ciągniki, ładowarki przegubowe, minikoparki, kosiarki bijakowe, pługi i piaskarki, czyli produkty z wieloma parametrami technicznymi i długim procesem decyzyjnym klienta.',
      'Wyniki w tej branży zajmują duże sklepy rolnicze i portale ogłoszeniowe. Strony kategorii i produktów sklepu miały krótkie, ogólne opisy, które słabo odpowiadały na pytania kupujących i nie wyróżniały się na tle konkurencji. To samo dotyczy odpowiedzi AI: Google AI Overviews i ChatGPT cytują strony, które konkretnie opisują parametry, zastosowania i różnice między modelami.',
    ],

    approachHeading: 'Jak wyglądało wdrożenie',
    approach: [
      {
        title: 'Fundament techniczny',
        desc: 'Agencja zaczęła od technicznego SEO i porządku w mapach witryny. Wynik higieny sitemap wzrósł z 46 do 99 punktów, a indeksację stron pilnowało osobne narzędzie.',
      },
      {
        title: 'Blog poradnikowy i linkowanie wewnętrzne',
        desc: 'Powstał blog z 246 wpisami, które odpowiadają na pytania kupujących i prowadzą linkami do kategorii oraz produktów.',
      },
      {
        title: 'Analiza konkurencji z TOP10 w CitationOne',
        desc: 'Zespół audytował strony konkurencji dla fraz takich jak „kosiarka komunalna” czy „piaskarka zawieszana”. Raport pokazywał, jakie atrybuty produktów, pytania i tematy pokrywa TOP10, a czego brakuje.',
      },
      {
        title: 'Nowe opisy kategorii i produktów',
        desc: 'Na podstawie tej analizy agencja przepisała 32 opisy: 12 kategorii, 15 produktów i 5 stron marek (m.in. Lovol, Dexwal, Talex). Do pracy nad słownictwem używała dodatkowo edytora treści SEO.',
      },
      {
        title: 'Audyt gotowych stron',
        desc: 'Strony sklepu przeszły audyt w CitationOne: 28 adresów w niespełna godzinę, każdy z własną frazą, porównaniem z TOP10 i listą rekomendacji. Zespół łączy CitationOne z własnym agentem przez API.',
      },
      {
        title: 'Przygotowanie pod odpowiedzi AI',
        desc: 'Na stronach pojawiły się sekcje FAQ i tabele parametrów, a boty AI dostały dostęp do sklepu.',
      },
    ],

    resultsHeading: 'Wyniki',
    results: [
      'Od stycznia do 10 listopada 2026 roku liczba fraz sklepu w TOP10 Google wzrosła z 0 do 807, w tym 122 w TOP3. Na pierwszej pozycji jest m.in. „zamiatarka uliczna”, na drugiej „ładowarka przegubowa”. Kliknięcia z Google w okresie sierpień - październik były o 94% wyższe niż w maju - lipcu. To wynik całej współpracy SEO, w której CitationOne odpowiadał za treść.',
      'W listopadowym audycie 26 z 27 stron sklepu, dla których CitationOne zebrał wyniki konkurencji, uzyskało wynik CQS wyższy od mediany TOP10 dla swojej frazy, średnio o około 22 punkty. Najniższy wynik miała strona promocji z 128 słowami treści.',
      'Ten sam audyt sprawdził obecność sklepu w odpowiedziach AI. Dla 7 z 27 fraz Google pokazywał AI Overview, a domena sklepu była wśród jego źródeł w 5 z nich. ChatGPT podał sklep jako źródło w odpowiedzi na 6 z 27 fraz, m.in. „maszyny komunalne” i „piaskarka komunalna”.',
    ],
    charts: [
      {
        src: '/case-studies/seo-drive-senuto.webp',
        alt: 'Wykres Senuto: liczba fraz sklepu maszyny-komunalne.eu w Google od grudnia 2025 do 10 listopada 2026. Stan końcowy: 122 frazy w TOP3, 807 w TOP10 i około 2100 w TOP50.',
        width: 1200,
        height: 760,
      },
      {
        src: '/case-studies/seo-drive-gsc.webp',
        alt: 'Wykres Google Search Console: kliknięcia wzrosły z 2,45 tys. w maju - lipcu do 4,75 tys. w sierpniu - październiku 2026 (+94%), a wyświetlenia z 206 tys. do 430 tys. (+109%).',
        width: 1200,
        height: 675,
      },
    ],
    metrics: [
      { metric: 'Frazy w TOP10 Google', before: '0', after: '807', change: '+807' },
      { metric: 'Frazy w TOP3 Google', before: '0', after: '122', change: '+122' },
      { metric: 'Frazy w TOP50 Google', before: '1', after: 'ok. 2100', change: '+2100' },
      { metric: 'Kliknięcia z Google (3 miesiące)', before: 'ok. 2,45 tys.', after: 'ok. 4,75 tys.', change: '+94%' },
      { metric: 'Wyświetlenia w Google (3 miesiące)', before: '206 tys.', after: '430 tys.', change: '+109%' },
    ],
    metricsNote: 'Frazy: Senuto, styczeń 2026 i 10 listopada 2026. Kliknięcia i wyświetlenia: Google Search Console, maj - lipiec vs sierpień - październik 2026. Liczby obejmują całą współpracę SEO agencji ze sklepem. Wyniki CQS i obecność w odpowiedziach AI pochodzą z jednego audytu 28 stron z 8 listopada 2026 roku.',

    quote: {
      text: 'Wygenerowałem już ponad 3000 raportów - narzędzie świetnie sprawdza się przy opisach kategorii, produktów i blogach. Na zapleczu zagranicznym treści pisane według wskazań C1 dały wyraźny wzrost ruchu w 2-3 tygodnie. Do tego super współgra z naszym agentem przez API.',
      author: 'Wojciech Niemiec',
      role: 'SEO Drive (seodrive24.pl)',
      photo: '/case-studies/wojciech-niemiec.webp',
    },

    takeawaysHeading: 'Wnioski dla Twojego sklepu',
    takeaways: [
      'Zacznij od fundamentu technicznego. Dobre opisy działają dopiero wtedy, gdy strony są w indeksie i mają linki wewnętrzne.',
      'Przed pisaniem opisu sprawdź TOP10 dla jego frazy. Lista atrybutów, pytań i luk z analizy konkurencji daje autorowi konkretny plan treści.',
      'Audytuj strony kategorii i produktów tak samo jak artykuły. W sklepie to one odpowiadają na frazy zakupowe i to je cytuje AI przy pytaniach o modele i parametry.',
      'Przy dziesiątkach stron podłącz audyt do własnego procesu przez API. SEO Drive ma ponad 3000 raportów w jednym narzędziu, z którego korzysta cały zespół.',
    ],

    faq: [
      {
        q: 'Jaką rolę pełni CitationOne w pracy agencji SEO?',
        a: 'CitationOne odpowiada za warstwę treści: analizuje strony z TOP10 dla frazy, ocenia stronę klienta w 11 wymiarach i podaje rekomendacje do wdrożenia. Techniczne SEO, linkowanie i indeksację agencja prowadzi własnymi narzędziami.',
      },
      {
        q: 'Czy CitationOne sprawdza strony kategorii i produktów?',
        a: 'Tak. Audyt rozpoznaje typ strony, więc kategoria sklepu, karta produktu i wpis na blogu dostają ocenę dopasowaną do swojego charakteru. W tym case study 28 stron sklepu przeszło audyt w niespełna godzinę.',
      },
      {
        q: 'Czy CitationOne można połączyć z własnym narzędziem albo agentem AI?',
        a: 'Tak. CitationOne ma API i serwer MCP, przez które agencje uruchamiają audyty i pobierają wyniki z własnych skryptów oraz agentów AI.',
      },
    ],

    card: {
      summary: 'Agencja SEO Drive o tym, jak CitationOne pomaga jej pisać opisy kategorii i produktów sklepu z maszynami rolniczymi.',
      kpi: { value: '0 → 807', label: 'fraz sklepu w TOP10' },
    },
  },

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
    // Lokalnie widac wszystko (drafty i ukryte), na produkcji tylko opublikowane.
    .filter((c) => SHOW_CASE_STUDY_DRAFTS || (!c.draft && !c.hidden))
    .sort((a, b) => b.published.localeCompare(a.published));
}

/** Wszystkie slugi - takze drafty, bo static export wymaga choc jednej sciezki. */
export function caseStudySlugsPl(): string[] {
  return Object.keys(CASE_STUDIES_PL);
}
