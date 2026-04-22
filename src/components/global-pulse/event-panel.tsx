import { AnimatePresence, motion } from "framer-motion"
import type { PulseEvent } from "@/data/global-pulse"

interface EventPanelProps {
  event: PulseEvent | null
}

export function EventPanel({ event }: EventPanelProps) {
  return (
    <div className="rounded-[1.75rem] bg-white/[0.045] p-1.5 ring-1 ring-white/10">
      <div className="min-h-[280px] rounded-[calc(1.75rem-0.375rem)] bg-[#08090b] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
        <AnimatePresence mode="wait">
          {event ? (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(8px)" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-8 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-cyan-300/10 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-cyan-100 ring-1 ring-cyan-200/20">
                  {event.category}
                </span>
                <span className="rounded-full bg-white/[0.045] px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-zinc-400 ring-1 ring-white/10">
                  {event.region}
                </span>
              </div>
              <h2 className="max-w-[14ch] text-3xl font-medium leading-none tracking-tight text-white md:text-4xl">
                {event.title}
              </h2>
              <p className="mt-5 text-base leading-7 text-zinc-300">{event.summary}</p>
              <dl className="mt-8 grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-white/[0.035] p-4 ring-1 ring-white/[0.07]">
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">Region</dt>
                  <dd className="mt-2 text-sm text-white">{event.country}</dd>
                </div>
                <div className="rounded-lg bg-white/[0.035] p-4 ring-1 ring-white/[0.07]">
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">Date</dt>
                  <dd className="mt-2 font-mono text-sm text-white">{event.date}</dd>
                </div>
                <div className="col-span-2 rounded-lg bg-white/[0.035] p-4 ring-1 ring-white/[0.07]">
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">Signal</dt>
                  <dd className="mt-2 text-sm text-cyan-100">{event.signal}</dd>
                </div>
              </dl>
            </motion.article>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex min-h-[232px] flex-col justify-center"
            >
              <span className="mb-4 h-2 w-16 rounded-full bg-cyan-200/50" />
              <h2 className="text-3xl font-medium tracking-tight text-white">Select a live signal</h2>
              <p className="mt-4 max-w-sm text-sm leading-6 text-zinc-400">
                Click a blue pulse on the globe or choose a signal from the stream.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
