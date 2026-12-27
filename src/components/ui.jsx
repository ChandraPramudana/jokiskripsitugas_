import { motion } from 'framer-motion'
export const Reveal = ({ children, delay = 0, className = '' }) => (
  <motion.div className={className} initial={{ opacity:0, y:32 }} whileInView={{ opacity:1, y:0 }}
    viewport={{ once:true, margin:'-60px' }} transition={{ duration:.6, delay }}>{children}</motion.div>)

export const Button = ({ href, children, ghost, className = '' }) => {
  const external = href.startsWith('http')
  return (
    <motion.a href={href} {...(external && { target:'_blank', rel:'noopener noreferrer' })}
      whileHover={{ y:-3, scale:1.02 }} whileTap={{ scale:.96 }}
      className={`shine relative overflow-hidden inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-200 ${ghost ? 'border border-white/20 hover:bg-white/10' : 'bg-gradient-to-r from-amber-300 to-amber-500 text-[#3a060b] shadow-lg shadow-amber-300/30'} ${className}`}>
      {children}
    </motion.a>)
}

export const Heading = ({ eyebrow, title, sub }) => (
  <Reveal className="mx-auto mb-12 max-w-2xl text-center">
    <p className="mb-3 text-sm font-bold text-amber-300">{eyebrow}</p>
    <motion.span aria-hidden initial={{ width:0 }} whileInView={{ width:64 }} viewport={{ once:true }} transition={{ duration:.8 }} className="mx-auto mb-4 block h-1 rounded-full bg-amber-300"/>
    <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl">{title}</h2>
    {sub && <p className="mt-4 text-orange-100/70">{sub}</p>}
  </Reveal>)
