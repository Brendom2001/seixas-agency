import { motion } from 'framer-motion'

const steps = [
  {
    number: '01',
    icon: '💬',
    title: 'Você nos chama no WhatsApp',
    desc: 'Entendemos seu negócio, público e objetivo em uma conversa rápida. Sem formulários complicados.',
  },
  {
    number: '02',
    icon: '🎨',
    title: 'Criamos sua página do zero',
    desc: 'Design, textos e estrutura focados em converter visitantes em clientes — feito para o seu segmento.',
  },
  {
    number: '03',
    icon: '🚀',
    title: 'Seu site no ar em até 7 dias',
    desc: 'Entregamos tudo configurado, com domínio e hospedagem prontos. É só começar a receber clientes.',
  },
]

export default function HowItWorksSection() {
  return (
    <section
      className="px-6 py-16 lg:py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0D0D0D 0%, #111827 100%)' }}
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-[#6366F1] opacity-[0.04] blur-[120px]" />
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-12 lg:mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-[#6366F1]/25 bg-[#6366F1]/10 px-4 py-1.5 text-sm font-medium text-[#818CF8]">
            Como funciona
          </span>
          <h2 className="font-heading text-3xl font-bold text-[#F9FAFB] sm:text-4xl">
            Simples assim
          </h2>
        </motion.div>

        {/* ── Mobile: timeline vertical alinhada ── */}
        <div className="lg:hidden space-y-0">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: i * 0.12 }}
              className="flex gap-5"
            >
              {/* Coluna esquerda: círculo + linha conectora */}
              <div className="flex flex-col items-center flex-shrink-0">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#6366F1] bg-[#0D0D0D] font-heading text-lg font-bold text-[#6366F1] z-10"
                  style={{ boxShadow: '0 0 20px rgba(99,102,241,0.3)' }}
                >
                  {step.number}
                </div>
                {/* Linha conectora — só aparece entre os steps */}
                {i < steps.length - 1 && (
                  <div className="mt-1 w-px flex-1 min-h-[40px] bg-gradient-to-b from-[#6366F1]/40 to-transparent" />
                )}
              </div>

              {/* Conteúdo à direita */}
              <div className={`flex-1 pt-1 ${i < steps.length - 1 ? 'pb-8' : ''}`}>
                <div className="mb-3 text-3xl">{step.icon}</div>
                <h3 className="font-heading mb-2 text-lg font-bold text-[#F9FAFB]">
                  {step.title}
                </h3>
                <p className="text-[#9CA3AF] leading-relaxed text-sm">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Desktop: timeline horizontal ── */}
        <div className="hidden lg:block relative">
          {/* Linha conectora horizontal */}
          <div className="absolute top-12 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#6366F1]/30 to-transparent" />

          <div className="grid lg:grid-cols-3 lg:gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.65, ease: 'easeOut', delay: i * 0.15 }}
                className="flex flex-col items-center text-center"
              >
                <div
                  className="relative z-10 mb-6 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#6366F1] bg-[#0D0D0D] font-heading text-lg font-bold text-[#6366F1]"
                  style={{ boxShadow: '0 0 20px rgba(99,102,241,0.3)' }}
                >
                  {step.number}
                </div>
                <div className="mb-4 text-4xl">{step.icon}</div>
                <h3 className="font-heading mb-3 text-xl font-bold text-[#F9FAFB]">
                  {step.title}
                </h3>
                <p className="text-[#9CA3AF] leading-relaxed text-sm max-w-xs">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
