import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import { WhyUs, Steps, CTA } from './components/Sections'
import Testimonials from './components/Testimonials'
import { Floating } from './components/Effects'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
export default function App() {
  const [loading, setLoading] = useState(true)
  useEffect(() => { const t = setTimeout(() => setLoading(false), 900); return () => clearTimeout(t) }, [])
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {loading && <motion.div exit={{ opacity:0 }} className="fixed inset-0 z-[60] grid place-items-center bg-[#4e050c]" role="status" aria-label="Memuat">
          <motion.div animate={{ rotate:360 }} transition={{ repeat:Infinity, duration:.9, ease:'linear' }} className="size-12 rounded-full border-4 border-amber-400/20 border-t-amber-300"/>
        </motion.div>}
      </AnimatePresence>
      <Floating/>
      <Navbar/>
      <main><Hero/><Services/><WhyUs/><Steps/><Testimonials/><FAQ/><CTA/></main>
      <Footer/><WhatsAppButton/>
    </MotionConfig>)
}
