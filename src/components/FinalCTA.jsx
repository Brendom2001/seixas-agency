import { motion } from 'framer-motion'
import { WA_MAIN } from '../constants'
import WhatsAppIcon from './WhatsAppIcon'

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden px-6 py-16 lg:py-28">
      {/* Gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, #1e1b4b 0%, #312e81 30%, #4338ca 60%, #6366f1 100%)',
        }}
      />

      {/* Noise overlay for depth */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Glow orbs */}
      <div className="pointer-events-none absolute -top-20 left-1/4 h-64 w-64 rounded-full bg-white opacity-[0.06] blur-[80px]" />
      <div className="pointer-events-none absolute -bottom-20 right-1/4 h-64 w-64 rounded-full bg-white opacity-[0.06] blur-[80px]" />

      <div className="relative max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '30px' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
            <span className="text-sm font-medium text-white/90">Resposta em até 1 hora</span>
          </div>

          <h2 className="font-heading mb-5 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Pronto para ter um site que{' '}
            <span className="text-white/80 italic">trabalha por você?</span>
          </h2>

          <p className="mb-10 text-lg leading-relaxed text-white/70">
            Fale com a gente agora e descubra qual solução faz mais sentido para o seu negócio.
          </p>

          {/* CTA Button */}
          <motion.a
            href={WA_MAIN}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="pulse-glow inline-flex min-h-[60px] items-center gap-3 rounded-2xl bg-white px-10 py-4 font-heading text-xl font-bold text-[#4338CA] transition-all duration-300 hover:bg-white/95"
          >
            <WhatsAppIcon className="h-7 w-7" />
            Quero um site que vende
          </motion.a>

          <p className="mt-5 text-sm text-white/50">
            Sem compromisso. Resposta em até 1 hora.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
