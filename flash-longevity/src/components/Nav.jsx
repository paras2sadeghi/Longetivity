import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import logo from '../logo.js'
export default function Nav() {
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const on = () => setSolid(scrollY > 40)
    addEventListener('scroll', on, { passive: true }); return () => removeEventListener('scroll', on)
  }, [])
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .5, ease: [.22,1,.36,1] }}
      style={{
        position: 'fixed', inset: '0 0 auto 0', zIndex: 60, display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', padding: '16px 40px',
        background: solid ? 'rgba(255,255,255,.9)' : 'rgba(255,255,255,.32)',
        backdropFilter: 'blur(20px) saturate(1.3)', WebkitBackdropFilter: 'blur(20px) saturate(1.3)',
        borderBottom: `1px solid ${solid ? 'rgba(18,32,29,.08)' : 'rgba(255,255,255,.42)'}`,
        transition: 'background .3s, border-color .3s',
      }}>
      <a href="#" aria-label="Flash Pharmacy" style={{ display: 'flex', alignItems: 'center' }}>
        <img src={logo} alt="Flash Pharmacy" style={{ height: 30, display: 'block' }} />
      </a>
      <div style={{ display: 'flex', gap: 28, fontSize: 13.5, fontWeight: 500 }}>
        {['Pharmacy','Online Doctor','Medicine','For Teams'].map(l => <a key={l} href="#" style={{ opacity: .85 }}>{l}</a>)}
        <a href="#" style={{ color: 'var(--teal)' }}>Longevity</a>
      </div>
      <button style={{ background: 'var(--teal)', color: '#fff', border: 'none', borderRadius: 999, padding: '11px 22px', fontWeight: 600, fontSize: 13 }}>Book a demo</button>
    </motion.nav>
  )
}
