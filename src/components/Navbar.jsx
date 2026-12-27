import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { nav, hello } from '../data'
import { Button } from './ui'
import wa from '../assets/wa.webp'
import mark from '../assets/mark.webp'
export const Logo = () => <a href="#home" className="flex items-center gap-2 text-base font-extrabold tracking-tight sm:text-lg"><img src={mark} alt="" className="h-8 w-auto"/><span>jokiskripsitugas<span className="text-amber-300">_</span></span></a>
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  useEffect(() => { const f = () => setScrolled(scrollY > 20); addEventListener('scroll', f, { passive:true }); f(); return () => removeEventListener('scroll', f) }, [])
  return (
    <motion.header initial={{ y:-90 }} animate={{ y:0 }} transition={{ delay:1 }}
      className={`fixed inset-x-0 top-0 z-40 transition-colors ${scrolled || open ? 'border-b border-white/10 bg-[#4e050c]/75 backdrop-blur-xl' : ''}`}>
      <motion.div style={{ scaleX:scrollYProgress }} className="h-0.5 origin-left bg-gradient-to-r from-amber-400 to-amber-200" />
      <nav aria-label="Utama" className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Logo />
        <ul className="hidden gap-7 text-sm text-orange-50/85 lg:flex">
          {nav.map(([l,id]) => <li key={l}><a className="hover:text-white" href={'#'+id}>{l}</a></li>)}
        </ul>
        <Button href={hello} className="max-lg:hidden"><img src={wa} alt="" width="20" height="20"/>Konsultasi WhatsApp</Button>
        <button className="p-2 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
          <motion.span key={String(open)} className="block" initial={{ rotate:-90, opacity:0 }} animate={{ rotate:0, opacity:1 }}>{open ? <X/> : <Menu/>}</motion.span>
        </button>
      </nav>
      <AnimatePresence>
        {open && <motion.div initial={{ height:0, opacity:0 }} animate={{ height:'auto', opacity:1 }} exit={{ height:0, opacity:0 }} className="overflow-hidden lg:hidden">
          <div className="flex flex-col gap-1 px-5 pb-5">
            {nav.map(([l,id]) => <a key={l} href={'#'+id} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 hover:bg-white/10">{l}</a>)}
            <Button href={hello}><img src={wa} alt="" width="20" height="20"/>Konsultasi WhatsApp</Button>
          </div>
        </motion.div>}
      </AnimatePresence>
    </motion.header>)
}
