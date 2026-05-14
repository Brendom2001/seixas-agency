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
      className="px-6 py-24 relative overflow-hidden"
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
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-[#6366F1]/25 bg-[#6366F1]/10 px-4 py-1.5 text-sm font-medium text-[#818CF8]">
            Como funciona
          </span>
          <h2 className="font-heading text-3xl font-bold text-[#F9FAFB] sm:text-4xl">
            Simples assim
          </h2>
        </motion.div>

        {/* Steps — desktop: horizontal timeline, mobile: vertical */}
        <div className="relative">
          {/* Connecting line — desktop only */}
          <div className="absolute top-12 left-0 right-0 hidden h-px bg-gradient-to-r from-transparent via-[#6366F1]/30 to-transparent lg:block" />

          <div className="grid gap-10 lg:grid-cols-3 lg:gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.65, ease: 'easeOut', delay: i * 0.15 }}
                className="relative flex flex-col items-center text-center lg:items-center"
              >
                {/* Vertical connector line — mobile only */}
                {i < steps.length - 1 && (
                  <div className="absolute left-6 top-14 h-full w-px bg-gradient-to-b from-[#6366F1]/30 to-transparent lg:hidden" />
                )}

                {/* Step circle */}
                <div
                  className="relative z-10 mb-6 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#6366F1] bg-[#0D0D0D] text-lg font-bold font-heading text-[#6366F1]"
                  style={{ boxShadow: '0 0 20px rgba(99,102,241,0.3)' }}
                >
                  {step.number}
                </div>

                {/* Icon */}
                <div className="mb-4 text-4xl">{step.icon}</div>

                {/* Content */}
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
