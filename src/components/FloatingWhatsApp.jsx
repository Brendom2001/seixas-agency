import { motion } from 'framer-motion'
import { WA_MAIN } from '../constants'
import WhatsAppIcon from './WhatsAppIcon'

export default function FloatingWhatsApp() {
  return (
    <>
      {/* Mobile: fixed bottom CTA bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 p-3 backdrop-blur-md bg-[#0D0D0D]/90 border-t border-[#1F2937]">
        <a
          href={WA_MAIN}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[52px] w-full items-center justify-center gap-3 rounded-xl bg-[#6366F1] font-heading text-base font-bold text-white transition-all duration-300 active:scale-95"
          style={{ boxShadow: '0 0 20px rgba(99,102,241,0.45)' }}
        >
          <WhatsAppIcon className="h-5 w-5 flex-shrink-0" />
          Quero um site que vende
        </a>
      </div>

      {/* Desktop: floating WhatsApp button */}
      <motion.a
        href={WA_MAIN}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2, duration: 0.5, ease: 'easeOut' }}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.95 }}
        className="hidden md:flex fixed bottom-8 right-8 z-50 h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl transition-all duration-300"
        style={{ boxShadow: '0 0 0 0 rgba(37, 211, 102, 0.5)' }}
        title="Falar no WhatsApp"
      >
        {/* Ping animation */}
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-30" />
        <WhatsAppIcon className="relative h-8 w-8" />
      </motion.a>
    </>
  )
}
