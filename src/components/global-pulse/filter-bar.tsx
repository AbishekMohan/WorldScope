import { motion } from "framer-motion"
import type { PulseCategory } from "@/data/global-pulse"

interface FilterBarProps {
  categories: PulseCategory[]
  activeCategory: PulseCategory | "All"
  onChange: (category: PulseCategory | "All") => void
}

export function FilterBar({ categories, activeCategory, onChange }: FilterBarProps) {
  const options: Array<PulseCategory | "All"> = ["All", ...categories]

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((category) => {
        const isActive = activeCategory === category

        return (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category)}
            className="group relative rounded-lg px-4 py-2 text-sm text-zinc-300 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white active:scale-[0.98]"
          >
            {isActive ? (
              <motion.span
                layoutId="active-category"
                className="absolute inset-0 rounded-lg bg-white text-zinc-950"
                transition={{ type: "spring", stiffness: 360, damping: 32 }}
              />
            ) : (
              <span className="absolute inset-0 rounded-lg bg-white/[0.035] ring-1 ring-white/10 transition duration-500 group-hover:bg-white/[0.07]" />
            )}
            <span className={`relative ${isActive ? "text-zinc-950" : ""}`}>{category}</span>
          </button>
        )
      })}
    </div>
  )
}
