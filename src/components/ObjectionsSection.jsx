import { motion } from 'framer-motion'

const objections = [
  {
    icon: '📸',
    question: 'Já tenho Instagram, preciso mesmo de um site?',
    answer:
      'O Instagram distrai. Seu site tem um único objetivo: fazer o visitante entrar em contato com você. Sem distrações, sem concorrência no feed, sem algoritmo te prejudicando. É a diferença entre um ambiente que você controla e um que controlam por você.',
  },
  {
    icon: '💰',
    question: 'É muito caro?',
    answer:
      'Um site que traz 1 cliente novo já paga o investimento. E o seu fica no ar 24 horas por dia, 7 dias por semana, trabalhando por você enquanto você dorme, atende pacientes ou descansa com sua família.',
  },
  {
    icon: '⏱️',
    question: 'Demora muito para ficar pronto?',
    answer:
      'Nosso prazo médio é de 7 dias corridos. Você só precisa responder algumas perguntas sobre seu negócio e nós cuidamos do resto — design, textos, configuração, domínio e hospedagem.',
  },
]

export default function ObjectionsSection() {
  return (
    <section
      className="px-6 py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0D0D0D 0%, #111827 100%)' }}
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-[#6366F1] opacity-[0.04] blur-[100px]" />

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-14 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-[#6366F1]/25 bg-[#6366F1]/10 px-4 py-1.5 text-sm font-medium text-[#818CF8]">
            Tire suas dúvidas
          </span>
          <h2 className="font-heading text-3xl font-bold text-[#F9FAFB] sm:text-4xl">
            Você pode estar pensando...
          </h2>
        </motion.div>

        {/* Objection blocks */}
        <div className="max-w-3xl mx-auto space-y-5">
          {objections.map((obj, i) => (
            <motion.div
              key={obj.question}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: i * 0.1 }}
              className="rounded-2xl border border-[#1F2937] bg-[#111827] p-6 sm:p-8 transition-all duration-300 hover:border-[#6366F1]/25"
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 0 25px rgba(99,102,241,0.08)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[#6366F1]/15 text-2xl border border-[#6366F1]/20">
                  {obj.icon}
                </div>

                <div>
                  <h3 className="font-heading mb-3 text-lg font-bold text-[#F9FAFB]">
                    "{obj.question}"
                  </h3>
                  <p className="text-sm leading-relaxed text-[#9CA3AF]">{obj.answer}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
