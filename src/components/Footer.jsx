import WhatsAppIcon from './WhatsAppIcon'
import { WA_MAIN } from '../constants'

export default function Footer() {
  return (
    <footer className="border-t border-[#1F2937] bg-[#0D0D0D] px-6 py-12 pb-28 md:pb-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center gap-8 text-center sm:flex-row sm:items-start sm:justify-between sm:text-left">
          {/* Brand */}
          <div className="max-w-xs">
            <div className="font-heading mb-1 text-xl font-bold text-[#F9FAFB]">
              Seixas <span className="text-[#6366F1]">Agency</span>
            </div>
            <p className="text-sm text-[#9CA3AF]">Sites que convertem.</p>
          </div>

          {/* Contact */}
          <div className="space-y-2 text-sm text-[#9CA3AF]">
            <p className="flex items-center justify-center gap-2 sm:justify-start">
              <span>📍</span> Sapiranga, Rio Grande do Sul
            </p>
            <a
              href={WA_MAIN}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 text-[#25D366] transition-opacity duration-200 hover:opacity-80 sm:justify-start"
            >
              <WhatsAppIcon className="h-4 w-4" />
              +55 51 99389-3322
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 border-t border-[#1F2937] pt-6 text-center text-xs text-[#9CA3AF]">
          © 2025 Seixas Agency. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  )
}
