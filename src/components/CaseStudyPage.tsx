import type { CSSProperties, ReactNode } from 'react';
import type { CaseStudyData, CaseStudyStrings } from '@/data/case-study-types';
import { revealStyle } from '@/lib/reveal';
import HeroBackdrop from './HeroBackdrop';

// Szablon podstrony case study (PL i EN przez prop `t`). Komponent serwerowy: pojawianie
// sekcji robi `reveal` + RevealObserver, bez framer-motion (zasada z 2026-10-18).

const ACCENT = '#0b7983';
const WRAP: CSSProperties = { maxWidth: 820, margin: '0 auto', paddingLeft: 24, paddingRight: 24 };

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
      <div style={{ width: 20, height: 2, background: ACCENT, borderRadius: 1 }} />
      <span style={{ fontSize: 11, fontWeight: 600, color: '#818898', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
        {children}
      </span>
    </div>
  );
}

function H2({ children }: { children: ReactNode }) {
  return (
    <h2 style={{
      fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 700, color: '#0d0d12',
      letterSpacing: '-0.03em', lineHeight: 1.2, margin: '0 0 18px',
    }}>
      {children}
    </h2>
  );
}

/** Pogrubia wyrazenia z `cs.bold` (nazwa klienta, domena) w akapitach tekstu. */
function emphasize(text: string, terms?: string[]): ReactNode {
  if (!terms || terms.length === 0) return text;
  const esc = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const parts = text.split(new RegExp(`(${esc.join('|')})`, 'g'));
  return parts.map((p, i) => (terms.includes(p) ? <strong key={i} style={{ fontWeight: 700, color: '#0d0d12' }}>{p}</strong> : p));
}

function Para({ children }: { children: ReactNode }) {
  return <p style={{ fontSize: 16.5, color: '#36394a', lineHeight: 1.75, margin: '0 0 16px' }}>{children}</p>;
}

function Section({ id, bg, children }: { id?: string; bg: string; children: ReactNode }) {
  return (
    <section id={id} style={{ background: bg, padding: '72px 0' }}>
      <div style={WRAP}>
        <div className="reveal" style={revealStyle()}>{children}</div>
      </div>
    </section>
  );
}

function CtaButton({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} className="btn-pop" style={{
      display: 'inline-flex', alignItems: 'center', gap: 8, padding: '15px 34px',
      borderRadius: 8, background: ACCENT, color: '#ffffff', fontWeight: 700, fontSize: 15,
      textDecoration: 'none', letterSpacing: '-0.01em',
      boxShadow: '0 4px 20px rgba(11,121,131,0.25)', minHeight: 44,
    }}>
      {label}
      <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
      </svg>
    </a>
  );
}

