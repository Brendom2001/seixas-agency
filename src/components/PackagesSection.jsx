import { motion } from 'framer-motion'
import { WA_ESSENCIAL, WA_PROFISSIONAL, WA_PREMIUM } from '../constants'
import WhatsAppIcon from './WhatsAppIcon'

const packages = [
  {
    name: 'Essencial',
    highlight: false,
    badge: null,
    tagline: 'Ideal para quem quer começar a converter online.',
    waLink: WA_ESSENCIAL,
    features: [
      'Página de vendas completa',
      'Botão WhatsApp integrado',
      'Link na bio configurado',
      'Domínio configurado',
      'Design responsivo mobile',
      'Entrega em até 7 dias',
    ],
  },
  {
    name: 'Profissional',
    highlight: true,
    badge: 'Mais popular',
    tagline: 'Para negócios que querem mais resultados e controle.',
    waLink: WA_PROFISSIONAL,
    features: [
      'Tudo do Essencial',
      'Formulário de captação de leads',
      'Google Analytics configurado',
      'SEO básico otimizado',
      'Velocidade de carregamento otimizada',
      'Relatório de desempenho mensal',
    ],
  },
  {
    name: 'Premium',
    highlight: false,
    badge: null,
    tagline: 'Para quem quer a solução completa e sem preocupações.',
    waLink: WA_PREMIUM,
    features: [
      'Tudo do Profissional',
      'Integração de agendamento online',
      'Manutenção mensal inclusa',
      'Suporte prioritário via WhatsApp',
      'Atualizações de conteúdo',
      'Revisão de copy e textos',
    ],
  },
]

export default function PackagesSection() {
  return (
    <section className="bg-[#100D1C] px-6 py-16 lg:py-24">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '30px' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mb-10 lg:mb-14 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-[#8B5CF6]/25 bg-[#8B5CF6]/10 px-4 py-1.5 text-sm font-medium text-[#A78BFA]">
            O que está incluso
          </span>
          <h2 className="font-heading text-3xl font-bold text-[#F9FAFB] sm:text-4xl">
            Tudo que você precisa para começar a{' '}
            <span className="text-[#8B5CF6]">atrair clientes</span>
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-6 lg:grid-cols-3">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '20px' }}
              transition={{ duration: 0.45, ease: 'easeOut', delay: i * 0.07 }}
              className={`relative flex flex-col rounded-2xl border p-7 transition-[border-color,box-shadow] duration-300 ${
                pkg.highlight
                  ? 'border-[#8B5CF6] bg-[#09080F]'
                  : 'border-[#1E1830] bg-[#09080F] hover:border-[#8B5CF6]/30'
              }`}
              style={
                pkg.highlight
                  ? { boxShadow: '0 0 40px rgba(139,92,246,0.2)' }
                  : {}
              }
            >
              {/* Badge */}
              {pkg.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="rounded-full bg-[#8B5CF6] px-4 py-1 text-xs font-bold text-white">
                    {pkg.badge}
                  </span>
                </div>
              )}

              {/* Package name */}
              <h3 className="font-heading mb-2 text-2xl font-bold text-[#F9FAFB]">{pkg.name}</h3>
              <p className="mb-6 text-sm leading-relaxed text-[#9CA3AF]">{pkg.tagline}</p>

              {/* Divider */}
              <div className="mb-6 h-px bg-[#1E1830]" />

              {/* Features */}
              <ul className="mb-8 flex-1 space-y-3">
                {pkg.features.map((feat, fi) => (
                  <li key={fi} className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                        pkg.highlight
                          ? 'bg-[#8B5CF6]/30 text-[#A78BFA] border border-[#8B5CF6]/40'
                          : 'bg-[#1E1830] text-[#9CA3AF] border border-[#2E2245]'
                      }`}
                    >
                      ✓
                    </span>
                    <span className="text-sm text-[#F9FAFB]">{feat}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href={pkg.waLink}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl font-heading font-bold text-base transition-all duration-300 ${
                  pkg.highlight
                    ? 'bg-[#8B5CF6] text-white hover:bg-[#A78BFA]'
                    : 'border border-[#1E1830] bg-transparent text-[#F9FAFB] hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/10'
                }`}
                style={pkg.highlight ? { boxShadow: '0 0 20px rgba(139,92,246,0.35)' } : {}}
              >
                <WhatsAppIcon className="h-5 w-5" />
                Quero esse
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
