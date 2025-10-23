# Cebu Traffic AI

AI-powered traffic congestion prediction and route optimization for Cebu City using advanced machine learning models.

## Features

- Real-time traffic congestion predictions
- Alternative route suggestions
- Interactive map visualization (Canvas or Leaflet)
- Weather-based traffic analysis
- Spring Boot backend integration

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Spring Boot backend running on `http://localhost:8080`

### Installation

1. Clone the repository
2. Install dependencies:
   \`\`\`bash
   npm install --legacy-peer-deps
   \`\`\`

3. Create a `.env.local` file based on `.env.local.example`:
   \`\`\`bash
   cp .env.local.example .env.local
   \`\`\`

4. Update the `NEXT_PUBLIC_API_URL` in `.env.local` to point to your Spring Boot backend:
   \`\`\`
   NEXT_PUBLIC_API_URL=http://localhost:8080
   \`\`\`

5. Run the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Map Visualization Options

The app includes two map visualization options:

### Option 1: Canvas Map (Default)
- Simple, lightweight canvas-based visualization
- No external dependencies
- Basic grid representation of Cebu City

### Option 2: Leaflet Map (Real Map)
- Interactive OpenStreetMap integration
- Shows actual Cebu City streets and geography
- Color-coded markers with popups
- Pan and zoom functionality

**To switch to the Leaflet map:**

1. Open `app/dashboard/page.tsx`
2. Uncomment the import:
   \`\`\`tsx
   import TrafficMapLeaflet from "@/components/traffic-map-leaflet"
   \`\`\`
3. Replace the map component:
   \`\`\`tsx
   {/* <TrafficMap predictions={predictions} /> */}
   <TrafficMapLeaflet predictions={predictions} />
   \`\`\`

## Backend Integration

The frontend connects to a Spring Boot backend API at `/api/predict`.

### Request Format

\`\`\`json
{
  "roadName": "Osmeña Boulevard",
  "time": "08:30",
  "vehicleCount": 85,
  "avgSpeed": 25.5,
  "weather": "Sunny"
}
\`\`\`

### Response Format

\`\`\`json
{
  "congestionLevel": "Moderate",
  "alternativeRoute": "Escario Street or Gorordo Avenue",
  "confidence": 0.9,
  "message": "Moderate traffic on Osmeña Boulevard. Expect some delays."
}
\`\`\`

### Mock Data Fallback

If the backend is unavailable, the app automatically falls back to mock data and displays a toast notification. This ensures the app remains functional for testing and demonstrations.

## Deployment

When deploying to production:

1. Update `NEXT_PUBLIC_API_URL` to your deployed backend URL
2. Deploy the Next.js app to Vercel or your preferred platform
3. Ensure your backend API is accessible from the frontend domain

## Tech Stack

- Next.js 16
- React 19
- Tailwind CSS v4
- shadcn/ui components
- Leaflet (for interactive maps)
- Spring Boot backend (separate repository)

## License

MIT
