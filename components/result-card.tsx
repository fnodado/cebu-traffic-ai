"use client"

import { Card } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

interface ResultCardProps {
  roadName: string
  congestionLevel: "Low" | "Moderate" | "High"
  alternativeRoute: string
}

const congestionColors: Record<string, string> = {
  Low: "bg-green-50 border-green-200",
  Moderate: "bg-yellow-50 border-yellow-200",
  High: "bg-red-50 border-red-200",
}

const congestionTextColors: Record<string, string> = {
  Low: "text-green-700",
  Moderate: "text-yellow-700",
  High: "text-red-700",
}

export default function ResultCard({ roadName, congestionLevel, alternativeRoute }: ResultCardProps) {
  return (
    <Card className={`p-6 border-2 ${congestionColors[congestionLevel]}`}>
      <div className="flex items-start gap-4">
        <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Prediction Result</h3>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-slate-600 mb-1">Road</p>
              <p className="font-medium text-slate-900">{roadName}</p>
            </div>

            <div>
              <p className="text-sm text-slate-600 mb-1">Predicted Congestion</p>
              <p className={`text-lg font-bold ${congestionTextColors[congestionLevel]}`}>{congestionLevel}</p>
            </div>

            <div>
              <p className="text-sm text-slate-600 mb-1">Suggested Route</p>
              <p className="font-medium text-slate-900">{alternativeRoute}</p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