export default function CaseStudyPage({ cs, others, t }: {
  cs: CaseStudyData;
  /** Pozostale opublikowane case study w tym jezyku (bez biezacego). */
  others: CaseStudyData[];
  t: CaseStudyStrings;
}) {
  // Rejestracja, nie /login: czytelnik case study to w wiekszosci nowa osoba.
  const ctaHref = `${t.appUrl}/register?${t.ctaSuffix}`;
  const hasFaq = !!cs.faq?.length;
  const toc = [
    { id: t.ids.challenge, label: t.toc.challenge },
    { id: t.ids.approach, label: t.toc.approach },
    { id: t.ids.results, label: t.toc.results },
    { id: t.ids.takeaways, label: t.toc.takeaways },
    ...(hasFaq ? [{ id: t.ids.faq, label: t.toc.faq }] : []),
  ];

  return (
    <div>
      {/* HERO */}
      <section style={{ background: '#ffffff', padding: '56px 0 52px', borderBottom: '1px solid #eceff3', position: 'relative', overflow: 'hidden' }}>
        <HeroBackdrop />
        <div style={{ ...WRAP, position: 'relative' }}>
          <div className="hero-rise">
            <nav aria-label={t.breadcrumbAria} style={{ fontSize: 13, color: '#818898', marginBottom: 20 }}>
              <a href={t.basePath} style={{ color: ACCENT, textDecoration: 'none' }}>{t.hubTitle}</a>
              <span style={{ margin: '0 7px', color: '#c3c9d3' }}>›</span>
              <span style={{ color: '#36394a' }}>{cs.client}</span>
            </nav>

            {cs.logo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={cs.logo} alt={cs.client} height={36} style={{ height: 36, width: 'auto', display: 'block', marginBottom: 22 }} />
            )}

            <h1 style={{
              fontSize: 'clamp(2rem, 4.3vw, 2.85rem)', fontWeight: 700,
              letterSpacing: '-0.03em', lineHeight: 1.14, margin: '0 0 20px',
              background: 'linear-gradient(90deg, #1a3a4a 0%, #0b7983 55%, #0b9aa6 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              display: 'inline-block',
            }}>
              {cs.heading}
            </h1>

            <p style={{ fontSize: 17.5, color: '#36394a', lineHeight: 1.72, margin: '0 0 30px' }}>{emphasize(cs.lead, cs.bold)}</p>

            {/* Liczby - najwazniejsza czesc case study, wiec od razu w hero. */}
            <div className="cs-kpis">
              {cs.kpis.map((k) => (
                <div key={k.label} className="cs-kpi" style={{ background: '#f8fafb', border: '1px solid #dfe1e7', borderRadius: 12, padding: '18px 20px' }}>
                  <div className="cs-kpi-value" style={{
                    fontSize: 'clamp(1.6rem, 3.2vw, 2rem)', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.1,
                    color: '#0b6f78', display: 'inline-block',
                  }}>
                    {k.value}
                  </div>
                  <div className="cs-kpi-label" style={{ fontSize: 14, color: '#36394a', lineHeight: 1.45, marginTop: 6 }}>{k.label}</div>
                </div>
              ))}
            </div>

            {/* Karta faktow */}
            <dl className="cs-facts">
              <div>
                <dt>{t.labelClient}</dt>
                <dd>
                  {cs.clientUrl
                    ? <a href={cs.clientUrl} target="_blank" rel="noopener nofollow" style={{ color: ACCENT, textDecoration: 'none' }}>{cs.client}</a>
                    : cs.client}
                </dd>
              </div>
              {cs.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>

            <nav aria-label={t.tocAria} style={{
              marginTop: 26, paddingTop: 20, borderTop: '1px solid #eceff3',
              display: 'flex', flexWrap: 'wrap', gap: '8px 18px',
            }}>
              {toc.map((item) => (
                <a key={item.id} href={`#${item.id}`} style={{ fontSize: 13.5, color: ACCENT, textDecoration: 'none', fontWeight: 500 }}>
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {/* WYZWANIE */}
      <Section id={t.ids.challenge} bg="#ffffff">
        <SectionLabel>{t.labelChallenge}</SectionLabel>
        <H2>{cs.challengeHeading}</H2>
        {cs.challenge.map((p) => <Para key={p.slice(0, 32)}>{emphasize(p, cs.bold)}</Para>)}
      </Section>

      {/* WDROZENIE */}
      <Section id={t.ids.approach} bg="#f8fafb">
        <SectionLabel>{t.labelApproach}</SectionLabel>
        <H2>{cs.approachHeading}</H2>
        <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 18 }}>
          {cs.approach.map((step, i) => (
            <li key={step.title} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <span style={{
                width: 26, height: 26, borderRadius: 8, flexShrink: 0,
                background: 'rgba(11,121,131,0.1)', color: ACCENT, fontSize: 12.5, fontWeight: 700,
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {i + 1}
              </span>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: '#0d0d12', letterSpacing: '-0.02em', margin: '2px 0 5px' }}>{step.title}</h3>
                <p style={{ fontSize: 15, color: '#36394a', lineHeight: 1.65, margin: 0 }}>{emphasize(step.desc, cs.bold)}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* WYNIKI */}
      <Section id={t.ids.results} bg="#ffffff">
        <SectionLabel>{t.labelResults}</SectionLabel>
        <H2>{cs.resultsHeading}</H2>
        {cs.results.map((p) => <Para key={p.slice(0, 32)}>{emphasize(p, cs.bold)}</Para>)}

        {cs.charts && cs.charts.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, margin: '8px 0 28px' }}>
            {cs.charts.map((c) => (
              <figure key={c.src} style={{ margin: 0, border: '1px solid #dfe1e7', borderRadius: 10, overflow: 'hidden', background: '#ffffff' }}>
                <img src={c.src} alt={c.alt} width={c.width} height={c.height} loading="lazy" style={{ display: 'block', width: '100%', height: 'auto' }} />
              </figure>
            ))}
          </div>
        )}

        {cs.metrics && cs.metrics.length > 0 && (
          <div style={{ marginTop: 8 }}>
            <div className="cs-table-wrap" style={{ overflowX: 'auto', border: '1px solid #dfe1e7', borderRadius: 10, background: '#ffffff' }}>
              <table className="cs-table">
                <thead>
                  <tr>{t.tableHead.map((h) => <th key={h}>{h}</th>)}</tr>
                </thead>
                <tbody>
                  {cs.metrics.map((m) => (
                    <tr key={m.metric}>
                      <td className="cs-metric">{m.metric}</td>
                      <td data-label={t.tableHead[1]}>{m.before}</td>
                      <td data-label={t.tableHead[2]} style={{ fontWeight: 600, color: '#0d0d12' }}>{m.after}</td>
                      <td data-label={t.tableHead[3]} style={{ fontWeight: 700, color: '#15803d' }}>{m.change ?? '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {cs.metricsNote && (
              <p style={{ fontSize: 13.5, color: '#666d80', lineHeight: 1.6, margin: '12px 0 0' }}>{cs.metricsNote}</p>
            )}
          </div>
        )}

        {cs.quote && (
          <figure style={{
            margin: '40px 0 0', background: '#f8fafb', border: '1px solid #dfe1e7',
            borderLeft: `3px solid ${ACCENT}`, borderRadius: 12, padding: '26px 28px',
          }}>
            <blockquote style={{ margin: 0, fontSize: 18, color: '#0d0d12', lineHeight: 1.65, fontWeight: 500, letterSpacing: '-0.01em' }}>
              {t.lang === 'pl' ? '„' : '“'}{cs.quote.text}{'”'}
            </blockquote>
            <figcaption style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 18 }}>
              {cs.quote.photo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={cs.quote.photo} alt="" width={44} height={44} loading="lazy" style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover' }} />
              )}
              <span>
                <span style={{ display: 'block', fontSize: 15, fontWeight: 700, color: '#0d0d12' }}>{cs.quote.author}</span>
                <span style={{ display: 'block', fontSize: 13.5, color: '#666d80' }}>{cs.quote.role}</span>
              </span>
            </figcaption>
          </figure>
        )}
      </Section>

      {/* WNIOSKI */}
      <Section id={t.ids.takeaways} bg="#f8fafb">
        <SectionLabel>{t.labelTakeaways}</SectionLabel>
        <H2>{cs.takeawaysHeading}</H2>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {cs.takeaways.map((item) => (
            <li key={item.slice(0, 32)} style={{ display: 'flex', alignItems: 'flex-start', gap: 11, fontSize: 15.5, color: '#36394a', lineHeight: 1.7 }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#15803d" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 5 }} aria-hidden>
                <path d="M5 13l4 4L19 7" />
              </svg>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* FAQ */}
      {hasFaq && (
        <Section id={t.ids.faq} bg="#ffffff">
          <SectionLabel>{t.labelQuestions}</SectionLabel>
          <H2>{t.faqHeading}</H2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {cs.faq!.map((item) => (
              <div key={item.q} style={{ background: '#f8fafb', border: '1px solid #dfe1e7', borderRadius: 12, padding: '20px 24px' }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: '#0d0d12', letterSpacing: '-0.02em', margin: '0 0 8px' }}>{item.q}</h3>
                <p style={{ fontSize: 15, color: '#36394a', lineHeight: 1.7, margin: 0 }}>{item.a}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* CTA + POZOSTALE */}
      <section style={{ background: hasFaq ? '#f8fafb' : '#ffffff', padding: '72px 0 88px' }}>
        <div style={WRAP}>
          <div className="reveal" style={revealStyle()}>
            <div style={{ textAlign: 'center' }}>
              <H2>{t.ctaHeading}</H2>
              <p style={{ fontSize: 16.5, color: '#36394a', lineHeight: 1.7, margin: '0 auto 26px', maxWidth: 560 }}>{t.ctaText}</p>
              <CtaButton href={ctaHref} label={t.cta} />
            </div>

            {others.length > 0 && (
              <div style={{ marginTop: 56, paddingTop: 36, borderTop: '1px solid #dfe1e7' }}>
                <h3 style={{ fontSize: 13, fontWeight: 700, color: '#818898', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 16px' }}>
                  {t.otherHeading}
                </h3>
                <div className="cs-grid">
                  {others.slice(0, 3).map((o) => <CaseStudyCard key={o.slug} cs={o} t={t} />)}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <CaseStudyStyles />
    </div>
  );
}

/** Karta na hubie i w „Pozostale case study". */
export function CaseStudyCard({ cs, t }: { cs: CaseStudyData; t: CaseStudyStrings }) {
  return (
    <a href={`${t.basePath}/${cs.slug}`} className="card-lift" style={{
      background: '#ffffff', border: '1px solid #dfe1e7', borderRadius: 12,
      padding: '22px 22px 20px', display: 'flex', flexDirection: 'column', textDecoration: 'none', height: '100%',
    }}>
      <span style={{ fontSize: 12, fontWeight: 600, color: '#818898', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{cs.client}</span>
      <span style={{
        fontSize: 28, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.1, margin: '12px 0 2px', color: ACCENT,
      }}>
        {cs.card.kpi.value}
      </span>
      <span style={{ fontSize: 13, color: '#666d80', marginBottom: 14 }}>{cs.card.kpi.label}</span>
      <span style={{ fontSize: 14.5, color: '#36394a', lineHeight: 1.6, flexGrow: 1 }}>{cs.card.summary}</span>
      <span style={{ fontSize: 14, fontWeight: 600, color: ACCENT, marginTop: 16 }}>{t.readMore} →</span>
    </a>
  );
}

export function CaseStudyStyles() {
  return (
    <style>{`
      .cs-kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px; margin-bottom: 26px; }
      /* Karta faktow jako tabelka „etykieta | wartosc" w dwoch kolumnach. Luzna siatka 3 kolumn
         (etykieta nad wartoscia, bez ramek) byla nieczytelna - nie bylo widac, co do czego nalezy. */
      .cs-facts { display: grid; grid-template-columns: 1fr 1fr; column-gap: 32px; margin: 0; padding: 4px 22px; background: #fff; border: 1px solid #dfe1e7; border-radius: 12px; }
      .cs-facts > div { display: grid; grid-template-columns: 112px 1fr; gap: 14px; align-items: baseline; padding: 13px 0; border-top: 1px solid #eceff3; }
      .cs-facts > div:nth-child(-n+2) { border-top: none; }
      .cs-facts dt { font-size: 13px; font-weight: 600; color: #666d80; margin: 0; }
      .cs-facts dd { font-size: 15px; color: #0d0d12; line-height: 1.5; margin: 0; }
      .cs-table { width: 100%; border-collapse: collapse; min-width: 520px; }
      .cs-table th { text-align: left; font-size: 11px; font-weight: 700; color: #818898; text-transform: uppercase; letter-spacing: 0.06em; padding: 12px 16px; border-bottom: 1px solid #dfe1e7; background: #f8fafb; white-space: nowrap; }
      .cs-table td { font-size: 14.5px; color: #36394a; line-height: 1.5; padding: 13px 16px; vertical-align: top; border-top: 1px solid #eceff3; }
      .cs-table tr:first-child td { border-top: none; }
      .cs-table td.cs-metric { font-weight: 600; color: #0d0d12; }
      .cs-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
      @media (max-width: 760px) { .cs-grid { grid-template-columns: 1fr; } }
      @media (max-width: 560px) {
        .cs-facts { grid-template-columns: 1fr; padding: 2px 16px; }
        .cs-facts > div { grid-template-columns: 96px 1fr; gap: 12px; padding: 11px 0; }
        .cs-facts > div:nth-child(2) { border-top: 1px solid #eceff3; }
        /* Kafelki KPI w poziomie: liczba z lewej, opis z prawej - trzy kafelki jeden pod drugim
           zajmowaly caly pierwszy ekran telefonu. */
        .cs-kpis { gap: 8px; }
        .cs-kpi { display: flex; align-items: center; gap: 14px; padding: 14px 16px !important; }
        .cs-kpi-value { flex-shrink: 0; min-width: 96px; font-size: 1.5rem !important; }
        .cs-kpi-label { margin-top: 0 !important; }
        /* Tabela -> karty: przy przewijaniu w bok widac bylo tylko kolumne z nazwa wskaznika,
           a liczby (sedno case study) chowaly sie poza krawedzia. */
        .cs-table-wrap { overflow-x: visible !important; }
        .cs-table { min-width: 0; }
        .cs-table thead { display: none; }
        .cs-table tr { display: grid; grid-template-columns: repeat(3, 1fr); padding: 12px 14px; border-top: 1px solid #eceff3; }
        .cs-table tr:first-child { border-top: none; }
        .cs-table td { display: block; padding: 0; border: none !important; }
        .cs-table td.cs-metric { grid-column: 1 / -1; margin-bottom: 8px; }
        .cs-table td[data-label]::before {
          content: attr(data-label); display: block; font-size: 10.5px; font-weight: 700; color: #818898;
          text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 2px;
        }
      }
    `}</style>
  );
}
