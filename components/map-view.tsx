"use client"

import { useEffect, useRef } from "react"
import { Card } from "@/components/ui/card"

interface MapViewProps {
  selectedRoad: string
  congestionLevel: "Low" | "Moderate" | "High" | null
}

const congestionColors: Record<string, string> = {
  Low: "#22c55e",
  Moderate: "#eab308",
  High: "#ef4444",
}

export default function MapView({ selectedRoad, congestionLevel }: MapViewProps) {
  const mapContainer = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Mapbox integration would go here
    // For now, we'll show a placeholder with the selected road highlighted
  }, [selectedRoad, congestionLevel])

  return (
    <Card className="p-6 h-full flex flex-col">
      <h2 className="text-2xl font-bold text-slate-900 mb-4">Map Visualization</h2>

      <div
        ref={mapContainer}
        className="flex-1 rounded-lg border border-slate-300 bg-slate-100 flex items-center justify-center relative overflow-hidden"
      >
        {/* Placeholder for Mapbox */}
        <div className="text-center">
          <div className="text-slate-600 mb-4">
            <p className="font-medium">Cebu City Map</p>
            <p className="text-sm text-slate-500 mt-2">Selected Road: {selectedRoad}</p>
          </div>

          {congestionLevel && (
            <div
              className="inline-block px-4 py-2 rounded-lg text-white font-medium"
              style={{ backgroundColor: congestionColors[congestionLevel] }}
            >
              {congestionLevel} Congestion
            </div>
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded" style={{ backgroundColor: "#22c55e" }}></div>
          <span className="text-sm text-slate-600">Low</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded" style={{ backgroundColor: "#eab308" }}></div>
          <span className="text-sm text-slate-600">Moderate</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded" style={{ backgroundColor: "#ef4444" }}></div>
          <span className="text-sm text-slate-600">High</span>
        </div>
      </div>
    </Card>
  )
}
