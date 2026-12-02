import type { CaseStudyData, CaseStudyStrings } from '@/data/case-study-types';
import { revealStyle } from '@/lib/reveal';
import HeroBackdrop from './HeroBackdrop';
import { CaseStudyCard, CaseStudyStyles } from './CaseStudyPage';

// Lista case study (/case-studies i /pl/case-study). Bez opublikowanych wpisow strona ma
// noindex i nie ma jej w sitemapie - pusty dzial wyglada na porzucony (ta sama zasada co blog).
export default function CaseStudiesHub({ items, t }: { items: CaseStudyData[]; t: CaseStudyStrings }) {
  return (
    <div>
      <section style={{ background: '#ffffff', padding: '64px 0 56px', borderBottom: '1px solid #eceff3', position: 'relative', overflow: 'hidden' }}>
        <HeroBackdrop />
        <div style={{ maxWidth: 820, margin: '0 auto', paddingLeft: 24, paddingRight: 24, position: 'relative' }}>
          <div className="hero-rise">
            <h1 style={{
              fontSize: 'clamp(2.1rem, 4.5vw, 3rem)', fontWeight: 700,
              letterSpacing: '-0.03em', lineHeight: 1.12, margin: '0 0 20px',
              background: 'linear-gradient(90deg, #1a3a4a 0%, #0b7983 55%, #0b9aa6 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              display: 'inline-block',
            }}>
              {t.hubHeading}
            </h1>
            <p style={{ fontSize: 17.5, color: '#36394a', lineHeight: 1.72, margin: 0 }}>{t.hubLead}</p>
          </div>
        </div>
      </section>

      <section style={{ background: '#f8fafb', padding: '64px 0 88px' }}>
        <div style={{ maxWidth: 1080, margin: '0 auto', paddingLeft: 24, paddingRight: 24 }}>
          {items.length > 0 ? (
            <div className="cs-grid">
              {items.map((cs, i) => (
                <div key={cs.slug} className="reveal" style={revealStyle({ delay: Math.min(i, 5) * 0.06 })}>
                  <CaseStudyCard cs={cs} t={t} />
                </div>
              ))}
            </div>
          ) : (
            <p style={{ fontSize: 16, color: '#666d80', textAlign: 'center', margin: 0 }}>{t.hubEmpty}</p>
          )}
        </div>
      </section>

      <CaseStudyStyles />
    </div>
  );
}
