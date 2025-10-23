import type React from "react"
interface StatCardProps {
  label: string
  value: string | number
  unit?: string
  icon?: React.ReactNode
  trend?: "up" | "down" | "neutral"
}

export default function StatCard({ label, value, unit, icon, trend }: StatCardProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-600">{label}</p>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-bold text-slate-900">{value}</span>
            {unit && <span className="text-sm text-slate-500">{unit}</span>}
          </div>
        </div>
        {icon && <div className="text-slate-400">{icon}</div>}
      </div>
      {trend && (
        <div className="mt-3 text-xs font-medium">
          {trend === "up" && <span className="text-red-600">↑ Increasing</span>}
          {trend === "down" && <span className="text-green-600">↓ Decreasing</span>}
          {trend === "neutral" && <span className="text-slate-600">→ Stable</span>}
        </div>
      )}
    </div>
  )
}
