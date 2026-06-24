// components/HeroSection.jsx
// Drop this into any React or Next.js project.
//
// Dependencies: none (uses inline styles + next/link if available)
// Font setup: add this to your _app.js or layout.js:
//   import { Playfair_Display, Inter } from 'next/font/google'
//   See the bottom of this file for font config.

import Link from 'next/link' // remove if not using Next.js, use <a> instead

// ─── Data — edit these to customise the section ───────────────────────────
const STATS = [
  { value: '$480', suffix: 'M+', label: 'Recovered for clients' },
  { value: '98',   suffix: '%',  label: 'Success rate' },
  { value: '25',   suffix: '+',  label: 'Years of experience' },
]

const ICONS = [
  {
    label: 'No-fee guarantee',
    desc: 'You pay nothing unless we win your case',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M10 2L4 5.5V11C4 14.5 6.8 17.8 10 18.5C13.2 17.8 16 14.5 16 11V5.5L10 2Z"
          stroke="#C8A96E" strokeWidth="1.2" fill="none" strokeLinejoin="round"/>
        <path d="M7 10L9 12L13 8" stroke="#C8A96E" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    label: 'Proven results',
    desc: 'Decades of verdicts & settlements',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <rect x="3" y="5" width="14" height="11" rx="2" stroke="#C8A96E" strokeWidth="1.2"/>
        <path d="M7 5V4C7 2.9 7.9 2 9 2H11C12.1 2 13 2.9 13 4V5" stroke="#C8A96E" strokeWidth="1.2" strokeLinecap="round"/>
        <path d="M7 10H13M7 13H11" stroke="#C8A96E" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: 'Personal attention',
    desc: 'Direct access to your attorney, always',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="10" cy="8" r="4" stroke="#C8A96E" strokeWidth="1.2"/>
        <path d="M4 17C4 14.2 6.7 12 10 12C13.3 12 16 14.2 16 17" stroke="#C8A96E" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
  },
]
// ──────────────────────────────────────────────────────────────────────────

