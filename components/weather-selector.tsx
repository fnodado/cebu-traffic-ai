"use client"

import { Cloud, CloudRain, Sun, CloudFog } from "lucide-react"

interface WeatherSelectorProps {
  value: string
  onChange: (value: string) => void
}

const weatherOptions = [
  { value: "Clear", label: "Clear", icon: Sun },
  { value: "Rainy", label: "Rainy", icon: CloudRain },
  { value: "Cloudy", label: "Cloudy", icon: Cloud },
  { value: "Foggy", label: "Foggy", icon: CloudFog },
]

export default function WeatherSelector({ value, onChange }: WeatherSelectorProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-2">Weather Condition</label>
      <div className="grid grid-cols-2 gap-2">
        {weatherOptions.map((option) => {
          const Icon = option.icon
          return (
            <button
              key={option.value}
              onClick={() => onChange(option.value)}
              className={`flex items-center justify-center gap-2 px-3 py-2 rounded-md border-2 transition-colors ${
                value === option.value
                  ? "border-blue-500 bg-blue-50 text-blue-700"
                  : "border-slate-300 bg-white text-slate-700 hover:border-slate-400"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="text-sm font-medium">{option.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
