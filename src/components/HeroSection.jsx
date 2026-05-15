import { motion } from 'framer-motion'
import { WA_MAIN } from '../constants'
import WhatsAppIcon from './WhatsAppIcon'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut', delay },
  }),
}

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center px-6 py-24 lg:py-32 overflow-hidden"
      style={{ background: 'linear-gradient(140deg, #0D0D0D 0%, #0e1118 60%, #111827 100%)' }}
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] rounded-full bg-[#6366F1] opacity-[0.07] blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-[#818CF8] opacity-[0.05] blur-[90px]" />
      </div>

      <div className="relative max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left — Content */}
        <div>
          {/* Badge */}
          <motion.div
            initial="hidden"
            animate="visible"
            custom={0}
            variants={fadeUp}
            className="inline-flex items-center gap-2 mb-8 rounded-full border border-[#6366F1]/25 bg-[#6366F1]/10 px-4 py-2"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#6366F1]" />
            <span className="text-sm font-medium text-[#818CF8]">✦ Mais de 20 sites entregues</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial="hidden"
            animate="visible"
            custom={0.1}
            variants={fadeUp}
            className="font-heading mb-6 text-4xl font-bold leading-[1.08] text-[#F9FAFB] sm:text-5xl lg:text-[3.4rem]"
          >
            Seu negócio merece um site que{' '}
            <span className="gradient-text-animated">realmente traz clientes</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial="hidden"
            animate="visible"
            custom={0.22}
            variants={fadeUp}
            className="mb-8 text-lg leading-relaxed text-[#9CA3AF]"
          >
            Criamos páginas de alta conversão para clínicas, consultórios e negócios locais. Do design à entrega, sem complicação.
          </motion.p>

          {/* Bullets */}
          <motion.ul
            initial="hidden"
            animate="visible"
            custom={0.32}
            variants={fadeUp}
            className="mb-10 space-y-3"
          >
            {[
              'Entrega em até 7 dias',
              'Integrado ao WhatsApp',
              'Focado em converter visitantes em clientes',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border border-[#6366F1]/40 bg-[#6366F1]/15 text-xs font-bold text-[#818CF8]">
                  ✓
                </span>
                <span className="text-[#F9FAFB]">{item}</span>
              </li>
            ))}
          </motion.ul>

          {/* CTA */}
          <motion.a
            href={WA_MAIN}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.45, ease: 'easeOut' }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex min-h-[56px] items-center gap-3 rounded-2xl bg-[#6366F1] px-8 py-4 font-heading text-lg font-bold text-white transition-colors duration-300 hover:bg-[#818CF8]"
            style={{ boxShadow: '0 0 32px rgba(99,102,241,0.45)' }}
          >
            <WhatsAppIcon className="h-6 w-6 flex-shrink-0" />
            Quero um site que vende
          </motion.a>

          {/* Mini stats — apenas mobile (substitui o mockup que fica hidden) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease: 'easeOut' }}
            className="mt-10 grid grid-cols-3 gap-3 lg:hidden"
          >
            {[
              { number: '20+', label: 'sites entregues' },
              { number: '7 dias', label: 'prazo médio' },
              { number: '100%', label: 'mobile first' },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-[#1F2937] bg-[#111827] p-3 text-center"
              >
                <div className="font-heading text-base font-bold text-[#6366F1]">{s.number}</div>
                <div className="mt-0.5 text-[11px] leading-tight text-[#9CA3AF]">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right — Visual Mockup */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: 'easeOut' }}
          className="relative hidden lg:flex justify-center items-center"
        >
          <div className="relative">
            {/* Browser card */}
            <div
              className="w-[460px] overflow-hidden rounded-2xl border border-[#1F2937] bg-[#111827]"
              style={{ boxShadow: '0 0 70px rgba(99,102,241,0.12), 0 25px 60px rgba(0,0,0,0.5)' }}
            >
              {/* Browser chrome */}
              <div className="flex items-center gap-3 border-b border-[#1F2937] bg-[#0D0D0D] px-4 py-3">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-red-500/60" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500/60" />
                  <div className="h-3 w-3 rounded-full bg-green-500/60" />
                </div>
                <div className="ml-2 flex-1 rounded-md bg-[#1F2937] px-3 py-1 text-xs text-[#9CA3AF]">
                  clinicadra.com.br
                </div>
              </div>
              {/* Screenshot image */}
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&q=80"
                alt="Website de alta conversão"
                className="h-56 w-full object-cover"
              />
              {/* Content skeleton */}
              <div className="p-5 space-y-3">
                <div className="h-5 w-3/4 rounded-full bg-[#1F2937]" />
                <div className="h-3.5 w-full rounded-full bg-[#1F2937]" />
                <div className="h-3.5 w-5/6 rounded-full bg-[#1F2937]" />
                <div className="mt-5 flex items-center gap-3">
                  <div
                    className="h-10 w-36 rounded-xl border border-[#6366F1]/40 bg-[#6366F1]/20"
                  />
                  <div className="h-10 w-10 rounded-xl bg-[#1F2937]" />
                </div>
              </div>
            </div>

            {/* Floating badge — top right */}
            <div
              className="float absolute -top-5 -right-8 flex items-center gap-3 rounded-2xl border border-[#1F2937] bg-[#111827] px-4 py-3"
              style={{ boxShadow: '0 0 25px rgba(99,102,241,0.2)' }}
            >
              <span className="text-2xl">📈</span>
              <div>
                <div className="text-xs text-[#9CA3AF]">Novos clientes</div>
                <div className="text-sm font-bold text-[#6366F1]">+3 via WhatsApp</div>
              </div>
            </div>

            {/* Floating badge — bottom left */}
            <div
              className="float-slow absolute -bottom-5 -left-10 flex items-center gap-3 rounded-2xl border border-[#1F2937] bg-[#111827] px-4 py-3"
              style={{ boxShadow: '0 0 25px rgba(99,102,241,0.2)' }}
            >
              <span className="text-2xl">⚡</span>
              <div>
                <div className="text-xs text-[#9CA3AF]">Prazo de entrega</div>
                <div className="text-sm font-bold text-[#F9FAFB]">7 dias corridos</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
