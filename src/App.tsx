"use client"

import { useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { EventCard } from "@/components/global-pulse/event-card"
import { FilterBar } from "@/components/global-pulse/filter-bar"
import { RegionSelector } from "@/components/global-pulse/region-selector"
import { SignalWindow } from "@/components/global-pulse/signal-window"
import RotatingEarth from "@/components/ui/wireframe-dotted-globe"
import {
  categories,
  featureRows,
  pulseEvents,
  regions,
  type PulseCategory,
  type PulseEvent,
  type RegionKey,
} from "@/data/global-pulse"

const maxOpenWindows = 3

function App() {
  const [activeCategory, setActiveCategory] = useState<PulseCategory | "All">("All")
  const [activeRegion, setActiveRegion] = useState<RegionKey>("Global")
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null)
  const [openWindowIds, setOpenWindowIds] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState("")

  const filteredEvents = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase()

    return pulseEvents.filter((event) => {
      const categoryMatches = activeCategory === "All" || event.category === activeCategory
      const regionMatches = activeRegion === "Global" || event.region === activeRegion
      const queryMatches =
        normalizedQuery.length === 0 ||
        [
          event.title,
          event.summary,
          event.country,
          event.signal,
          event.subcategory,
          event.whyItMatters,
        ]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery)

      return categoryMatches && regionMatches && queryMatches
    })
  }, [activeCategory, activeRegion, searchQuery])

  const selectedEvent = useMemo(() => {
    return pulseEvents.find((event) => event.id === selectedEventId) ?? null
  }, [selectedEventId])

  const openWindows = useMemo(() => {
    return openWindowIds
      .map((id) => pulseEvents.find((event) => event.id === id))
      .filter((event): event is PulseEvent => Boolean(event))
  }, [openWindowIds])

  const activeRegionView = regions.find((region) => region.id === activeRegion) ?? regions[0]
  const focusCoordinate: [number, number] = selectedEvent
    ? [selectedEvent.location[1], selectedEvent.location[0]]
    : activeRegionView.center

  const sourceBackedCount = pulseEvents.filter((event) => event.confidence === "Source-backed").length
  const criticalCount = pulseEvents.filter((event) => event.urgency === "Critical").length

  const metrics = [
    { label: "Signals", value: pulseEvents.length.toString().padStart(2, "0") },
    { label: "Source-backed", value: sourceBackedCount.toString().padStart(2, "0") },
    { label: "Images", value: pulseEvents.length.toString().padStart(2, "0") },
    { label: "Critical", value: criticalCount.toString().padStart(2, "0") },
  ]

  const openSignalWindow = (event: PulseEvent) => {
    setSelectedEventId(event.id)
    setActiveRegion(event.region)
    setOpenWindowIds((currentIds) => {
      const nextIds = [event.id, ...currentIds.filter((id) => id !== event.id)]
      return nextIds.slice(0, maxOpenWindows)
    })
  }

  const closeSignalWindow = (id: string) => {
    setOpenWindowIds((currentIds) => currentIds.filter((currentId) => currentId !== id))
    if (selectedEventId === id) {
      const nextWindow = openWindows.find((event) => event.id !== id)
      setSelectedEventId(nextWindow?.id ?? null)
    }
  }

  const focusSignalWindow = (event: PulseEvent) => {
    setSelectedEventId(event.id)
    setOpenWindowIds((currentIds) => [event.id, ...currentIds.filter((id) => id !== event.id)])
  }

  const handleRegionChange = (region: RegionKey) => {
    setActiveRegion(region)
    const nextEvent = pulseEvents.find((event) => region === "Global" || event.region === region)
    setSelectedEventId(nextEvent?.id ?? null)
  }

  return (
    <main className="dark min-h-[100dvh] overflow-hidden bg-[#050607] text-zinc-100">
      <div className="pointer-events-none fixed inset-0 opacity-[0.045] [background-image:linear-gradient(rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.7)_1px,transparent_1px)] [background-size:72px_72px]" />
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.08),transparent_18%,transparent_72%,rgba(80,212,226,0.08))]" />

      <header className="relative border-b border-white/10 bg-[#060708]/88 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-cyan-300/10 ring-1 ring-cyan-200/25">
              <span className="h-2.5 w-2.5 rounded-full bg-cyan-200" />
            </span>
            <div>
              <p className="text-sm font-medium tracking-tight text-white">WorldScope</p>
              <p className="text-xs text-zinc-500">Global Pulse / April 2026 briefing layer</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {metrics.map((metric) => (
              <div key={metric.label} className="rounded-lg bg-white/[0.035] px-3 py-2 ring-1 ring-white/10">
                <p className="font-mono text-sm text-cyan-100">{metric.value}</p>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-zinc-500">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      <section className="relative border-b border-white/10">
        <div className="relative mx-auto max-w-[1500px] px-4 py-5 sm:px-6 lg:px-8">
          <div className="grid gap-4 lg:hidden">
            <ControlPanel
              activeCategory={activeCategory}
              activeRegion={activeRegion}
              searchQuery={searchQuery}
              visibleCount={filteredEvents.length}
              onCategoryChange={setActiveCategory}
              onRegionChange={handleRegionChange}
              onSearchChange={setSearchQuery}
            />
          </div>

          <div className="relative min-h-[620px] md:min-h-[760px] lg:min-h-[calc(100dvh-112px)]">
            <div className="absolute inset-0 flex items-center justify-center">
              <RotatingEarth
                width={1180}
                height={820}
                events={filteredEvents}
                selectedEventId={selectedEventId}
                focusCoordinate={focusCoordinate}
                onSelectEvent={openSignalWindow}
                className="w-full"
              />
            </div>

            <motion.aside
              initial={{ opacity: 0, x: -22, filter: "blur(10px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 top-6 hidden w-[370px] lg:block"
            >
              <ControlPanel
                activeCategory={activeCategory}
                activeRegion={activeRegion}
                searchQuery={searchQuery}
                visibleCount={filteredEvents.length}
                onCategoryChange={setActiveCategory}
                onRegionChange={handleRegionChange}
                onSearchChange={setSearchQuery}
              />
            </motion.aside>

            <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[492px] lg:block">
              <AnimatePresence>
                {openWindows.map((event, index) => (
                  <SignalWindow
                    key={event.id}
                    event={event}
                    index={index}
                    isActive={selectedEventId === event.id}
                    floating
                    onClose={closeSignalWindow}
                    onFocus={focusSignalWindow}
                  />
                ))}
              </AnimatePresence>
            </div>

            {openWindows.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 rounded-lg border border-cyan-200/20 bg-[#08090b]/88 px-4 py-3 text-sm text-cyan-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl md:block"
              >
                Click any blue dot to open an intelligence window.
              </motion.div>
            ) : null}
          </div>

          <div className="mt-4 grid gap-4 lg:hidden">
            <AnimatePresence>
              {openWindows.map((event) => (
                <SignalWindow
                  key={event.id}
                  event={event}
                  isActive={selectedEventId === event.id}
                  onClose={closeSignalWindow}
                  onFocus={focusSignalWindow}
                />
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section className="relative mx-auto grid max-w-[1500px] gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="self-start"
        >
          <p className="text-[10px] uppercase tracking-[0.22em] text-zinc-500">Features</p>
          <h1 className="mt-3 max-w-[12ch] text-4xl font-medium leading-none tracking-tight text-white md:text-6xl">
            The globe is the site.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-zinc-400">
            A black command surface for scanning live world signals, opening source-backed windows, and moving from global overview to regional detail without leaving the planet.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {featureRows.map((feature) => (
              <div key={feature.label} className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
                <p className="text-sm font-medium text-white">{feature.label}</p>
                <p className="mt-2 text-sm leading-6 text-zinc-400">{feature.text}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0"
        >
          <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-zinc-500">Signal stream</p>
              <h2 className="mt-2 text-2xl font-medium tracking-tight text-white">Records matching the current lens</h2>
            </div>
            <p className="text-sm text-zinc-500">{filteredEvents.length} visible signals</p>
          </div>

          <AnimatePresence mode="popLayout">
            {filteredEvents.length > 0 ? (
              <motion.div layout className="grid gap-3 xl:grid-cols-2">
                {filteredEvents.map((event, index) => (
                  <motion.div
                    layout
                    key={event.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.42, delay: index * 0.018, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <EventCard event={event} isActive={selectedEventId === event.id} onSelect={openSignalWindow} />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="no-results"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-lg border border-white/10 bg-white/[0.03] p-8 text-sm text-zinc-400"
              >
                No signals match this lens. Choose Global, clear the category, or remove the search text.
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </section>
    </main>
  )
}

interface ControlPanelProps {
  activeCategory: PulseCategory | "All"
  activeRegion: RegionKey
  searchQuery: string
  visibleCount: number
  onCategoryChange: (category: PulseCategory | "All") => void
  onRegionChange: (region: RegionKey) => void
  onSearchChange: (query: string) => void
}

function ControlPanel({
  activeCategory,
  activeRegion,
  searchQuery,
  visibleCount,
  onCategoryChange,
  onRegionChange,
  onSearchChange,
}: ControlPanelProps) {
  return (
    <div className="rounded-lg border border-white/10 bg-[#08090b]/86 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl">
      <p className="text-[10px] uppercase tracking-[0.22em] text-cyan-100">Live world scan</p>
      <h2 className="mt-3 text-4xl font-medium leading-none tracking-tight text-white">Click the blue dots.</h2>
      <p className="mt-4 text-sm leading-6 text-zinc-400">
        Open source-backed windows for climate, conflict, health, economy, technology, and science signals.
      </p>

      <label className="mt-5 block">
        <span className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-zinc-500">Search signals</span>
        <input
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Try power, cholera, NASA, water"
          className="w-full rounded-lg border border-white/10 bg-white/[0.035] px-3 py-2.5 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-cyan-200/40 focus:bg-white/[0.055]"
        />
      </label>

      <div className="mt-5">
        <p className="mb-3 text-[10px] uppercase tracking-[0.18em] text-zinc-500">Categories</p>
        <FilterBar categories={categories} activeCategory={activeCategory} onChange={onCategoryChange} />
      </div>

      <div className="mt-5">
        <p className="mb-3 text-[10px] uppercase tracking-[0.18em] text-zinc-500">Region jump</p>
        <RegionSelector regions={regions} activeRegion={activeRegion} onChange={onRegionChange} />
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
        <span className="text-sm text-zinc-400">{visibleCount} visible signals</span>
        <button
          type="button"
          onClick={() => {
            onCategoryChange("All")
            onRegionChange("Global")
            onSearchChange("")
          }}
          className="rounded-lg bg-white px-3 py-2 text-xs font-medium text-zinc-950 transition active:scale-[0.98]"
        >
          Reset lens
        </button>
      </div>
    </div>
  )
}

export default App
