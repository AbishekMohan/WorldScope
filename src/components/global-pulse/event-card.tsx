import type { PulseEvent } from "@/data/global-pulse"

interface EventCardProps {
  event: PulseEvent
  isActive: boolean
  onSelect: (event: PulseEvent) => void
}

export function EventCard({ event, isActive, onSelect }: EventCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(event)}
      className="group w-full rounded-lg text-left transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.99]"
    >
      <span
        className={`grid min-h-[178px] grid-cols-[108px_minmax(0,1fr)] overflow-hidden rounded-lg ring-1 transition duration-500 ${
          isActive
            ? "bg-cyan-300/10 ring-cyan-200/30"
            : "bg-white/[0.025] ring-white/[0.07] group-hover:bg-white/[0.055] group-hover:ring-white/15"
        }`}
      >
        <span className="relative block min-h-full overflow-hidden">
          <img src={event.image.url} alt={event.image.alt} className="h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-[1.04] group-hover:opacity-100" />
          <span className="absolute inset-0 bg-gradient-to-r from-transparent to-[#08090b]/40" />
        </span>
        <span className="block p-4">
          <span className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded bg-white/[0.06] px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-zinc-400">
              {event.category}
            </span>
            <span className="font-mono text-xs text-zinc-500">{event.date}</span>
          </span>
          <span className="block text-base font-medium tracking-tight text-white">{event.title}</span>
          <span className="mt-2 line-clamp-2 block text-sm leading-6 text-zinc-400">{event.summary}</span>
          <span className="mt-4 block text-xs uppercase tracking-[0.18em] text-cyan-200/80">
            {event.country} / {event.signal}
          </span>
        </span>
      </span>
    </button>
  )
}
