import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'
import { Tag, Zap, MessagesSquare, Shuffle, ArrowRight } from 'lucide-react'
import { categories, hello } from '../data'
import Social from './Social'
import { Heading, Reveal, Button } from './ui'

function Count({ to }) {
  const ref = useRef(null), seen = useInView(ref, { once:true }), [n,setN] = useState(0)
  useEffect(() => { if (seen) { const a = animate(0, to, { duration:1.2, onUpdate:v => setN(Math.round(v)) }); return () => a.stop() } }, [seen,to])
  return <span ref={ref}>{n}</span>
}
const why = [[Tag,'Harga transparan','Kisaran biaya tercantum sebelum kamu memesan.'],[Zap,'Proses praktis','Pilih layanan, kirim pesan, selesai.'],[MessagesSquare,'Komunikasi mudah','Semua diskusi lewat WhatsApp.'],[Shuffle,'Layanan fleksibel','Uji satuan sampai pendampingan per bab.']]
export function WhyUs() {
  return (
    <section id="tentang" className="mx-auto max-w-6xl px-5 py-20">
      <Heading eyebrow="Tentang Kami" title="Mengapa memilih kami?" sub="jokiskripsitugas_ menyediakan bantuan akademik, olah data, dan konsultasi revisi untuk mahasiswa." />
      <div className="mb-10 flex justify-center gap-12 text-center">
        {[[categories.length,'kategori'],[categories.reduce((s,c)=>s+c.items.length,0),'layanan']].map(([v,l]) => <p key={l}><strong className="grad-text block text-6xl font-extrabold"><Count to={v}/></strong>{l}</p>)}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {why.map(([Icon,t,d],i) => <Reveal key={t} delay={i*.1} className="grad-border rounded-3xl p-6"><Icon className="text-amber-200"/><h3 className="mt-4 font-bold">{t}</h3><p className="mt-2 text-sm text-orange-100/70">{d}</p></Reveal>)}
      </div>
    </section>)
}

export function Steps() {
  return (
    <section id="alur" className="mx-auto max-w-6xl px-5 py-20">
      <Heading eyebrow="Alur Pemesanan" title="Empat langkah saja" />
      <ol className="grid gap-6 md:grid-cols-4">
        {['Pilih layanan.','Klik tombol WhatsApp.','Konsultasikan kebutuhan.','Konfirmasi harga dan pengerjaan.'].map((s,i) => <li key={s}><Reveal delay={i*.12} className="border-t-2 border-amber-400 pt-4"><span className="text-4xl font-extrabold text-amber-300">{i+1}</span><p className="mt-2 font-bold">{s}</p></Reveal></li>)}
      </ol>
    </section>)
}

export function CTA() {
  return (
    <section className="px-5 py-20">
      <Reveal className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-red-800 to-[#3a060b] px-6 py-16 text-center">
        <div className="aurora absolute -inset-10" aria-hidden />
        <div className="relative">
          <h2 className="text-3xl font-extrabold md:text-5xl">Ready to Make Your Academic Life Easier?</h2>
          <p className="mx-auto mt-4 mb-8 max-w-xl text-amber-50">Jangan biarkan tugas akademik menghambat langkahmu. Konsultasikan kebutuhanmu sekarang.</p>
          <div className="mb-6"><p className=" inline-block rounded-full border border-amber-300/60 bg-amber-300/10 px-4 py-2 text-sm font-extrabold text-amber-300">Payment Boleh di Akhir</p></div>
          <Button href={hello}>Hubungi Kami <ArrowRight size={16}/></Button>
          <Social className="mt-8 justify-center"/>
        </div>
      </Reveal>
    </section>)
}
