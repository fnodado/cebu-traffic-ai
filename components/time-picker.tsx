"use client"

import { Clock } from "lucide-react"

interface TimePickerProps {
  hour: string
  minute: string
  onHourChange: (hour: string) => void
  onMinuteChange: (minute: string) => void
}

export default function TimePicker({ hour, minute, onHourChange, onMinuteChange }: TimePickerProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-2">
        <Clock className="inline h-4 w-4 mr-1" />
        Time
      </label>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs text-slate-600 mb-1">Hour</label>
          <input
            type="number"
            min="0"
            max="23"
            value={hour}
            onChange={(e) => onHourChange(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-600 mb-1">Minute</label>
          <input
            type="number"
            min="0"
            max="59"
            value={minute}
            onChange={(e) => onMinuteChange(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
    </div>
  )
}
