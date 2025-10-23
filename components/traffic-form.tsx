"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Clock, MapPin, Cloud, Loader2, Calendar } from "lucide-react"

export default function TrafficForm({ onSubmit, loading }) {
  const [formData, setFormData] = useState({
    startLocation: "IT Park",
    endLocation: "Ayala Center",
    dayOfWeek: "Monday",
    hour: "08",
    minute: "30",
    weather: "Sunny",
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const payload = {
      startLocation: formData.startLocation,
      endLocation: formData.endLocation,
      dayOfWeek: formData.dayOfWeek,
      time: `${formData.hour.padStart(2, "0")}:${formData.minute.padStart(2, "0")}`,
      weather: formData.weather,
    }

    onSubmit(payload)
  }

  const locations = [
    "IT Park",
    "Ayala Center",
    "SM City Cebu",
    "Colon Street",
    "Capitol",
    "Lahug",
    "Mandaue City Hall",
    "Mactan Airport",
    "Banilad",
    "Talamban",
  ]

  const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

  const weatherConditions = ["Sunny", "Cloudy", "Rainy", "Foggy", "Stormy"]

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          <MapPin className="inline h-4 w-4 mr-1" />
          Start Location
        </label>
        <select
          name="startLocation"
          value={formData.startLocation}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        >
          {locations.map((location) => (
            <option key={location} value={location}>
              {location}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          <MapPin className="inline h-4 w-4 mr-1" />
          End Location
        </label>
        <select
          name="endLocation"
          value={formData.endLocation}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        >
          {locations.map((location) => (
            <option key={location} value={location}>
              {location}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          <Calendar className="inline h-4 w-4 mr-1" />
          Day of Week
        </label>
        <select
          name="dayOfWeek"
          value={formData.dayOfWeek}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        >
          {daysOfWeek.map((day) => (
            <option key={day} value={day}>
              {day}
            </option>
          ))}
        </select>
      </div>

      {/* Time */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          <Clock className="inline h-4 w-4 mr-1" />
          Time
        </label>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-slate-500 mb-1">Hour</label>
            <input
              type="number"
              name="hour"
              min="0"
              max="23"
              value={formData.hour}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-xs text-slate-500 mb-1">Minute</label>
            <input
              type="number"
              name="minute"
              min="0"
              max="59"
              value={formData.minute}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
        </div>
      </div>

      {/* Weather Condition */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          <Cloud className="inline h-4 w-4 mr-1" />
          Weather Condition
        </label>
        <select
          name="weather"
          value={formData.weather}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        >
          {weatherConditions.map((condition) => (
            <option key={condition} value={condition}>
              {condition}
            </option>
          ))}
        </select>
      </div>

      {/* Submit Button */}
      <Button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Predicting...
          </>
        ) : (
          "Predict Congestion"
        )}
      </Button>
    </form>
  )
}
