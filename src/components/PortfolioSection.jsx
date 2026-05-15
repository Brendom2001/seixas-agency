import { motion } from 'framer-motion'
import { WA_MAIN } from '../constants'

const projects = [
  {
    tag: 'Odontologia',
    title: 'Clínica odontológica em Sapiranga',
    desc: 'Landing page com agendamento direto pelo WhatsApp, depoimentos e galeria de procedimentos.',
    image: 'https://images.unsplash.com/photo-1629909615184-74f495363b67?w=600&q=80',
    stat: '+4 pacientes/mês',
  },
  {
    tag: 'Nutrição',
    title: 'Consultório de nutrição esportiva',
    desc: 'Página de captação com formulário de leads integrado, depoimentos reais e botão de contato.',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&q=80',
    stat: '+60% agendamentos',
  },
  {
    tag: 'Estética',
    title: 'Clínica de estética e bem-estar',
    desc: 'Design premium com portfólio de procedimentos, FAQ e CTA de alta conversão.',
    image: 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=600&q=80',
    stat: 'ROI em 2 semanas',
  },
]

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
}

const item = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
}

export default function PortfolioSection() {
  return (
    <section
      className="px-6 py-16 lg:py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #100D1C 0%, #09080F 100%)' }}
    >
      {/* Glow de fundo */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-[#8B5CF6] opacity-[0.04] blur-[130px]" />

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '30px' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mb-10 lg:mb-14 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-[#8B5CF6]/25 bg-[#8B5CF6]/10 px-4 py-1.5 text-sm font-medium text-[#A78BFA]">
            Projetos entregues
          </span>
          <h2 className="font-heading text-3xl font-bold text-[#F9FAFB] sm:text-4xl">
            Sites que já estão{' '}
            <span className="text-[#8B5CF6]">gerando resultado</span>
          </h2>
          <p className="mt-4 text-[#9CA3AF] max-w-lg mx-auto text-base">
            Cada projeto é único e desenvolvido para o segmento específico do cliente.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '30px' }}
          className="grid gap-6 lg:grid-cols-3"
        >
          {projects.map((proj) => (
            <motion.div
              key={proj.title}
              variants={item}
              className="group rounded-2xl border border-[#1E1830] bg-[#09080F] overflow-hidden transition-[border-color,box-shadow] duration-300 hover:border-[#8B5CF6]/35"
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 0 35px rgba(139,92,246,0.13)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {/* Imagem com zoom no hover */}
              <div className="relative overflow-hidden h-48">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Tag sobre a imagem */}
                <div className="absolute top-3 left-3">
                  <span className="rounded-full bg-[#8B5CF6]/90 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
                    {proj.tag}
                  </span>
                </div>
                {/* Stat badge — canto inferior direito */}
                <div className="absolute bottom-3 right-3 rounded-xl border border-white/10 bg-black/60 px-3 py-1.5 backdrop-blur-sm">
                  <span className="text-xs font-bold text-[#A78BFA]">{proj.stat}</span>
                </div>
                {/* Gradiente na base da imagem */}
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#09080F] to-transparent" />
              </div>

              {/* Conteúdo */}
              <div className="p-6">
                <h3 className="font-heading mb-2 text-base font-bold text-[#F9FAFB] leading-snug">
                  {proj.title}
                </h3>
                <p className="mb-5 text-sm leading-relaxed text-[#9CA3AF]">{proj.desc}</p>

                <a
                  href={WA_MAIN}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#8B5CF6] transition-colors duration-200 hover:text-[#A78BFA]"
                >
                  Quero um similar
                  <span className="transition-transform duration-200 group-hover:translate-x-1 inline-block">
                    →
                  </span>
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
