"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MapPin, Zap, TrendingDown } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl">
            AI-Enhanced Traffic Congestion Prediction for Cebu City
          </h1>

          {/* CTA Button */}
          <div className="mt-10 flex justify-center gap-4">
            <Link href="/dashboard">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8">
                <Zap className="mr-2 h-5 w-5" />
                Start Simulation
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div id="features" className="mt-20 grid gap-8 md:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-white p-8">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
              <MapPin className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900">Real-Time Predictions</h3>
            <p className="mt-2 text-slate-600">
              Get accurate traffic congestion predictions for major roads in Cebu City
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-8">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
              <TrendingDown className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900">Route Optimization</h3>
            <p className="mt-2 text-slate-600">Receive intelligent alternative route suggestions to avoid congestion</p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-8">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
              <Zap className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900">ML-Powered</h3>
            <p className="mt-2 text-slate-600">Advanced Random Forest model trained on historical traffic data</p>
          </div>
        </div>
      </section>
    </div>
  )
}
