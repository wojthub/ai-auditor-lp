import type { Metadata } from 'next';
import type { CaseStudyData, CaseStudyStrings } from '@/data/case-study-types';
import { PUBLISHED_CASE_STUDY_PAIRS } from '@/data/case-study-types';
import { socialMeta } from '@/lib/socialMeta';

const SITE = 'https://citationone.com';
const EN_BASE = '/case-studies';
const PL_BASE = '/pl/case-study';

/**
 * Metadane podstrony case study (oba jezyki). Hreflang tylko dla opublikowanej pary -
 * draft i wpis bez tlumaczenia nie wskazuja zadnego odpowiednika (fallback na HP klamalby).
 */
export function caseStudyMetadata(cs: CaseStudyData, t: CaseStudyStrings): Metadata {
  const url = `${SITE}${t.basePath}/${cs.slug}`;
  const pair = PUBLISHED_CASE_STUDY_PAIRS.find((p) => (t.lang === 'pl' ? p.pl : p.en) === cs.slug);

  return {
    title: cs.title,
    description: cs.description,
    ...socialMeta({ lang: t.lang, path: url, title: cs.title, description: cs.description }),
    alternates: {
      canonical: url,
      languages: pair
        ? { en: `${SITE}${EN_BASE}/${pair.en}`, pl: `${SITE}${PL_BASE}/${pair.pl}`, 'x-default': `${SITE}${EN_BASE}/${pair.en}` }
        : undefined,
    },
    ...(cs.draft || cs.hidden ? { robots: { index: false, follow: false } } : {}),
  };
}

/** BreadcrumbList + Article (+ FAQPage, gdy wpis ma FAQ) - z tych samych danych co widok. */
export function caseStudyJsonLd(cs: CaseStudyData, t: CaseStudyStrings): string {
  const home = t.lang === 'pl' ? `${SITE}/pl` : SITE;
  const hub = `${SITE}${t.basePath}`;
  const url = `${hub}/${cs.slug}`;

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'CitationOne', item: home },
        { '@type': 'ListItem', position: 2, name: t.hubTitle, item: hub },
        { '@type': 'ListItem', position: 3, name: cs.client, item: url },
      ],
    },
    {
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: cs.heading,
      description: cs.description,
      inLanguage: t.lang,
      datePublished: cs.published,
      dateModified: cs.updated ?? cs.published,
      mainEntityOfPage: url,
      // Ten sam @id co Organization w schema bloga, ale wezel pelny - tu nie ma reszty grafu.
      publisher: { '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'CitationOne', url: SITE },
      about: { '@type': 'Organization', name: cs.client, ...(cs.clientUrl ? { url: cs.clientUrl } : {}) },
    },
  ];

  if (cs.faq?.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: cs.faq.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    });
  }

  // `<` -> <: tekst z danych nie zamknie <script> przedwczesnie.
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}
