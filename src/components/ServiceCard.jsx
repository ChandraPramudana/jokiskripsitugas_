import { motion } from 'framer-motion'
import { BarChart3, BookOpen, PenLine, Presentation, LayoutList, Palette, SearchCheck } from 'lucide-react'
import { order, ask } from '../data'
import { Button } from './ui'
import wa from '../assets/wa.webp'
const icons = { olah:BarChart3, skripsi:BookOpen, revisi:PenLine, akademik:Presentation, layout:LayoutList, desain:Palette, turnitin:SearchCheck }
export default function ServiceCard({ c, index }) {
  const Icon = icons[c.id], revisi = c.id === 'revisi', wide = true
  return (
    <motion.article initial={{ opacity:0, y:40 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, margin:'-50px' }}
      whileHover={{ y:-6 }} transition={{ duration:.45, delay:index*.05 }}
      className={`grad-border rounded-3xl p-6 shadow-xl shadow-black/30 md:p-8 ${wide ? 'lg:col-span-2' : ''}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <motion.span whileInView={{ rotate:[0,-12,12,0], scale:[.6,1.15,1] }} viewport={{ once:true }} transition={{ duration:.9, delay:.2 }} className="grid size-12 place-items-center rounded-2xl bg-amber-400/20 text-amber-300"><Icon/></motion.span>
        <span className="rounded-full bg-amber-300 px-3 py-1 text-xs font-extrabold text-[#3a060b]">{c.badge}</span>
      </div>
      <h3 className="mt-5 text-2xl font-extrabold">{c.title}</h3>
      <p className="mt-2 text-orange-100/70">{c.desc}</p>
      <ul className={`mt-6 grid gap-3 ${c.id === 'olah' ? 'md:grid-cols-3' : c.id === 'skripsi' ? 'md:grid-cols-2' : revisi ? '' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
        {c.items.map(([name,price]) => <li key={name} className={`transition duration-300 hover:-translate-y-1 hover:bg-white/10 flex flex-col gap-4 rounded-2xl bg-white/5 p-4 `}>
          <div><h4 className="font-bold">{name}</h4><p className="mt-1 text-lg font-extrabold text-amber-300">{price}</p></div>
          <Button href={revisi ? ask : order(name,price)} className={revisi ? '' : 'mt-auto'}><img src={wa} alt="" width="20" height="20"/>{revisi || price === 'Ask' ? 'Tanyakan Sekarang' : 'Pesan Sekarang'}</Button>
        </li>)}
      </ul>
    </motion.article>)
}
