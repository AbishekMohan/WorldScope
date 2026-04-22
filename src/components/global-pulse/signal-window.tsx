import { motion } from "framer-motion"
import type { CSSProperties } from "react"
import type { PulseEvent } from "@/data/global-pulse"

interface SignalWindowProps {
  event: PulseEvent
  index?: number
  isActive?: boolean
  floating?: boolean
  onClose: (id: string) => void
  onFocus?: (event: PulseEvent) => void
}

const urgencyStyles: Record<PulseEvent["urgency"], string> = {
  Low: "text-zinc-300 ring-white/10",
  Medium: "text-cyan-100 ring-cyan-200/25",
  High: "text-amber-100 ring-amber-200/25",
  Critical: "text-red-100 ring-red-200/25",
}

export function SignalWindow({
  event,
  index = 0,
  isActive = false,
  floating = false,
  onClose,
  onFocus,
}: SignalWindowProps) {
  const floatingStyle: CSSProperties | undefined = floating
    ? {
        top: 92 + index * 34,
        right: 24 + index * 18,
      }
    : undefined

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 22, scale: 0.98, filter: "blur(10px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -16, scale: 0.98, filter: "blur(10px)" }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      style={floatingStyle}
      className={[
        "pointer-events-auto overflow-hidden rounded-lg border bg-[#090b0d]/92 text-left shadow-[0_28px_80px_rgba(0,0,0,0.38)] backdrop-blur-2xl",
        "border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]",
        isActive ? "ring-1 ring-cyan-200/30" : "ring-1 ring-white/[0.04]",
        floating ? "absolute w-[448px] max-w-[calc(100vw-48px)]" : "w-full",
      ].join(" ")}
      onMouseDown={() => onFocus?.(event)}
    >
      <button
        type="button"
        aria-label={`Close ${event.title}`}
        onClick={() => onClose(event.id)}
        className="absolute right-3 top-3 z-[1] grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-[#090b0d]/82 text-lg leading-none text-zinc-300 backdrop-blur-xl transition hover:bg-white hover:text-zinc-950 active:scale-[0.96]"
      >
        <span aria-hidden="true">x</span>
      </button>

      <div className="grid grid-cols-[116px_minmax(0,1fr)] border-b border-white/10">
        <img src={event.image.url} alt={event.image.alt} className="h-full min-h-[148px] w-full object-cover" />
        <div className="min-w-0 p-4">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded bg-cyan-300/10 px-2 py-1 text-[10px] uppercase tracking-[0.18em] text-cyan-100 ring-1 ring-cyan-200/20">
              {event.category}
            </span>
            <span className={`rounded bg-white/[0.035] px-2 py-1 text-[10px] uppercase tracking-[0.18em] ${urgencyStyles[event.urgency]}`}>
              {event.urgency}
            </span>
          </div>
          <h2 className="text-xl font-medium leading-tight tracking-tight text-white">{event.title}</h2>
          <p className="mt-2 text-xs leading-5 text-zinc-400">
            {event.country} / {event.signal} / {event.date}
          </p>
        </div>
      </div>

      <div className="max-h-[min(64dvh,640px)] overflow-y-auto p-4">
        <p className="text-sm leading-6 text-zinc-300">{event.summary}</p>

        <div className="mt-4 border-t border-white/10 pt-4">
          <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">Why it matters</p>
          <p className="mt-2 text-sm leading-6 text-zinc-300">{event.whyItMatters}</p>
        </div>

        <dl className="mt-4 grid grid-cols-3 divide-x divide-white/10 border-y border-white/10">
          {event.metrics.map((metric) => (
            <div key={metric.label} className="min-w-0 px-3 py-3 first:pl-0 last:pr-0">
              <dt className="truncate text-[10px] uppercase tracking-[0.16em] text-zinc-500">{metric.label}</dt>
              <dd className="mt-1 font-mono text-sm text-white">{metric.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-4 grid gap-2">
          {event.details.map((detail) => (
            <p key={detail} className="border-l border-cyan-200/30 pl-3 text-sm leading-6 text-zinc-400">
              {detail}
            </p>
          ))}
        </div>

        <div className="mt-4 border-t border-white/10 pt-4">
          <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">Timeline</p>
          <div className="mt-3 grid gap-3">
            {event.timeline.map((item) => (
              <div key={item.label} className="grid grid-cols-[74px_minmax(0,1fr)] gap-3">
                <span className="font-mono text-xs text-cyan-100">{item.label}</span>
                <span className="text-sm leading-5 text-zinc-400">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 border-t border-white/10 pt-4">
          <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">Sources</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {event.sources.map((source) => (
              <a
                key={source.url}
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="rounded bg-white/[0.035] px-2.5 py-1.5 text-xs text-zinc-300 ring-1 ring-white/10 transition hover:bg-white/[0.07] hover:text-white"
              >
                {source.label}
              </a>
            ))}
          </div>
          <p className="mt-3 text-xs leading-5 text-zinc-500">Image: {event.image.credit}</p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 px-4 py-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
          {event.confidence} / {event.trend}
        </span>
        <button
          type="button"
          onClick={() => onClose(event.id)}
          className="rounded bg-white px-3 py-1.5 text-xs font-medium text-zinc-950 transition active:scale-[0.98]"
        >
          Close
        </button>
      </div>
    </motion.article>
  )
}
