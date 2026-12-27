import { motion } from 'framer-motion'
import { socials, hello } from '../data'
import wa from '../assets/wa.webp'
import ig from '../assets/ig.webp'
import tiktok from '../assets/tiktok.webp'
const icons = { Instagram:ig, TikTok:tiktok, WhatsApp:wa }
export default function Social({ className = '' }) {
  return <div className={`flex gap-4 ${className}`}>{[['WhatsApp', hello], ...socials].map(([n,url]) =>
    <motion.a key={n} href={url} target="_blank" rel="noopener noreferrer" aria-label={n} whileHover={{ y:-5, scale:1.1 }}>
      <img src={icons[n]} alt="" width="44" height="44" className="size-11"/></motion.a>)}</div>
}
