import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Biomarkers from './components/Biomarkers.jsx'
import Stats from './components/Stats.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Clinical from './components/Clinical.jsx'
import VideoWall from './components/VideoWall.jsx'
import Pricing from './components/Pricing.jsx'
import Comparison from './components/Comparison.jsx'
import CTA from './components/CTA.jsx'
import { useLenis, useReducedMotion } from './lib.jsx'

export default function App() {
  const reduced = useReducedMotion()
  useLenis(reduced)
  return (
    <>
      <Nav />
      <Hero />
      <Marquee />
      <Biomarkers />
      <Stats />
      <HowItWorks />
      <Clinical />
      <VideoWall />
      <Pricing />
      <Comparison />
      <CTA />
    </>
  )
}
