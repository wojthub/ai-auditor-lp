import type { Metadata } from 'next';
import NavbarEN from '@/components/en/NavbarEN';
import FooterEN from '@/components/en/FooterEN';
import CaseStudiesHub from '@/components/CaseStudiesHub';
import { caseStudiesEn } from '@/data/case-studies-en';
import { CASE_STUDY_STRINGS_EN as T, HAS_CASE_STUDIES } from '@/data/case-study-types';
import { alternatesFor } from '@/lib/languageSwitch';
import { socialMeta } from '@/lib/socialMeta';

const TITLE = 'Case studies - CitationOne customer results in AI answers';
const DESCRIPTION =
  'CitationOne implementation stories with before and after numbers: content changes, CQS and citations in AI Overviews, ChatGPT and AI Mode.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...socialMeta({ lang: 'en', path: '/case-studies', title: TITLE, description: DESCRIPTION }),
  alternates: alternatesFor('/case-studies'),
  // An empty section stays out of the index (and the sitemap) - see HAS_CASE_STUDIES.
  ...(HAS_CASE_STUDIES.en ? {} : { robots: { index: false, follow: true } }),
};

export default function CaseStudiesHubEn() {
  return (
    <main className="min-h-screen">
      <NavbarEN />
      <CaseStudiesHub items={caseStudiesEn()} t={T} />
      <FooterEN />
    </main>
  );
}
