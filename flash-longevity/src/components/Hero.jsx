import { motion } from 'framer-motion'
import Particles from '../Particles.jsx'
import MagneticButton from './MagneticButton.jsx'
import heroImg from '../heroImg.js'

const ease = [.22,1,.36,1]
const rise = { hidden: { opacity: 0, y: 22 }, show: i => ({ opacity: 1, y: 0, transition: { duration: 1.1, ease, delay: .15 + i*.14 } }) }

const PILLARS = [
  { t: '24/7 online doctors', s: 'Talk to a physician in minutes', d: 'M8 3v3M16 3v3M4 8h16M6 6h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM12 12v4M10 14h4' },
  { t: 'Same-day delivery', s: 'Meds to their door, today', d: 'M3 7h11v8H3zM14 10h4l3 3v2h-7z' },
  { t: 'Longevity program', s: 'Track & lower biological age', d: 'M9 3h6M10 3v5l-4 8a3 3 0 0 0 3 4h6a3 3 0 0 0 3-4l-4-8V3M7.5 15h9' },
]

export default function Hero() {
  return (
    <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '130px 40px 70px', overflow: 'hidden' }}>
      {/* photo background, masked to dissolve into the fixed sky */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <img src={heroImg} alt="A happy person at a sunny picnic" style={{
          width: '100%', height: '100%', objectFit: 'cover', objectPosition: '82% 48%', transform: 'scale(1.05)',
          WebkitMaskImage: 'linear-gradient(to bottom,#000 70%,transparent 98%)', maskImage: 'linear-gradient(to bottom,#000 70%,transparent 98%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(94deg,rgba(255,255,255,.7) 0%,rgba(255,255,255,.42) 30%,rgba(255,255,255,.1) 50%,rgba(255,255,255,0) 64%)' }} />
      </div>

      {/* ambient light particles across the whole hero sky */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }}>
        <Particles reduced={matchMedia('(prefers-reduced-motion: reduce)').matches} />
      </div>

      <div style={{ position: 'relative', zIndex: 2, maxWidth: 1240, margin: '0 auto', width: '100%' }}>
        <div style={{ maxWidth: 640 }}>
          <motion.div custom={0} variants={rise} initial="hidden" animate="show"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 9, background: 'var(--glass)', border: '1px solid var(--glass-line)', color: 'var(--teal-deep)', borderRadius: 999, padding: '8px 16px', fontSize: 11.5, fontWeight: 500, letterSpacing: '.07em', textTransform: 'uppercase', backdropFilter: 'blur(12px)' }}>
            <span style={{ width: 6, height: 6, borderRadius: 50, background: 'var(--teal)' }} /> Flash for Teams
          </motion.div>

          <motion.h1 custom={1} variants={rise} initial="hidden" animate="show" className="serif"
            style={{ fontSize: 'clamp(44px,5.6vw,80px)', lineHeight: .99, letterSpacing: '-.025em', margin: '22px 0 0' }}>
            The healthcare benefit<br />your team will <em style={{ fontStyle: 'italic', color: 'var(--teal)' }}>actually use</em>.
          </motion.h1>

          <motion.p custom={2} variants={rise} initial="hidden" animate="show"
            style={{ maxWidth: 500, marginTop: 22, fontSize: 17, lineHeight: 1.6, color: 'var(--ink-soft)' }}>
            24/7 online doctors, same-day medication delivery, and a longevity program that tracks each employee's <b style={{ color: 'var(--ink)', fontWeight: 600 }}>biological age</b> and helps bring it down — all in one benefit they'll love.
          </motion.p>

          <motion.div custom={3} variants={rise} initial="hidden" animate="show" style={{ display: 'flex', gap: 12, marginTop: 32, flexWrap: 'wrap' }}>
            <MagneticButton primary>Book a demo</MagneticButton>
            <MagneticButton>See how it works</MagneticButton>
          </motion.div>

          <motion.div custom={4} variants={rise} initial="hidden" animate="show" style={{ marginTop: 16, fontSize: 13, color: 'var(--ink-soft)' }}>
            <strong style={{ color: 'var(--ink)', fontWeight: 600 }}>$25</strong> per employee, per month · No setup fee · Cancel anytime
          </motion.div>

          <div style={{ display: 'flex', gap: 10, marginTop: 30, maxWidth: 560, flexWrap: 'wrap' }}>
            {PILLARS.map((p, i) => (
              <motion.div key={p.t} custom={5+i} variants={rise} initial="hidden" animate="show"
                whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 160, damping: 22 }}
                style={{ flex: 1, minWidth: 160, display: 'flex', alignItems: 'center', gap: 11, padding: '13px 14px', borderRadius: 16,
                  background: 'linear-gradient(155deg,rgba(255,255,255,.52),rgba(255,255,255,.3))', border: '1px solid rgba(255,255,255,.66)',
                  backdropFilter: 'blur(16px) saturate(1.3)', WebkitBackdropFilter: 'blur(16px) saturate(1.3)',
                  boxShadow: '0 12px 30px -14px rgba(20,50,44,.28),inset 0 1px 0 rgba(255,255,255,.7)' }}>
                <div style={{ width: 36, height: 36, borderRadius: 11, flexShrink: 0, display: 'grid', placeItems: 'center', background: 'var(--teal-light)', color: 'var(--teal)', border: '1px solid rgba(52,120,107,.14)' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9"><path d={p.d} /></svg>
                </div>
                <div><b style={{ display: 'block', fontSize: 13, lineHeight: 1.15 }}>{p.t}</b><span style={{ fontSize: 11, color: 'var(--ink-soft)', lineHeight: 1.3 }}>{p.s}</span></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
