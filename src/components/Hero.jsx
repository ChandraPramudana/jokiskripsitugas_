import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { hello } from '../data'
import { Button } from './ui'
import logo from '../assets/hero.webp'
export default function Hero() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0,700], [0,40])
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 md:pt-40">
      <div className="aurora absolute -inset-20" aria-hidden />
      <div className="relative mx-auto max-w-4xl px-5 text-center">
        <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ delay:1.1, duration:.7 }}>
          <motion.img style={{ y }} src={logo} alt="jokiin, Jasa Layanan Akademik" width="600" height="404" className="mx-auto mb-8 w-56 md:w-72" />
          <h1 className="text-[2.7rem] leading-[1.08] font-extrabold tracking-tight sm:text-6xl lg:text-6xl">{['Your','Academic','Journey,','Made','Easier.'].map((w,i) => <motion.span key={w} initial={{ opacity:0, y:40, rotate:6 }} animate={{ opacity:1, y:0, rotate:0 }}
              transition={{ delay:1.15+i*.12, type:'spring' }} className="inline-block whitespace-pre"><span className={i > 2 ? 'grad-text' : ''}>{w}</span>{' '}</motion.span>)}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-orange-50/85">Solusi cerdas untuk kebutuhan akademikmu. Mulai dari olah data, skripsi, hingga berbagai kebutuhan tugas kuliah. Praktis, fleksibel, dan terpercaya.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button href={hello}>Konsultasi Sekarang <ArrowRight size={16}/></Button>
            <Button href="#layanan" ghost>Lihat Layanan</Button>
          </div>
        </motion.div>
      </div>
    </section>)
}
