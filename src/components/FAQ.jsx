import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { faqs } from '../data'
import { Heading } from './ui'
export default function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-20">
      <Heading eyebrow="FAQ" title="Pertanyaan umum" />
      {faqs.map(([q,a],i) => <div key={q} className="grad-border mb-3 rounded-2xl">
        <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 p-5 text-left font-bold">
          {q}<motion.span animate={{ rotate: open === i ? 45 : 0 }}><Plus size={20}/></motion.span></button>
        <AnimatePresence initial={false}>
          {open === i && <motion.div initial={{ height:0, opacity:0 }} animate={{ height:'auto', opacity:1 }} exit={{ height:0, opacity:0 }} className="overflow-hidden"><p className="px-5 pb-5 text-orange-100/70">{a}</p></motion.div>}
        </AnimatePresence>
      </div>)}
    </section>)
}
