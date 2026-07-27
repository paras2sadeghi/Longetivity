import Reveal, { SectionHead } from './Reveal.jsx'
import MagneticButton from './MagneticButton.jsx'
import { glass, section, inner } from './glass.js'

const INCLUDED = [
  'Annual lab test with 40+ biomarkers',
  'Biological-age estimate & progress tracking',
  'WHOOP & Apple Health sync',
  'Doctor + pharmacist reviewed plan',
  'Same-day delivery on recommendations',
  'Onboarding & rollout support for teams',
]

export default function Pricing() {
  return (
    <section style={section}>
      <div style={inner}>
        <SectionHead eyebrow="Flash Longevity · Program" title="One simple price," em="everything included." lede="A premium benefit designed to cut through the noise — clear signals, real guidance, and a path to better health." />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', maxWidth: 560, marginTop: 48 }}>
          <Reveal style={{ ...glass, borderRadius: 24, padding: 32 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span className="serif" style={{ fontSize: 60, lineHeight: 1, color: 'var(--teal-deep)' }}>$25</span>
              <span style={{ color: 'var(--ink-soft)', fontSize: 15 }}>per employee / month</span>
            </div>
            <p style={{ color: 'var(--ink-soft)', fontSize: 14, marginTop: 8 }}>No setup fee · Cancel anytime · Also available to individuals</p>
            <div style={{ height: 1, background: 'rgba(18,32,29,.1)', margin: '22px 0' }} />
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {INCLUDED.map((x, i) => (
                <Reveal key={x} i={i} as="li" y={12} style={{ display: 'flex', gap: 11, alignItems: 'center', fontSize: 14.5 }}>
                  <span style={{ width: 20, height: 20, borderRadius: 999, flexShrink: 0, display: 'grid', placeItems: 'center', background: 'var(--teal-light)' }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="3"><path d="M5 12l5 5L20 7" /></svg>
                  </span>{x}
                </Reveal>
              ))}
            </ul>
            <div style={{ marginTop: 26 }}><MagneticButton primary style={{ width: '100%' }}>Book a demo</MagneticButton></div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
