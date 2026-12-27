import { motion, useScroll, useTransform } from 'framer-motion'
import { BookOpen, GraduationCap, PenLine, BarChart3, FileText, Star } from 'lucide-react'
const icons = [GraduationCap, BookOpen, PenLine, BarChart3, FileText, Star]
export function Floating() {
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0,1], [0,-180])
  return <motion.div style={{ y }} aria-hidden className="pointer-events-none fixed inset-x-0 top-0 h-[130vh]">
    {Array.from({ length:12 }, (_,i) => { const Icon = icons[i % 6]; return <motion.span key={i} className="absolute text-amber-300/15" style={{ left:`${(i*37)%95}%`, top:`${(i*53)%90}%` }}
      animate={{ y:[0,-28,0], rotate:[-12,12,-12] }} transition={{ duration:6+(i%5), repeat:Infinity, delay:i*.3 }}><Icon size={22+(i%3)*10}/></motion.span> })}
  </motion.div>
}
