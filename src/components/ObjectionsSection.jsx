import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const faqs = [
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
  {
    icon: '🔒',
    question: 'E se eu não gostar do resultado?',
    answer:
      'Trabalhamos com etapas de aprovação: você vê o layout antes de qualquer desenvolvimento e solicita ajustes. O projeto só avança quando você estiver satisfeito. Sem surpresas no final.',
  },
]

function ChevronIcon({ open }) {
  return (
    <motion.svg
      animate={{ rotate: open ? 180 : 0 }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      className="h-5 w-5 flex-shrink-0 text-[#6366F1]"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 8l5 5 5-5" />
    </motion.svg>
  )
}

export default function ObjectionsSection() {
  const [openIndex, setOpenIndex] = useState(0)

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i)

  return (
    <section
      className="px-6 py-16 lg:py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0D0D0D 0%, #111827 100%)' }}
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-[#6366F1] opacity-[0.04] blur-[100px]" />

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '30px' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mb-10 lg:mb-14 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-[#6366F1]/25 bg-[#6366F1]/10 px-4 py-1.5 text-sm font-medium text-[#818CF8]">
            Perguntas frequentes
          </span>
          <h2 className="font-heading text-3xl font-bold text-[#F9FAFB] sm:text-4xl">
            Você pode estar pensando...
          </h2>
        </motion.div>

        {/* Accordion */}
        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i
            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '20px' }}
                transition={{ duration: 0.45, ease: 'easeOut', delay: i * 0.06 }}
                className={`rounded-2xl border bg-[#111827] transition-colors duration-300 ${
                  isOpen ? 'border-[#6366F1]/40' : 'border-[#1F2937] hover:border-[#6366F1]/20'
                }`}
                style={isOpen ? { boxShadow: '0 0 25px rgba(99,102,241,0.08)' } : {}}
              >
                {/* Cabeçalho clicável */}
                <button
                  onClick={() => toggle(i)}
                  className="flex w-full items-center gap-4 p-6 text-left"
                  aria-expanded={isOpen}
                >
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[#6366F1]/15 text-2xl border border-[#6366F1]/20">
                    {faq.icon}
                  </div>
                  <h3 className="font-heading flex-1 text-base font-bold text-[#F9FAFB] sm:text-lg">
                    "{faq.question}"
                  </h3>
                  <ChevronIcon open={isOpen} />
                </button>

                {/* Conteúdo expansível */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="px-6 pb-6 pl-[76px]">
                        <p className="text-sm leading-relaxed text-[#9CA3AF]">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
