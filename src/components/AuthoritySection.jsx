import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  {
    icon: '🚀',
    value: 20,
    suffix: '+',
    label: 'sites entregues',
    desc: 'Projetos reais para negócios locais que precisavam aparecer online.',
  },
  {
    icon: '⚡',
    value: 7,
    suffix: ' dias',
    label: 'prazo médio',
    desc: 'Do briefing ao site no ar. Rápido, sem enrolação e sem surpresas.',
  },
  {
    icon: '📱',
    value: 100,
    suffix: '%',
    label: 'mobile first',
    desc: 'Todos os sites são criados pensando primeiro no celular — onde seu cliente está.',
  },
  {
    icon: '💬',
    value: 100,
    suffix: '%',
    label: 'integrado ao WhatsApp',
    desc: 'Cada projeto sai com botão e link direto para o WhatsApp do cliente.',
  },
]

function AnimatedCounter({ value, suffix, duration = 1600 }) {
  const ref = useRef(null)
  const frameRef = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return
    let startTime = null

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      // Ease-out cubic para desacelerar no final
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * value))
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(step)
      } else {
        setCount(value)
      }
    }

    frameRef.current = requestAnimationFrame(step)
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
    }
  }, [isInView, value, duration])

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const item = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
}

export default function AuthoritySection() {
  return (
    <section className="bg-[#111827] px-6 py-16 lg:py-24">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-10 lg:mb-14 text-center"
        >
          <h2 className="font-heading text-3xl font-bold text-[#F9FAFB] sm:text-4xl">
            Por que negócios locais escolhem a{' '}
            <span className="text-[#6366F1]">Seixas Agency</span>
          </h2>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={item}
              whileHover={{ scale: 1.03 }}
              className="group relative overflow-hidden rounded-2xl border border-[#1F2937] bg-[#0D0D0D] p-4 sm:p-6 transition-all duration-300 hover:border-[#6366F1]/40"
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 0 30px rgba(99,102,241,0.15)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {/* Glow corner */}
              <div className="pointer-events-none absolute -top-10 -right-10 h-24 w-24 rounded-full bg-[#6366F1] opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-10" />

              <div className="mb-3 text-3xl">{stat.icon}</div>

              {/* Número animado */}
              <div className="font-heading text-2xl font-bold text-[#6366F1] sm:text-3xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>

              <div className="mb-2 font-heading text-sm font-semibold text-[#F9FAFB]">
                {stat.label}
              </div>
              <p className="text-xs leading-relaxed text-[#9CA3AF] hidden sm:block">{stat.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
