"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Loader2 } from "lucide-react"

interface InputFormProps {
  onSubmit: (data: FormData) => Promise<void>
  isLoading: boolean
}

export interface FormData {
  roadName: string
  time: string
  weather: string
  vehicleCount: number
  averageSpeed: number
}

export default function InputForm({ onSubmit, isLoading }: InputFormProps) {
  const [formData, setFormData] = useState<FormData>({
    roadName: "Osmeña Blvd",
    time: "7:00 AM",
    weather: "Sunny",
    vehicleCount: 100,
    averageSpeed: 30,
  })

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === "vehicleCount" || name === "averageSpeed" ? Number(value) : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await onSubmit(formData)
  }

  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Traffic Prediction</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Road Name */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Road Name</label>
          <select
            name="roadName"
            value={formData.roadName}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option>Osmeña Blvd</option>
            <option>SRP</option>
            <option>Colon Street</option>
            <option>IT Park</option>
          </select>
        </div>

        {/* Time */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Time</label>
          <select
            name="time"
            value={formData.time}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option>7:00 AM</option>
            <option>12:00 PM</option>
            <option>6:00 PM</option>
          </select>
        </div>

        {/* Weather */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Weather</label>
          <select
            name="weather"
            value={formData.weather}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option>Sunny</option>
            <option>Rainy</option>
            <option>Cloudy</option>
          </select>
        </div>

        {/* Vehicle Count */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Vehicle Count (0-200)</label>
          <input
            type="number"
            name="vehicleCount"
            min="0"
            max="200"
            value={formData.vehicleCount}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Average Speed */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Average Speed (0-60 km/h)</label>
          <input
            type="number"
            name="averageSpeed"
            min="0"
            max="60"
            value={formData.averageSpeed}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition-colors"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Predicting...
            </>
          ) : (
            "Predict Congestion"
          )}
        </Button>
      </form>
    </Card>
  )
}
