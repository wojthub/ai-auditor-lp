import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CaseStudiesHub from '@/components/CaseStudiesHub';
import { caseStudiesPl } from '@/data/case-studies-pl';
import { CASE_STUDY_STRINGS_PL as T, HAS_CASE_STUDIES } from '@/data/case-study-types';
import { alternatesFor } from '@/lib/languageSwitch';
import { socialMeta } from '@/lib/socialMeta';

const TITLE = 'Case study - wyniki klientów CitationOne w odpowiedziach AI';
const DESCRIPTION =
  'Historie wdrożeń CitationOne z liczbami przed i po: zmiany w treściach, wynik CQS i cytowania w AI Overviews, ChatGPT i AI Mode.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...socialMeta({ lang: 'pl', path: '/pl/case-study', title: TITLE, description: DESCRIPTION }),
  alternates: alternatesFor('/pl/case-study'),
  // Pusty dzial nie idzie do indeksu (i wypada z sitemapy) - patrz HAS_CASE_STUDIES.
  ...(HAS_CASE_STUDIES.pl ? {} : { robots: { index: false, follow: true } }),
};

export default function CaseStudiesHubPl() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <CaseStudiesHub items={caseStudiesPl()} t={T} />
      <Footer />
    </main>
  );
}
