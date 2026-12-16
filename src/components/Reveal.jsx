import { motion } from 'framer-motion'

export default function Reveal({ children, delay = 0, className = '', as = 'div' }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </M>
  )
}

export function SectionHead({ kicker, title, children, center = true }) {
  return (
    <Reveal className={`mb-12 ${center ? 'text-center' : ''}`}>
      <p className="section-kicker mb-3">{kicker}</p>
      <h2 className="pixel echo-text text-4xl font-bold text-ink sm:text-5xl md:text-6xl">{title}</h2>
      {children && <p className={`mt-5 text-lg text-mut ${center ? 'mx-auto' : ''} max-w-2xl`}>{children}</p>}
    </Reveal>
  )
}
