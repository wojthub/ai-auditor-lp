import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CaseStudyPage from '@/components/CaseStudyPage';
import { CASE_STUDIES_PL, caseStudiesPl, caseStudySlugsPl } from '@/data/case-studies-pl';
import { CASE_STUDY_STRINGS_PL as T, SHOW_CASE_STUDY_DRAFTS } from '@/data/case-study-types';
import { caseStudyJsonLd, caseStudyMetadata } from '@/lib/caseStudySeo';

// Static export: tylko slugi z danych. Drafty tez maja sciezke (patrz case-study-types.ts).
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudySlugsPl().map((slug) => ({ slug }));
}

function visible(slug: string) {
  const cs = CASE_STUDIES_PL[slug];
  return cs && (SHOW_CASE_STUDY_DRAFTS || !cs.draft) ? cs : undefined;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const cs = visible((await params).slug);
  return cs ? caseStudyMetadata(cs, T) : { robots: { index: false } };
}

export default async function CaseStudySlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const cs = visible((await params).slug);
  if (!cs) notFound();

  return (
    <main className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: caseStudyJsonLd(cs, T) }} />
      <Navbar />
      <CaseStudyPage cs={cs} others={caseStudiesPl().filter((o) => o.slug !== cs.slug)} t={T} />
      <Footer />
    </main>
  );
}
