import { motion } from "framer-motion"
import type { RegionKey, RegionView } from "@/data/global-pulse"

interface RegionSelectorProps {
  regions: RegionView[]
  activeRegion: RegionKey
  onChange: (region: RegionKey) => void
}

export function RegionSelector({ regions, activeRegion, onChange }: RegionSelectorProps) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
      {regions.map((region) => {
        const isActive = region.id === activeRegion

        return (
          <button
            key={region.id}
            type="button"
            onClick={() => onChange(region.id)}
            className="group relative min-h-11 overflow-hidden rounded-lg px-3 py-2 text-left text-sm text-zinc-400 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white active:scale-[0.98]"
          >
            {isActive ? (
              <motion.span
                layoutId="active-region"
                className="absolute inset-0 rounded-lg bg-cyan-300/12 ring-1 ring-cyan-200/30"
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
              />
            ) : (
              <span className="absolute inset-0 rounded-lg bg-white/[0.025] ring-1 ring-white/[0.07] transition duration-500 group-hover:bg-white/[0.055]" />
            )}
            <span className={`relative block ${isActive ? "text-cyan-100" : ""}`}>{region.label}</span>
          </button>
        )
      })}
    </div>
  )
}
