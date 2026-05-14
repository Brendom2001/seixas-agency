import { motion } from 'framer-motion'

const stats = [
  {
    icon: '🚀',
    number: '20+',
    label: 'sites entregues',
    desc: 'Projetos reais para negócios locais que precisavam aparecer online.',
  },
  {
    icon: '⚡',
    number: '7 dias',
    label: 'prazo médio',
    desc: 'Do briefing ao site no ar. Rápido, sem enrolação e sem surpresas.',
  },
  {
    icon: '📱',
    number: '100%',
    label: 'mobile first',
    desc: 'Todos os sites são criados pensando primeiro no celular — onde seu cliente está.',
  },
  {
    icon: '💬',
    number: '100%',
    label: 'integrado ao WhatsApp',
    desc: 'Cada projeto sai com botão e link direto para o WhatsApp do cliente.',
  },
]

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
    <section className="bg-[#111827] px-6 py-24">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-14 text-center"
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
              className="group relative overflow-hidden rounded-2xl border border-[#1F2937] bg-[#0D0D0D] p-6 transition-all duration-300 hover:border-[#6366F1]/40"
              style={{ transition: 'border-color 0.3s, box-shadow 0.3s' }}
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
              <div className="font-heading text-2xl font-bold text-[#6366F1] sm:text-3xl">
                {stat.number}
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
