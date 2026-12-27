import { Quote } from 'lucide-react'
import { testimonials } from '../data'
import { Heading } from './ui'
export default function Testimonials() {
  const sample = testimonials.length === 0
  const items = sample ? [
    ['Harga sudah tercantum, jadi bisa hitung budget dulu.','Harga transparan'],
    ['Cukup pilih layanan, pesan WhatsApp sudah terisi otomatis.','Proses praktis'],
    ['Ceritakan kebutuhanmu dulu sebelum memutuskan memesan.','Konsultasi'],
    ['Uji data satuan tersedia mulai Rp15.000.','Olah Data'],
    ['Daftar isi, tabel, dan pustaka dirapikan per item.','Layouting'],
    ['Payment boleh di akhir.','Pembayaran'],
  ].map(([text,service]) => ({ text, service, name:'jokiskripsitugas_' })) : testimonials
  const Card = ({ t }) => (
    <figure className="grad-border w-72 shrink-0 rounded-3xl p-6 transition hover:-translate-y-2 sm:w-80">
      <div className="flex items-center justify-between"><Quote className="text-amber-300"/></div>
      <blockquote className="mt-4 min-h-16">{t.text}</blockquote>
      <figcaption className="mt-4 text-sm"><strong className="block">{t.name}</strong><span className="text-orange-100/70">{t.service}</span></figcaption>
    </figure>)
  return (
    <section id="testimoni" className="overflow-hidden py-20">
      <div className="px-5"><Heading eyebrow={sample ? 'Sekilas Layanan' : 'Testimoni'} title={sample ? 'Yang perlu kamu tahu' : 'Cerita dari pelanggan'} /></div>
      {[false,true].map(reverse => <div key={String(reverse)} className="marquee-wrap mb-5 overflow-hidden">
        <div className={`marquee flex w-max py-2 ${reverse ? 'marquee-reverse' : ''}`}>
          {[0,1].map(copy => <div key={copy} aria-hidden={copy === 1 || reverse} className="flex gap-5 pr-5">
            {[...items, ...items].slice(0, Math.max(items.length, 6)).map((t,i) => <Card key={i} t={t}/>)}
          </div>)}
        </div>
      </div>)}
    </section>)
}
