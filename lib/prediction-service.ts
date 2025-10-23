export interface PredictionRequest {
  startLocation: string
  endLocation: string
  dayOfWeek: string
  time: string
  weather: string
}

export interface PredictionResponse {
  congestionLevel: string
  alternativeRoute: string
  estimatedTime?: string
  confidence?: number
  message?: string
}

export class PredictionService {
  private static readonly API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"
  private static readonly TIMEOUT = 5000 // 5 seconds

  static async predict(data: PredictionRequest): Promise<PredictionResponse> {
    console.log("API URL:", `${this.API_URL}/api/predict`)
    console.log("Request Body:", JSON.stringify(data, null, 2))

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), this.TIMEOUT)

    try {
      const response = await fetch(`${this.API_URL}/api/predict`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
        signal: controller.signal,
      })

      clearTimeout(timeoutId)

      console.log("Response Status:", response.status)
      console.log("Response OK:", response.ok)

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const result = await response.json()

      console.log("Backend Response:", result)

      return result
    } catch (error) {
      clearTimeout(timeoutId)

      console.error("API Error:", error)

      if (error instanceof Error && error.name === "AbortError") {
        throw new Error("Request timeout - backend not responding")
      }

      throw error
    }
  }

  static generateMockPrediction(data: PredictionRequest): PredictionResponse {
    const { startLocation, endLocation, dayOfWeek, time, weather } = data

    // Parse time to determine peak hours
    const [hour] = time.split(":").map(Number)
    const isPeakHour = (hour >= 7 && hour <= 9) || (hour >= 17 && hour <= 19)

    // Check if it's a weekday
    const isWeekday = !["Saturday", "Sunday"].includes(dayOfWeek)

    // Calculate congestion score
    let congestionScore = Math.random() * 30 // Base random factor

    // Peak hour factor
    if (isPeakHour) congestionScore += 30

    // Weekday factor
    if (isWeekday) congestionScore += 20

    // Weather factor
    if (weather === "Rainy" || weather === "Stormy") congestionScore += 25
    else if (weather === "Cloudy" || weather === "Foggy") congestionScore += 10

    // Determine congestion level
    let congestionLevel: string
    let estimatedTime: string

    if (congestionScore > 70) {
      congestionLevel = "High"
      estimatedTime = "45-60 minutes"
    } else if (congestionScore > 40) {
      congestionLevel = "Medium"
      estimatedTime = "25-35 minutes"
    } else {
      congestionLevel = "Low"
      estimatedTime = "15-20 minutes"
    }

    // Generate alternative routes based on start/end locations
    const routeKey = `${startLocation} to ${endLocation}`
    const alternativeRoutes: Record<string, string[]> = {
      "IT Park to Ayala Center": [
        "Take N. Escario St. via Gorordo Ave. for less traffic",
        "Use F. Ramos St. then turn to Osmena Blvd.",
        "Consider Salinas Drive route via AS Fortuna",
      ],
      "Ayala Center to IT Park": [
        "Use Gorordo Ave. northbound",
        "Take Cardinal Rosales Ave. for less traffic",
        "Consider Archbishop Reyes Ave. route",
      ],
      "SM City Cebu to Colon Street": [
        "Try using Osmeña Blvd. instead of main route",
        "Take N. Bacalso Ave. to avoid downtown congestion",
        "Use Mango Ave. for a faster alternative",
      ],
      "Colon Street to SM City Cebu": [
        "Take Osmeña Blvd. southbound",
        "Use Leon Kilat St. to N. Bacalso Ave.",
        "Try V. Rama Ave. for alternative route",
      ],
      "Mandaue City Hall to Mactan Airport": [
        "Use the Marcelo Fernan Bridge for faster travel",
        "Take ML Quezon National Highway",
        "Consider CCLEX for toll but faster route",
      ],
      "Mactan Airport to Mandaue City Hall": [
        "Cross via Mandaue-Mactan Bridge",
        "Use UN Avenue to Plaridel St.",
        "Take S. Osmeña Rd. for faster access",
      ],
      "Capitol to Lahug": [
        "Use Escario St. northbound",
        "Take Gorordo Ave. via Banilad",
        "Consider Salinas Drive route",
      ],
      "Lahug to Capitol": [
        "Take Gorordo Ave. to avoid congestion",
        "Use Escario St. for smoother flow",
        "Try Salinas Drive via JY Square",
      ],
    }

    let alternativeRoute: string
    const routeOptions = alternativeRoutes[routeKey]

    if (routeOptions && routeOptions.length > 0) {
      const randomIndex = Math.floor(Math.random() * routeOptions.length)
      alternativeRoute = routeOptions[randomIndex]
    } else {
      if (congestionLevel === "High") {
        alternativeRoute =
          "High congestion detected. Consider using parallel roads or delaying travel by 30-60 minutes."
      } else if (congestionLevel === "Medium") {
        alternativeRoute =
          "Moderate traffic expected. Alternative routes via major thoroughfares may save 5-10 minutes."
      } else {
        alternativeRoute = "Traffic is flowing smoothly. Current route is optimal."
      }
    }

    return {
      congestionLevel,
      alternativeRoute,
      estimatedTime,
      confidence: 0.85 + Math.random() * 0.1,
      message: `${congestionLevel} traffic from ${startLocation} to ${endLocation}. ${
        congestionLevel === "High"
          ? "Expect significant delays."
          : congestionLevel === "Medium"
            ? "Expect some delays."
            : "Traffic flowing smoothly."
      }`,
    }
  }
}
