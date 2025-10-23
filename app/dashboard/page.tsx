"use client"

import { useState } from "react"
import Link from "next/link"
import dynamic from "next/dynamic"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, AlertCircle, Map } from "lucide-react"
import TrafficForm from "@/components/traffic-form"
import TrafficMap from "@/components/traffic-map"
import { useToast } from "@/hooks/use-toast"
import { PredictionService, type PredictionRequest } from "@/lib/prediction-service"

const TrafficMapLeaflet = dynamic(() => import("@/components/traffic-map-leaflet"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[500px] flex items-center justify-center bg-slate-100 rounded-lg">
      <p className="text-slate-600">Loading map...</p>
    </div>
  ),
})

function generateMockPrediction(formData: any) {
  const { startLocation, endLocation, dayOfWeek, hour, minute, weatherCondition } = formData
  const roadName = `${startLocation} to ${endLocation}`

  // Simulate peak hours (7-9 AM, 5-7 PM)
  const hourNum = Number.parseInt(hour)
  const isPeakHour = (hourNum >= 7 && hourNum <= 9) || (hourNum >= 17 && hourNum <= 19)

  // Simulate weekday vs weekend
  const isWeekday = !["Saturday", "Sunday"].includes(dayOfWeek)

  // Calculate congestion score
  let congestionScore = Math.random() * 100
  if (isPeakHour) congestionScore += 30
  if (isWeekday) congestionScore += 20
  if (weatherCondition === "Rainy") congestionScore += 25
  if (weatherCondition === "Stormy") congestionScore += 40

  // Determine congestion level
  let congestionLevel: string
  if (congestionScore > 70) congestionLevel = "High"
  else if (congestionScore > 40) congestionLevel = "Medium"
  else congestionLevel = "Low"

  const alternativeRoutes: Record<string, string[]> = {
    "IT Park to Ayala Center": [
      "Take N. Escario St. via Gorordo Ave. for less traffic",
      "Use F. Ramos St. then turn to Osmena Blvd.",
      "Consider Salinas Drive route via AS Fortuna",
    ],
    "SM City to Colon Street": [
      "Try using Osmeña Blvd. instead of main route",
      "Take N. Bacalso Ave. to avoid downtown congestion",
      "Use Mango Ave. for a faster alternative",
    ],
    "Mandaue to Cebu City": [
      "Use the Cansaga Bay Bridge for faster travel",
      "Take Plaridel St. via UN Avenue",
      "Consider S. Osmeña Rd. route",
    ],
    "Lahug to Capitol": [
      "Take Gorordo Ave. to avoid congestion",
      "Use Escario St. for smoother flow",
      "Try Salinas Drive via JY Square",
    ],
    "Ayala Center to IT Park": [
      "Use Gorordo Ave. northbound",
      "Take Cardinal Rosales Ave. for less traffic",
      "Consider Archbishop Reyes Ave. route",
    ],
    "Colon Street to SM City": [
      "Take Osmeña Blvd. southbound",
      "Use Leon Kilat St. to N. Bacalso Ave.",
      "Try V. Rama Ave. for alternative route",
    ],
    "Capitol to Lahug": ["Use Escario St. northbound", "Take Gorordo Ave. via Banilad", "Consider Salinas Drive route"],
    "Cebu City to Mandaue": [
      "Cross via Mandaue-Mactan Bridge",
      "Use UN Avenue to Plaridel St.",
      "Take S. Osmeña Rd. for faster access",
    ],
  }

  let alternativeRoute: string
  const routeOptions = alternativeRoutes[roadName]

  if (routeOptions && routeOptions.length > 0) {
    // Pick a random alternative from available options
    const randomIndex = Math.floor(Math.random() * routeOptions.length)
    alternativeRoute = routeOptions[randomIndex]
  } else {
    // Generate generic but contextual alternative based on congestion level
    if (congestionLevel === "High") {
      alternativeRoute = `High congestion detected. Consider using parallel roads or delaying travel by 30-60 minutes.`
    } else if (congestionLevel === "Medium") {
      alternativeRoute = `Moderate traffic expected. Alternative routes via major thoroughfares may save 5-10 minutes.`
    } else {
      alternativeRoute = `Traffic is flowing smoothly. Current route is optimal.`
    }
  }

  return {
    congestionLevel: congestionLevel,
    alternativeRoute: alternativeRoute,
    roadName: roadName,
    confidence: Math.random(),
    message: "This is a mock message.",
    estimatedTime: "30 minutes", // Mock estimated time
  }
}