export default function HeroSection() {
  return (
    <main style={s.page}>

      {/* Nav */}
      <nav style={s.nav} aria-label="Main navigation">
        <Link href="/" style={s.navLogo} aria-label="Hargrove and Associates home">
          <LogoMark />
          <span style={s.navBrand}>
            Hargrove <span style={s.navBrandAccent}>&</span> Associates
          </span>
        </Link>

        <ul style={s.navLinks} role="list">
          {['Practice areas', 'Case results', 'Our team', 'Resources'].map(item => (
            <li key={item}>
              <Link href={`/${item.toLowerCase().replace(' ', '-')}`} style={s.navLink}>
                {item}
              </Link>
            </li>
          ))}
        </ul>

        <Link href="/consultation" style={s.navCta}>Free consultation</Link>
      </nav>

      {/* Hero body */}
      <div style={s.heroBody}>

        {/* Left: copy */}
        <section style={s.heroLeft} aria-labelledby="hero-headline">
          <div style={s.eyebrow} aria-hidden="true">
            <div style={s.eyebrowLine} />
            <span style={s.eyebrowText}>Personal injury attorneys</span>
          </div>

          <h1 id="hero-headline" style={s.headline}>
            Justice is not<br />a matter of <em style={s.em}>luck.</em><br />
            It&apos;s a matter of<br /><em style={s.em}>preparation.</em>
          </h1>

          <p style={s.sub}>
            When insurance companies fight back, we fight harder. Over 25 years
            winning serious injury cases across the state — no fees unless we win.
          </p>

          <div style={s.ctaRow}>
            <Link href="/consultation" style={s.btnPrimary}>
              Get a free case review <span aria-hidden="true">→</span>
            </Link>
            <Link href="/results" style={s.btnGhost}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1"/>
                <path d="M6 8L7.5 9.5L10.5 6.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              View case results
            </Link>
          </div>

          <div style={s.statRow} aria-label="Firm statistics">
            {STATS.map(({ value, suffix, label }) => (
              <div key={label}>
                <div style={s.statNum}>
                  {value}<span style={s.statAccent}>{suffix}</span>
                </div>
                <div style={s.statLabel}>{label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Right: case card */}
        <aside style={s.heroRight} aria-label="Sample case status card">
          <div style={s.ring1} aria-hidden="true" />
          <div style={s.ring2} aria-hidden="true" />
          <CaseCard />
        </aside>
      </div>

      {/* Icon strip */}
      <div style={s.iconStrip} role="list" aria-label="Key firm benefits">
        {ICONS.map(({ label, desc, icon }, i) => (
          <div key={label} style={{ ...s.iconItem, ...(i > 0 ? s.iconItemBorder : {}) }} role="listitem">
            <div style={s.iconWrap}>{icon}</div>
            <div>
              <div style={s.iconLabel}>{label}</div>
              <div style={s.iconDesc}>{desc}</div>
            </div>
          </div>
        ))}
      </div>

    </main>
  )
}

// ─── Sub-components ───────────────────────────────────────────────────────

function LogoMark() {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
      <rect width="34" height="34" rx="7" fill="rgba(200,169,110,0.12)"/>
      <path d="M17 7L10 13V22H14V17H20V22H24V13L17 7Z" fill="#C8A96E" opacity="0.9"/>
      <rect x="13" y="22" width="8" height="4" rx="1" fill="#C8A96E" opacity="0.4"/>
    </svg>
  )
}

function CaseCard() {
  return (
    <div style={s.card} role="img" aria-label="Case tracking card showing a $1.2M settlement demand in the discovery phase">
      <div style={s.cardHeader}>
        <div style={s.cardIconWrap}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M9 2L3 5V10C3 13.3 5.6 16.4 9 17C12.4 16.4 15 13.3 15 10V5L9 2Z"
              stroke="#C8A96E" strokeWidth="1.2" fill="none" strokeLinejoin="round"/>
            <path d="M6.5 9L8 10.5L11.5 7" stroke="#C8A96E" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div>
          <div style={s.cardTitle}>Active case — Thompson v. Regional Transit</div>
          <div style={s.cardSub}>Motor vehicle accident · Filed Mar 2024</div>
        </div>
      </div>

      <div style={s.progressLabelRow}>
        <span style={s.progressLabelMuted}>Case progress</span>
        <span style={s.progressLabelGold}>Discovery phase</span>
      </div>
      <div style={s.progressTrack}>
        <div style={s.progressFill} />
      </div>
      <div style={s.progressSteps} aria-hidden="true">
        {['Filed', 'Discovery', 'Negotiation', 'Resolution'].map(step => (
          <span key={step} style={s.progressStep}>{step}</span>
        ))}
      </div>

      <div style={s.cardDivider} />

      <div style={s.settlementLabel}>Settlement demand</div>
      <div style={s.settlementRow}>
        <span style={s.settlementAmount}>$1.2M</span>
        <span style={s.settlementBadge}>Submitted</span>
      </div>

      <div style={s.cardNotice}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
          <circle cx="7" cy="7" r="6" stroke="#C8A96E" strokeWidth="1"/>
          <path d="M7 4.5V7.5L8.5 9" stroke="#C8A96E" strokeWidth="1" strokeLinecap="round"/>
        </svg>
        <span style={s.cardNoticeText}>Response expected within 14 days</span>
      </div>
    </div>
  )
}

// ─── Styles ───────────────────────────────────────────────────────────────
// All colours are hardcoded so the component works without a CSS framework.
// To use CSS variables instead, replace the hex values with var(--your-var).

const GOLD        = '#C8A96E'
const GOLD_DIM    = 'rgba(200,169,110,0.12)'
const GOLD_BORDER = 'rgba(200,169,110,0.2)'
const BG_MAIN     = '#0E1117'
const BG_PANEL    = '#16191F'
const BG_CARD     = '#1C2028'
const BORDER      = 'rgba(255,255,255,0.08)'
const BORDER_CARD = 'rgba(255,255,255,0.1)'
const TEXT        = 'rgba(255,255,255,0.85)'
const TEXT_MUTED  = 'rgba(255,255,255,0.45)'
const TEXT_FAINT  = 'rgba(255,255,255,0.3)'
const SERIF       = "'Playfair Display', Georgia, serif"
const SANS        = "'Inter', system-ui, sans-serif"

const s = {
  page: { background: BG_MAIN, borderRadius: 16, overflow: 'hidden', fontFamily: SANS },

  // nav
  nav:         { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 40px', borderBottom: `0.5px solid ${BORDER}`, flexWrap: 'wrap', gap: 12 },
  navLogo:     { display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' },
  navBrand:    { fontSize: 15, fontWeight: 500, color: '#fff', letterSpacing: '0.03em' },
  navBrandAccent: { color: GOLD },
  navLinks:    { display: 'flex', gap: 28, listStyle: 'none', margin: 0, padding: 0 },
  navLink:     { fontSize: 13, color: TEXT_MUTED, textDecoration: 'none', letterSpacing: '0.02em' },
  navCta:      { fontSize: 13, color: GOLD, border: `0.5px solid ${GOLD}`, padding: '7px 16px', borderRadius: 6, textDecoration: 'none', letterSpacing: '0.02em' },

  // hero layout
  heroBody:    { display: 'grid', gridTemplateColumns: '1fr 340px' },
  heroLeft:    { padding: '52px 40px', display: 'flex', flexDirection: 'column', justifyContent: 'center' },
  heroRight:   { position: 'relative', background: BG_PANEL, borderLeft: `0.5px solid ${BORDER}`, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 28, overflow: 'hidden' },

  // rings
  ring1: { position: 'absolute', width: 280, height: 280, top: -60, right: -60, borderRadius: '50%', border: `0.5px solid ${GOLD_BORDER}`, opacity: 0.4, pointerEvents: 'none' },
  ring2: { position: 'absolute', width: 380, height: 380, top: -110, right: -110, borderRadius: '50%', border: `0.5px solid ${GOLD_BORDER}`, opacity: 0.15, pointerEvents: 'none' },

  // eyebrow
  eyebrow:     { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 },
  eyebrowLine: { width: 28, height: 1, background: GOLD, flexShrink: 0 },
  eyebrowText: { fontSize: 11, color: GOLD, letterSpacing: '0.14em', textTransform: 'uppercase' },

  // headline
  headline:    { fontFamily: SERIF, fontSize: 46, fontWeight: 700, lineHeight: 1.12, color: '#fff', margin: '0 0 20px' },
  em:          { fontStyle: 'normal', color: GOLD },

  sub:         { fontSize: 14, color: TEXT_MUTED, lineHeight: 1.75, maxWidth: 380, margin: '0 0 36px' },

  // CTA
  ctaRow:      { display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' },
  btnPrimary:  { display: 'inline-flex', alignItems: 'center', gap: 10, background: GOLD, color: BG_MAIN, fontSize: 14, fontWeight: 500, padding: '13px 26px', borderRadius: 8, textDecoration: 'none', letterSpacing: '0.02em' },
  btnGhost:    { display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, color: TEXT_MUTED, textDecoration: 'none' },

  // stats
  statRow:     { display: 'flex', gap: 36, marginTop: 48, paddingTop: 28, borderTop: `0.5px solid ${BORDER}` },
  statNum:     { fontFamily: SERIF, fontSize: 24, fontWeight: 700, color: '#fff', lineHeight: 1.1 },
  statAccent:  { color: GOLD },
  statLabel:   { fontSize: 11, color: TEXT_FAINT, marginTop: 4, letterSpacing: '0.04em' },

  // case card
  card:            { position: 'relative', zIndex: 2, background: BG_CARD, border: `0.5px solid ${BORDER_CARD}`, borderRadius: 14, padding: 22, width: '100%', maxWidth: 278 },
  cardHeader:      { display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 18 },
  cardIconWrap:    { width: 36, height: 36, borderRadius: 8, background: GOLD_DIM, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  cardTitle:       { fontSize: 12, fontWeight: 500, color: TEXT, lineHeight: 1.4 },
  cardSub:         { fontSize: 11, color: TEXT_FAINT, marginTop: 3 },
  progressLabelRow:  { display: 'flex', justifyContent: 'space-between', marginBottom: 6 },
  progressLabelMuted: { fontSize: 11, color: TEXT_FAINT },
  progressLabelGold:  { fontSize: 11, color: GOLD, fontWeight: 500 },
  progressTrack:   { height: 4, background: 'rgba(255,255,255,0.07)', borderRadius: 2, marginBottom: 10 },
  progressFill:    { height: 4, width: '62%', borderRadius: 2, background: GOLD },
  progressSteps:   { display: 'flex', justifyContent: 'space-between', marginBottom: 14 },
  progressStep:    { fontSize: 10, color: 'rgba(255,255,255,0.2)' },
  cardDivider:     { height: 0.5, background: 'rgba(255,255,255,0.07)', margin: '14px 0' },
  settlementLabel: { fontSize: 11, color: TEXT_FAINT, marginBottom: 6 },
  settlementRow:   { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 },
  settlementAmount:{ fontFamily: SERIF, fontSize: 22, fontWeight: 700, color: GOLD },
  settlementBadge: { fontSize: 10, color: 'rgba(255,255,255,0.35)', background: 'rgba(255,255,255,0.05)', padding: '3px 8px', borderRadius: 4, letterSpacing: '0.04em' },
  cardNotice:      { display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', background: 'rgba(200,169,110,0.07)', border: `0.5px solid rgba(200,169,110,0.15)`, borderRadius: 8 },
  cardNoticeText:  { fontSize: 11, color: TEXT_MUTED },

  // icon strip
  iconStrip:      { display: 'flex', borderTop: `0.5px solid ${BORDER}` },
  iconItem:       { flex: 1, display: 'flex', alignItems: 'center', gap: 14, padding: '24px 20px' },
  iconItemBorder: { borderLeft: `0.5px solid ${BORDER}` },
  iconWrap:       { width: 40, height: 40, borderRadius: 10, background: GOLD_DIM, border: `0.5px solid ${GOLD_BORDER}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  iconLabel:      { fontSize: 13, fontWeight: 500, color: TEXT, marginBottom: 3 },
  iconDesc:       { fontSize: 11, color: TEXT_FAINT, lineHeight: 1.5 },
}

