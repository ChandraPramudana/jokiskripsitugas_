import ServiceCard from './ServiceCard'
import { categories } from '../data'
import { Heading } from './ui'
export default function Services() {
  return (
    <section id="layanan" className="mx-auto max-w-6xl px-5 py-20">
      <Heading eyebrow="Layanan" title="Pilih sesuai kebutuhanmu" sub="Setiap tombol membuka WhatsApp dengan pesan yang sudah terisi." />
      <div className="grid gap-6 lg:grid-cols-2">{categories.map((c,i) => <ServiceCard key={c.id} c={c} index={i}/>)}</div>
      <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-orange-100/70">*Harga dapat berubah sesuai tingkat kesulitan, jumlah halaman/data, ketentuan revisi, dan deadline. Harga final dikonfirmasi sebelum pengerjaan.</p>
    </section>)
}
