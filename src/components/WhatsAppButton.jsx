import { motion } from 'framer-motion'
import wa from '../assets/wa.webp'
import { hello } from '../data'
export default function WhatsAppButton() {
  return <motion.a href={hello} target="_blank" rel="noopener noreferrer" aria-label="Chat WhatsApp"
    initial={{ scale:0 }} animate={{ scale:1 }} transition={{ delay:1.4, type:'spring' }} whileHover={{ scale:1.12 }} whileTap={{ scale:.92 }}
    className="fixed right-5 bottom-5 z-50 grid size-14 place-items-center rounded-full drop-shadow-xl"><img src={wa} alt="" width="56" height="56"/></motion.a>
}
