import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const testimonials = [
  {
    name: 'Dra. Ana Lima',
    role: 'Dentista',
    city: 'Novo Hamburgo, RS',
    avatar: 'AL',
    avatarBg: '#6366F1',
    text: 'Em menos de uma semana tinha meu site no ar. Em 15 dias já recebi 3 novos pacientes pelo WhatsApp. O design ficou exatamente como eu imaginei, profissional e moderno.',
    stars: 5,
  },
  {
    name: 'Juliana Ferreira',
    role: 'Nutricionista',
    city: 'Sapiranga, RS',
    avatar: 'JF',
    avatarBg: '#818CF8',
    text: 'Profissional, rápida e entregou exatamente o que eu precisava. Meu agendamento aumentou muito depois que o site ficou no ar. Vale cada centavo investido.',
    stars: 5,
  },
  {
    name: 'Carlos Mendes',
    role: 'Fisioterapeuta',
    city: 'Canoas, RS',
    avatar: 'CM',
    avatarBg: '#4F46E5',
    text: 'Não entendia nada de site, mas tudo foi explicado e resolvido de forma simples. Em menos de 7 dias estava no ar. Super recomendo para qualquer profissional da saúde.',
    stars: 5,
  },
]

function StarRating() {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="h-4 w-4 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

function TestimonialCard({ t }) {
  return (
    <div className="flex flex-col rounded-2xl border border-[#1F2937] bg-[#0D0D0D] p-7 h-full">
      <StarRating />
      <p className="my-5 flex-1 text-sm leading-relaxed text-[#9CA3AF]">"{t.text}"</p>
      <div className="flex items-center gap-3 border-t border-[#1F2937] pt-5">
        <div
          className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full font-heading text-sm font-bold text-white"
          style={{ backgroundColor: t.avatarBg }}
        >
          {t.avatar}
        </div>
        <div>
          <div className="font-heading text-sm font-bold text-[#F9FAFB]">{t.name}</div>
          <div className="text-xs text-[#9CA3AF]">
            {t.role} · {t.city}
          </div>
        </div>
      </div>
    </div>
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

export default function TestimonialsSection() {
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState(1)

  const goTo = useCallback(
    (index) => {
      setDirection(index > active ? 1 : -1)
      setActive(index)
    },
    [active],
  )

  // Auto-advance no mobile (inofensivo no desktop pois o carrossel fica hidden)
  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1)
      setActive((prev) => (prev + 1) % testimonials.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [])

  const slideVariants = {
    enter: (dir) => ({ x: dir > 0 ? '60%' : '-60%', opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? '-60%' : '60%', opacity: 0 }),
  }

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
          <span className="mb-4 inline-block rounded-full border border-[#6366F1]/25 bg-[#6366F1]/10 px-4 py-1.5 text-sm font-medium text-[#818CF8]">
            Depoimentos
          </span>
          <h2 className="font-heading text-3xl font-bold text-[#F9FAFB] sm:text-4xl">
            O que nossos clientes dizem
          </h2>
        </motion.div>

        {/* ── Mobile: carrossel com slide ── */}
        <div className="lg:hidden">
          <div className="relative overflow-hidden min-h-[380px]">
            <AnimatePresence custom={direction} mode="wait" initial={false}>
              <motion.div
                key={active}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: 'easeInOut' }}
              >
                <TestimonialCard t={testimonials[active]} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots de navegação */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Ir para depoimento ${i + 1}`}
                className={`rounded-full transition-all duration-300 ${
                  i === active
                    ? 'w-6 h-2 bg-[#6366F1]'
                    : 'w-2 h-2 bg-[#374151] hover:bg-[#6366F1]/50'
                }`}
              />
            ))}
          </div>
        </div>

        {/* ── Desktop: grid de 3 colunas ── */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="hidden lg:grid lg:grid-cols-3 gap-6"
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={item}
              className="transition-all duration-300 hover:border-[#6366F1]/30"
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 0 30px rgba(99,102,241,0.1)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <TestimonialCard t={t} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
