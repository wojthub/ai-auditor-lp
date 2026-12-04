import type { CaseStudyData } from './case-study-types';
import { SHOW_CASE_STUDY_DRAFTS } from './case-study-types';

/** Case studies EN - mirror of case-studies-pl.ts. `example` is the template, dev only. */
export const CASE_STUDIES_EN: Record<string, CaseStudyData> = {
  example: {
    slug: 'example',
    draft: true,
    published: '2026-12-01',

    client: '[Client name]',
    clientUrl: 'https://example.com',

    title: '[Client]: +[X]% AI Overview citations in [N] weeks - case study',
    description: '[One or two sentences: who the client is, what they did in CitationOne and the result they got in what time. 140-160 characters.]',
    heading: 'How [client] grew AI Overview citations by [X]%',
    lead: '[2-3 sentences: who, what problem, what they changed and what happened. Lead with the key number.]',
    kpis: [
      { value: '+[X]%', label: 'AI Overview citations' },
      { value: '[A] → [B]', label: 'average CQS' },
      { value: '[N] pages', label: 'audited' },
    ],
    facts: [
      { label: 'Industry', value: '[e.g. e-commerce, home furnishing]' },
      { label: 'Scope', value: '[e.g. 40 guide articles]' },
      { label: 'Period', value: '[e.g. August - November 2026]' },
      { label: 'Features', value: '[e.g. Bulk audit, Apply to content, WordPress plugin]' },
    ],

    challengeHeading: 'Starting point: [the problem in one sentence]',
    challenge: [
      '[Paragraph 1: the client before the project - traffic, rankings, presence in AI answers.]',
      '[Paragraph 2: what exactly was not working and why it mattered for the business.]',
    ],

    approachHeading: 'How the project ran',
    approach: [
      { title: '[Step 1, e.g. Bulk audit from the sitemap]', desc: '[What they did and what came out of it.]' },
      { title: '[Step 2, e.g. Priorities from recommendations]', desc: '[Which dimensions they fixed first and why.]' },
      { title: '[Step 3, e.g. Apply to content]', desc: '[How they rolled out changes and how long it took.]' },
      { title: '[Step 4, e.g. Re-audit]', desc: '[How they measured the effect.]' },
    ],

    resultsHeading: 'Results after [N] weeks',
    results: [
      '[Paragraph with the main result and its context.]',
    ],
    metrics: [
      { metric: 'AI Overview citations', before: '[A]', after: '[B]', change: '+[X]%' },
      { metric: 'Average CQS', before: '[A]', after: '[B]', change: '+[X] pts' },
      { metric: 'Google clicks (GSC)', before: '[A]', after: '[B]', change: '+[X]%' },
    ],
    metricsNote: '[Source and period, e.g. Google Search Console and CitationOne, 28 days before vs after.]',

    quote: {
      text: '[Client quote - one concrete sentence about the result or working with the tool.]',
      author: '[Full name]',
      role: '[Role, company]',
    },

    takeawaysHeading: 'What you can apply to your site',
    takeaways: [
      '[Takeaway 1 - what the reader can repeat on their site.]',
      '[Takeaway 2.]',
      '[Takeaway 3.]',
    ],

    faq: [
      { q: '[A question someone asks before buying?]', a: '[Answer.]' },
    ],

    card: {
      summary: '[One sentence for the hub card.]',
      kpi: { value: '+[X]%', label: 'AI Overview citations' },
    },
  },
};

export function caseStudiesEn(): CaseStudyData[] {
  return Object.values(CASE_STUDIES_EN)
    // Lokalnie widac wszystko (drafty i ukryte), na produkcji tylko opublikowane.
    .filter((c) => SHOW_CASE_STUDY_DRAFTS || (!c.draft && !c.hidden))
    .sort((a, b) => b.published.localeCompare(a.published));
}

export function caseStudySlugsEn(): string[] {
  return Object.keys(CASE_STUDIES_EN);
}
