"use client"

import { MapPin } from "lucide-react"

interface LocationSelectorProps {
  value: string
  onChange: (value: string) => void
  label?: string
  locations?: string[]
}

const defaultLocations = [
  "Ayala Center",
  "Mactan Cebu International Airport",
  "Colon Street",
  "Banilad",
  "Lahug",
  "Mabolo",
  "Talamban",
  "Mandaue City",
]

export default function LocationSelector({
  value,
  onChange,
  label = "Location",
  locations = defaultLocations,
}: LocationSelectorProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-2">
        <MapPin className="inline h-4 w-4 mr-1" />
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
      >
        {locations.map((loc) => (
          <option key={loc} value={loc}>
            {loc}
          </option>
        ))}
      </select>
    </div>
  )
}
