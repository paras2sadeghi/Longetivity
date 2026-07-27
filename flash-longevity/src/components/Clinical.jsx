import Reveal, { SectionHead } from './Reveal.jsx'
import { glass, section, inner } from './glass.js'

const POINTS = [
  { t: 'Reviewed by licensed pharmacists', s: 'Every result is interpreted by a Canadian-licensed pharmacist — not an algorithm alone.', d: 'M12 3l7 3v6c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6z M9 12l2 2 4-4' },
  { t: 'Doctor-guided care', s: 'Physicians build the plan and adjust it as new results come in.', d: 'M8 3v3M16 3v3M4 8h16M6 6h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z' },
  { t: 'Your data stays private', s: 'Employers only ever see anonymized, aggregate trends — never individual results.', d: 'M5 11V7a5 5 0 0 1 10 0M4 11h12a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2z' },
]

export default function Clinical() {
  return (
    <section style={section}>
      <div style={inner}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }} className="clin-grid">
          <div>
            <SectionHead eyebrow="Backed by care" title="Built with clinical guidance and" em="pharmacy support." lede="Flash Longevity is a real health program, not a generic subscription. It's designed to make proactive health easier to understand — and easier to act on." />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {POINTS.map((p, i) => (
              <Reveal key={p.t} i={i} style={{ ...glass, borderRadius: 18, padding: 20, display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, flexShrink: 0, display: 'grid', placeItems: 'center', background: 'var(--teal-light)', color: 'var(--teal)' }}>
                  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d={p.d} /></svg>
                </div>
                <div><b style={{ fontSize: 15.5 }}>{p.t}</b><p style={{ color: 'var(--ink-soft)', fontSize: 13.5, lineHeight: 1.55, marginTop: 5 }}>{p.s}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
