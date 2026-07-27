import Reveal, { SectionHead } from './Reveal.jsx'
import { glass, section, inner } from './glass.js'

const COLS = ['Flash Longevity', 'Other longevity tests', 'Existing benefits', 'Primary care']
const ROWS = [
  { label: 'No wait time', v: ['yes', 'Days', 'Days', 'Weeks'] },
  { label: 'Built for employers', v: ['yes', 'Rarely', 'Limited', 'no'] },
  { label: 'Biological-age estimate', v: ['yes', 'Sometimes', 'no', 'no'] },
  { label: 'Wearable sync', v: ['yes', 'Sometimes', 'no', 'no'] },
  { label: 'Personalized treatment', v: ['yes', 'Report only', 'Sometimes', 'Depends'] },
  { label: 'Same-day delivery', v: ['yes', 'no', 'no', 'no'] },
  { label: 'Simple reporting', v: ['yes', 'Sometimes', 'Fragmented', 'Fragmented'] },
  { label: 'Affordable', v: ['$25/mo', 'Often $$$', '—', 'Varies'] },
]

const Cell = ({ x, hero }) => {
  if (x === 'yes') return <span style={{ display: 'inline-grid', placeItems: 'center', width: 22, height: 22, borderRadius: 999, background: hero ? 'var(--teal)' : 'var(--teal-light)' }}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={hero ? '#fff' : 'var(--teal)'} strokeWidth="3"><path d="M5 12l5 5L20 7" /></svg></span>
  if (x === 'no') return <span style={{ color: 'rgba(18,32,29,.32)', fontSize: 18 }}>—</span>
  return <span className={x.includes('$') ? 'mono' : ''} style={{ fontSize: 13, fontWeight: hero ? 600 : 400, color: hero ? 'var(--teal-deep)' : 'var(--ink-soft)' }}>{x}</span>
}

export default function Comparison() {
  return (
    <section style={section}>
      <div style={inner}>
        <SectionHead eyebrow="Compare" title="A health benefit" em="like no other." lede="How Flash Longevity stacks up against the alternatives your team has today." />
        <Reveal style={{ ...glass, borderRadius: 22, padding: 8, marginTop: 44, overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 720 }}>
            <thead><tr>
              <th style={{ textAlign: 'left', padding: '16px 18px' }}></th>
              {COLS.map((c, i) => (
                <th key={c} style={{ padding: '16px 18px', textAlign: 'center', fontSize: 12.5, fontWeight: 600,
                  color: i === 0 ? 'var(--teal-deep)' : 'var(--ink-soft)',
                  background: i === 0 ? 'rgba(52,120,107,.08)' : 'transparent',
                  borderRadius: i === 0 ? '12px 12px 0 0' : 0 }}>{c}</th>
              ))}
            </tr></thead>
            <tbody>
              {ROWS.map((r, ri) => (
                <tr key={r.label} style={{ borderTop: '1px solid rgba(18,32,29,.07)' }}>
                  <td style={{ padding: '15px 18px', fontSize: 13.5, fontWeight: 500 }}>{r.label}</td>
                  {r.v.map((x, ci) => (
                    <td key={ci} style={{ padding: '15px 18px', textAlign: 'center',
                      background: ci === 0 ? 'rgba(52,120,107,.08)' : 'transparent',
                      borderRadius: ci === 0 && ri === ROWS.length - 1 ? '0 0 12px 12px' : 0 }}>
                      <Cell x={x} hero={ci === 0} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  )
}
