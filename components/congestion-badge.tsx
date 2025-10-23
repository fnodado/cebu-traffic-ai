import { AlertCircle, AlertTriangle, CheckCircle } from "lucide-react"

interface CongestionBadgeProps {
  level: "Low" | "Medium" | "High"
  size?: "sm" | "md" | "lg"
}

export default function CongestionBadge({ level, size = "md" }: CongestionBadgeProps) {
  const styles = {
    Low: {
      bg: "bg-green-100",
      text: "text-green-800",
      icon: CheckCircle,
    },
    Medium: {
      bg: "bg-amber-100",
      text: "text-amber-800",
      icon: AlertTriangle,
    },
    High: {
      bg: "bg-red-100",
      text: "text-red-800",
      icon: AlertCircle,
    },
  }

  const sizeClasses = {
    sm: "px-2 py-1 text-xs",
    md: "px-3 py-1.5 text-sm",
    lg: "px-4 py-2 text-base",
  }

  const style = styles[level]
  const Icon = style.icon

  return (
    <div className={`inline-flex items-center gap-2 rounded-full ${style.bg} ${style.text} ${sizeClasses[size]}`}>
      <Icon className="h-4 w-4" />
      <span className="font-medium">{level}</span>
    </div>
  )
}
