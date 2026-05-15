import { motion } from 'framer-motion'

const audiences = [
  { icon: '🦷', name: 'Clínicas odontológicas' },
  { icon: '✨', name: 'Clínicas estéticas' },
  { icon: '🥗', name: 'Nutricionistas' },
  { icon: '🧠', name: 'Psicólogos e terapeutas' },
  { icon: '✂️', name: 'Salões e barbearias' },
  { icon: '🔧', name: 'Prestadores de serviço' },
]

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const item = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: 'easeOut' } },
}

export default function TargetAudienceSection() {
  return (
    <section
      className="px-6 py-16 lg:py-24"
      style={{ background: 'linear-gradient(180deg, #111827 0%, #0D0D0D 100%)' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-4 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-[#6366F1]/25 bg-[#6366F1]/10 px-4 py-1.5 text-sm font-medium text-[#818CF8]">
            Para quem é
          </span>
          <h2 className="font-heading text-3xl font-bold text-[#F9FAFB] sm:text-4xl">
            Feito para quem não tem{' '}
            <span className="text-[#6366F1]">tempo a perder</span>
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="mb-10 lg:mb-14 text-center text-[#9CA3AF] text-base max-w-lg mx-auto"
        >
          Atendemos negócios locais que precisam de resultado, não de complicação.
        </motion.p>

        {/* Audience cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6"
        >
          {audiences.map((a) => (
            <motion.div
              key={a.name}
              variants={item}
              whileHover={{ scale: 1.05, y: -4 }}
              className="group flex flex-col items-center rounded-2xl border border-[#1F2937] bg-[#111827] p-4 sm:p-6 text-center transition-all duration-300 hover:border-[#6366F1]/30 cursor-default"
              style={{ transition: 'all 0.3s' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 0 25px rgba(99,102,241,0.12)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div className="mb-3 text-4xl transition-transform duration-300 group-hover:scale-110">
                {a.icon}
              </div>
              <span className="text-sm font-medium leading-tight text-[#F9FAFB]">{a.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
