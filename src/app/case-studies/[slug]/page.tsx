import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import NavbarEN from '@/components/en/NavbarEN';
import FooterEN from '@/components/en/FooterEN';
import CaseStudyPage from '@/components/CaseStudyPage';
import { CASE_STUDIES_EN, caseStudiesEn, caseStudySlugsEn } from '@/data/case-studies-en';
import { CASE_STUDY_STRINGS_EN as T, SHOW_CASE_STUDY_DRAFTS } from '@/data/case-study-types';
import { caseStudyJsonLd, caseStudyMetadata } from '@/lib/caseStudySeo';

// Static export: tylko slugi z danych. Drafty tez maja sciezke (patrz case-study-types.ts).
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudySlugsEn().map((slug) => ({ slug }));
}

function visible(slug: string) {
  const cs = CASE_STUDIES_EN[slug];
  return cs && (SHOW_CASE_STUDY_DRAFTS || !cs.draft) ? cs : undefined;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const cs = visible((await params).slug);
  return cs ? caseStudyMetadata(cs, T) : { robots: { index: false } };
}

export default async function CaseStudySlugPageEN({ params }: { params: Promise<{ slug: string }> }) {
  const cs = visible((await params).slug);
  if (!cs) notFound();

  return (
    <main className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: caseStudyJsonLd(cs, T) }} />
      <NavbarEN />
      <CaseStudyPage cs={cs} others={caseStudiesEn().filter((o) => o.slug !== cs.slug)} t={T} />
      <FooterEN />
    </main>
  );
}
