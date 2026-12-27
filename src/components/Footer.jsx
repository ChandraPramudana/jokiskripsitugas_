import { nav, categories, hello } from '../data'
import Social from './Social'
import { Logo } from './Navbar'
export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#3a060b] px-5 pt-14 pb-24 text-sm text-orange-100/70">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-4">
        <div className="text-white"><Logo/><p className="mt-3 text-orange-100/70">Bantuan akademik, olah data, dan konsultasi revisi untuk mahasiswa.</p></div>
        <nav aria-label="Footer"><h3 className="mb-3 font-bold text-white">Navigasi</h3>{nav.map(([l,id]) => <a key={l} href={'#'+id} className="block py-1 hover:text-white">{l}</a>)}</nav>
        <div><h3 className="mb-3 font-bold text-white">Layanan</h3>{categories.map(c => <a key={c.id} href="#layanan" className="block py-1 hover:text-white">{c.title}</a>)}</div>
        <div><h3 className="mb-3 font-bold text-white">Kontak</h3><a href={hello} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp: 0858-4663-5543</a><Social className="mt-4"/></div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl border-t border-white/10 pt-6">Copyright © 2026 jokiskripsitugas_.</p>
    </footer>)
}
