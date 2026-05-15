const items = [
  { icon: '🦷', label: 'Odontologia' },
  { icon: '✨', label: 'Estética' },
  { icon: '🥗', label: 'Nutrição' },
  { icon: '🧠', label: 'Psicologia' },
  { icon: '✂️', label: 'Salões & Barbearias' },
  { icon: '🔧', label: 'Prestadores de Serviço' },
  { icon: '🏋️', label: 'Personal Trainers' },
  { icon: '👨‍⚕️', label: 'Fisioterapia' },
  { icon: '🏥', label: 'Clínicas Gerais' },
  { icon: '💼', label: 'Consultórios' },
]

// Duplica para loop contínuo sem falha de reset
const doubled = [...items, ...items]

export default function MarqueeSection() {
  return (
    <div className="relative overflow-hidden border-y border-[#1F2937] bg-[#0D0D0D] py-4">
      {/* Fade esquerda */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-[#0D0D0D] to-transparent" />
      {/* Fade direita */}
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-[#0D0D0D] to-transparent" />

      <div className="marquee-track" aria-hidden="true">
        {doubled.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-2 px-5 text-[#6B7280] whitespace-nowrap select-none"
          >
            <span className="text-xl leading-none">{item.icon}</span>
            <span className="text-sm font-medium">{item.label}</span>
            <span className="ml-4 text-[#374151]">·</span>
          </div>
        ))}
      </div>
    </div>
  )
}
