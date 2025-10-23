"use client"

import { useEffect, useRef } from "react"

export default function TrafficMap({ predictions }) {
  const mapContainer = useRef(null)

  useEffect(() => {
    if (!mapContainer.current) return

    const canvas = mapContainer.current.querySelector("canvas") || document.createElement("canvas")
    if (!mapContainer.current.querySelector("canvas")) {
      mapContainer.current.appendChild(canvas)
    }

    canvas.width = mapContainer.current.clientWidth
    canvas.height = 400

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Draw map background
    ctx.fillStyle = "#f0f9ff"
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Draw grid
    ctx.strokeStyle = "#e0e7ff"
    ctx.lineWidth = 1
    for (let i = 0; i < canvas.width; i += 50) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i, canvas.height)
      ctx.stroke()
    }
    for (let i = 0; i < canvas.height; i += 50) {
      ctx.beginPath()
      ctx.moveTo(0, i)
      ctx.lineTo(canvas.width, i)
      ctx.stroke()
    }

    // Draw Cebu City representation
    ctx.fillStyle = "#dbeafe"
    ctx.fillRect(50, 50, 300, 300)
    ctx.strokeStyle = "#0284c7"
    ctx.lineWidth = 2
    ctx.strokeRect(50, 50, 300, 300)

    // Draw major roads
    ctx.strokeStyle = "#64748b"
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(50, 150)
    ctx.lineTo(350, 150)
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(200, 50)
    ctx.lineTo(200, 350)
    ctx.stroke()

    // Draw prediction points if available
    if (predictions && predictions.congestionLevel) {
      const congestionLevel = predictions.congestionLevel.toLowerCase()

      if (congestionLevel === "high") {
        ctx.fillStyle = "#dc2626"
      } else if (congestionLevel === "medium") {
        ctx.fillStyle = "#f59e0b"
      } else {
        ctx.fillStyle = "#10b981"
      }

      // Draw multiple points to represent traffic
      const points = [
        { x: 100, y: 100 },
        { x: 250, y: 150 },
        { x: 300, y: 200 },
      ]

      points.forEach((point) => {
        ctx.beginPath()
        ctx.arc(point.x, point.y, 8, 0, Math.PI * 2)
        ctx.fill()
      })
    }

    if (predictions && predictions.routeName) {
      // Define start and end positions
      const startPos = { x: 100, y: 100 }
      const endPos = { x: 300, y: 300 }

      // Draw main route line
      ctx.strokeStyle =
        predictions.congestionLevel?.toLowerCase() === "high"
          ? "#dc2626"
          : predictions.congestionLevel?.toLowerCase() === "medium"
            ? "#f59e0b"
            : "#10b981"
      ctx.lineWidth = 4
      ctx.setLineDash([])
      ctx.beginPath()
      ctx.moveTo(startPos.x, startPos.y)
      ctx.lineTo(endPos.x, endPos.y)
      ctx.stroke()

      // Draw alternative route line (curved path)
      if (predictions.alternativeRoute) {
        ctx.strokeStyle = "#3b82f6"
        ctx.lineWidth = 3
        ctx.setLineDash([10, 5])
        ctx.beginPath()
        ctx.moveTo(startPos.x, startPos.y)
        // Create a curved path for alternative route
        ctx.quadraticCurveTo(250, 150, endPos.x, endPos.y)
        ctx.stroke()
        ctx.setLineDash([])
      }

      // Draw start location marker (green)
      ctx.fillStyle = "#22c55e"
      ctx.beginPath()
      ctx.arc(startPos.x, startPos.y, 12, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = "#ffffff"
      ctx.lineWidth = 3
      ctx.stroke()

      // Draw end location marker (red)
      ctx.fillStyle = "#ef4444"
      ctx.beginPath()
      ctx.arc(endPos.x, endPos.y, 12, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = "#ffffff"
      ctx.lineWidth = 3
      ctx.stroke()

      // Draw labels
      ctx.fillStyle = "#1e293b"
      ctx.font = "bold 11px sans-serif"
      ctx.fillText("START", startPos.x - 20, startPos.y - 18)
      ctx.fillText("END", endPos.x - 15, endPos.y + 25)
    }

    // Draw legend
    ctx.fillStyle = "#1e293b"
    ctx.font = "12px sans-serif"
    ctx.fillText("Cebu City Traffic Map", 10, 25)

    if (predictions && predictions.congestionLevel) {
      ctx.fillStyle = "#0284c7"
      ctx.fillText(`Congestion: ${predictions.congestionLevel}`, 10, canvas.height - 10)
    }
  }, [predictions])

  return (
    <div
      ref={mapContainer}
      className="w-full bg-white rounded-lg border border-slate-200 overflow-hidden"
      style={{ minHeight: "400px" }}
    >
      <div className="p-4 text-center text-slate-500">Loading map...</div>
    </div>
  )
}