export default function DashboardPage() {
  const [predictions, setPredictions] = useState(null)
  const [loading, setLoading] = useState(false)
  const [useLeafletMap, setUseLeafletMap] = useState(false)
  const { toast } = useToast()

  const handlePrediction = async (formData: PredictionRequest) => {
    setLoading(true)

    console.log("Sending Request:", JSON.stringify(formData, null, 2))

    try {
      try {
        const data = await PredictionService.predict(formData)

        console.log("Backend Response Processed:", data)

        setPredictions({
          congestionLevel: data.congestionLevel,
          alternativeRoute: data.alternativeRoute,
          routeName: `${formData.startLocation} to ${formData.endLocation}`,
          estimatedTime: data.estimatedTime,
          confidence: data.confidence,
          message: data.message,
        })

        toast({
          title: "Prediction Complete",
          description: `Congestion level: ${data.congestionLevel}`,
        })
      } catch (backendError) {
        console.log("Backend unavailable, using mock data")

        const mockData = generateMockPrediction(formData)

        setPredictions({
          congestionLevel: mockData.congestionLevel,
          alternativeRoute: mockData.alternativeRoute,
          routeName: `${formData.startLocation} to ${formData.endLocation}`,
          estimatedTime: mockData.estimatedTime,
          confidence: mockData.confidence,
          message: mockData.message,
        })

        toast({
          title: "Using Mock Data",
          description: "Backend is not available. Showing simulated prediction results.",
          variant: "default",
        })
      }
    } catch (error) {
      console.error("Prediction error:", error)
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      })
      setPredictions(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
              </Link>
              <h1 className="text-2xl font-bold text-slate-900">Traffic Prediction Dashboard</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Form Section */}
          <div className="lg:col-span-1">
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-4">Prediction Input</h2>
              <TrafficForm onSubmit={handlePrediction} loading={loading} />
            </Card>
          </div>

          {/* Map and Results Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Map */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-slate-900">Cebu City Map</h2>
                <Button variant="outline" size="sm" onClick={() => setUseLeafletMap(!useLeafletMap)} className="gap-2">
                  <Map className="h-4 w-4" />
                  {useLeafletMap ? "Simple Map" : "Real Map"}
                </Button>
              </div>
              {useLeafletMap ? (
                <TrafficMapLeaflet predictions={predictions} />
              ) : (
                <TrafficMap predictions={predictions} />
              )}
            </Card>

            {/* Predictions Results */}
            {predictions && (
              <Card className="p-6 bg-blue-50 border-blue-200">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900">Prediction Result</h3>
                      <p className="text-sm text-slate-600 mt-1">
                        Route: <span className="font-medium">{predictions.routeName}</span>
                      </p>
                      <p className="text-sm text-slate-600 mt-1">
                        Congestion Level:{" "}
                        <span
                          className={`font-bold ${
                            predictions.congestionLevel === "High"
                              ? "text-red-600"
                              : predictions.congestionLevel === "Medium"
                                ? "text-yellow-600"
                                : "text-green-600"
                          }`}
                        >
                          {predictions.congestionLevel}
                        </span>
                      </p>
                      {predictions.estimatedTime && (
                        <p className="text-sm text-slate-600 mt-1">
                          Estimated Time: <span className="font-medium">{predictions.estimatedTime}</span>
                        </p>
                      )}
                      {predictions.confidence && (
                        <p className="text-sm text-slate-600 mt-1">
                          Confidence: <span className="font-medium">{(predictions.confidence * 100).toFixed(0)}%</span>
                        </p>
                      )}
                      {predictions.message && (
                        <p className="text-sm text-slate-700 mt-2 italic">{predictions.message}</p>
                      )}
                    </div>
                  </div>

                  {predictions.alternativeRoute && (
                    <div className="pt-3 border-t border-blue-200">
                      <h4 className="text-sm font-semibold text-slate-900 mb-1">Suggested Alternative Route</h4>
                      <p className="text-sm text-slate-700">{predictions.alternativeRoute}</p>
                    </div>
                  )}
                </div>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
