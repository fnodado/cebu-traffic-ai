"use client"

import { useEffect, useRef, useState } from "react"

interface TrafficMapLeafletProps {
  predictions: {
    congestionLevel: string
    routeName: string
    alternativeRoute?: string
    confidence?: number
    message?: string
    estimatedTime?: string
  } | null
}

declare global {
  interface Window {
    L: any
  }
}

// Cebu City major roads coordinates (approximate)
const CEBU_ROADS: Record<string, { lat: number; lng: number }> = {
  "Osmeña Boulevard": { lat: 10.3157, lng: 123.8854 },
  "Colon Street": { lat: 10.2968, lng: 123.9019 },
  "Escario Street": { lat: 10.3181, lng: 123.8936 },
  "Gorordo Avenue": { lat: 10.3264, lng: 123.9015 },
  "Banilad Road": { lat: 10.3368, lng: 123.9123 },
  "Talamban Road": { lat: 10.3515, lng: 123.9142 },
  "AS Fortuna Street": { lat: 10.3298, lng: 123.9089 },
  "N. Bacalso Avenue": { lat: 10.2892, lng: 123.8734 },
}

export default function TrafficMapLeaflet({ predictions }: TrafficMapLeafletProps) {
  const mapRef = useRef<any>(null)
  const markersRef = useRef<any[]>([])
  const routeLinesRef = useRef<any[]>([])
  const mapContainerRef = useRef<HTMLDivElement>(null)
  const [isLeafletLoaded, setIsLeafletLoaded] = useState(false)

  useEffect(() => {
    // Check if Leaflet is already loaded
    if (window.L) {
      setIsLeafletLoaded(true)
      return
    }

    // Load Leaflet CSS
    const link = document.createElement("link")
    link.rel = "stylesheet"
    link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
    link.integrity = "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
    link.crossOrigin = ""
    document.head.appendChild(link)

    // Load Leaflet JS
    const script = document.createElement("script")
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
    script.integrity = "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="
    script.crossOrigin = ""
    script.async = true
    script.onload = () => {
      setIsLeafletLoaded(true)
    }
    document.head.appendChild(script)

    return () => {
      // Cleanup
      document.head.removeChild(link)
      document.head.removeChild(script)
    }
  }, [])

  // Initialize map
  useEffect(() => {
    if (!isLeafletLoaded || !mapContainerRef.current || mapRef.current) return

    const L = window.L

    // Create map centered on Cebu City
    const map = L.map(mapContainerRef.current).setView([10.3157, 123.8854], 13)

    // Add OpenStreetMap tiles
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
      maxZoom: 19,
    }).addTo(map)

    // Add Cebu City label
    L.marker([10.3157, 123.8854], {
      icon: L.divIcon({
        className: "cebu-label",
        html: '<div style="background: white; padding: 4px 8px; border-radius: 4px; font-weight: 600; box-shadow: 0 2px 4px rgba(0,0,0,0.2);">Cebu City</div>',
        iconSize: [100, 30],
        iconAnchor: [50, 15],
      }),
    }).addTo(map)

    mapRef.current = map

    return () => {
      map.remove()
      mapRef.current = null
    }
  }, [isLeafletLoaded])

  useEffect(() => {
    if (!isLeafletLoaded || !mapRef.current || !predictions?.routeName) return

    const L = window.L

    // Clear existing markers and routes
    markersRef.current.forEach((marker) => marker.remove())
    routeLinesRef.current.forEach((line) => line.remove())
    markersRef.current = []
    routeLinesRef.current = []

    // Parse route name to get start and end locations
    const routeParts = predictions.routeName.split(" to ")
    const startLocation = routeParts[0]
    const endLocation = routeParts[1] || routeParts[0]

    // Get coordinates for start and end
    const startCoords = CEBU_ROADS[startLocation] || { lat: 10.3157, lng: 123.8854 }
    const endCoords = CEBU_ROADS[endLocation] || { lat: 10.3257, lng: 123.8954 }

    // Determine route color based on congestion level
    const congestionLevel = predictions.congestionLevel?.toLowerCase() || "low"
    let routeColor = "#22c55e" // green for low

    if (congestionLevel.includes("high")) {
      routeColor = "#ef4444" // red
    } else if (congestionLevel.includes("medium") || congestionLevel.includes("moderate")) {
      routeColor = "#eab308" // yellow
    }

    // Draw main route line
    const mainRoute = L.polyline(
      [
        [startCoords.lat, startCoords.lng],
        [endCoords.lat, endCoords.lng],
      ],
      {
        color: routeColor,
        weight: 5,
        opacity: 0.7,
      },
    ).addTo(mapRef.current)
    routeLinesRef.current.push(mainRoute)

    // Draw alternative route line (offset path)
    if (predictions.alternativeRoute) {
      const midLat = (startCoords.lat + endCoords.lat) / 2 + 0.01
      const midLng = (startCoords.lng + endCoords.lng) / 2 + 0.01

      const altRoute = L.polyline(
        [
          [startCoords.lat, startCoords.lng],
          [midLat, midLng],
          [endCoords.lat, endCoords.lng],
        ],
        {
          color: "#3b82f6",
          weight: 4,
          opacity: 0.6,
          dashArray: "10, 10",
        },
      ).addTo(mapRef.current)
      routeLinesRef.current.push(altRoute)
    }

    // Create start location marker (green)
    const startIcon = L.divIcon({
      className: "custom-traffic-marker",
      html: `
        <div style="position: relative;">
          <div style="
            width: 28px;
            height: 28px;
            background: #22c55e;
            border: 4px solid white;
            border-radius: 50%;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          "></div>
          <div style="
            position: absolute;
            top: -25px;
            left: 50%;
            transform: translateX(-50%);
            background: white;
            padding: 2px 6px;
            border-radius: 4px;
            font-size: 10px;
            font-weight: 600;
            white-space: nowrap;
            box-shadow: 0 1px 4px rgba(0,0,0,0.2);
          ">START</div>
        </div>
      `,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
    })

    const startMarker = L.marker([startCoords.lat, startCoords.lng], {
      icon: startIcon,
    }).addTo(mapRef.current)

    startMarker.bindPopup(`
      <div style="min-width: 150px;">
        <h3 style="font-weight: 600; margin-bottom: 4px; font-size: 13px;">Start Location</h3>
        <p style="font-size: 12px; color: #6b7280;">${startLocation}</p>
      </div>
    `)

    markersRef.current.push(startMarker)

    // Create end location marker (red)
    const endIcon = L.divIcon({
      className: "custom-traffic-marker",
      html: `
        <div style="position: relative;">
          <div style="
            width: 28px;
            height: 28px;
            background: #ef4444;
            border: 4px solid white;
            border-radius: 50%;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          "></div>
          <div style="
            position: absolute;
            top: -25px;
            left: 50%;
            transform: translateX(-50%);
            background: white;
            padding: 2px 6px;
            border-radius: 4px;
            font-size: 10px;
            font-weight: 600;
            white-space: nowrap;
            box-shadow: 0 1px 4px rgba(0,0,0,0.2);
          ">END</div>
        </div>
      `,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
    })

    const endMarker = L.marker([endCoords.lat, endCoords.lng], {
      icon: endIcon,
    }).addTo(mapRef.current)

    endMarker.bindPopup(`
      <div style="min-width: 200px;">
        <h3 style="font-weight: 600; margin-bottom: 8px; font-size: 13px;">Destination</h3>
        <p style="font-size: 12px; color: #6b7280; margin-bottom: 8px;">${endLocation}</p>
        <div style="margin-bottom: 4px;">
          <span style="font-weight: 500; font-size: 12px;">Congestion:</span>
          <span style="display: inline-block; padding: 2px 8px; border-radius: 4px; color: white; font-size: 11px; margin-left: 4px; background: ${routeColor};">
            ${predictions.congestionLevel}
          </span>
        </div>
        ${
          predictions.estimatedTime
            ? `
          <div style="margin-bottom: 4px; font-size: 12px;">
            <span style="font-weight: 500;">Est. Time:</span> ${predictions.estimatedTime}
          </div>
        `
            : ""
        }
        ${
          predictions.confidence
            ? `
          <div style="margin-bottom: 4px; font-size: 12px;">
            <span style="font-weight: 500;">Confidence:</span> ${(predictions.confidence * 100).toFixed(0)}%
          </div>
        `
            : ""
        }
        ${
          predictions.alternativeRoute
            ? `
          <div style="margin-top: 8px; padding-top: 8px; border-top: 1px solid #e5e7eb; font-size: 11px;">
            <span style="font-weight: 500; color: #3b82f6;">Alternative Route:</span><br/>
            <span style="color: #6b7280;">${predictions.alternativeRoute}</span>
          </div>
        `
            : ""
        }
      </div>
    `)

    markersRef.current.push(endMarker)

    // Fit map to show both markers
    const bounds = L.latLngBounds([
      [startCoords.lat, startCoords.lng],
      [endCoords.lat, endCoords.lng],
    ])
    mapRef.current.fitBounds(bounds, { padding: [50, 50], animate: true })
  }, [isLeafletLoaded, predictions])

  return (
    <div className="relative w-full h-full">
      <div ref={mapContainerRef} className="w-full h-full rounded-lg overflow-hidden" />
      {!isLeafletLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <p className="text-muted-foreground">Loading map library...</p>
        </div>
      )}
      {isLeafletLoaded && !predictions && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <p className="text-muted-foreground">Submit a prediction to see traffic on the map</p>
        </div>
      )}
    </div>
  )
}
