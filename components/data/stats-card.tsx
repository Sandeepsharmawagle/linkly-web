import * as React from "react"
import { cn } from "@/lib/utils"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

interface StatsCardProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string
  value: string | number
  change?: {
    value: number
    label?: string
  }
  icon?: React.ReactNode
}

function StatsCard({ className, label, value, change, icon, ...props }: StatsCardProps) {
  const trend = change ? (change.value > 0 ? "up" : change.value < 0 ? "down" : "flat") : null

  return (
    <div
      data-slot="stats-card"
      className={cn(
        "rounded-xl border border-border/50 bg-card p-6 transition-shadow hover:shadow-sm",
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">{label}</span>
        {icon && (
          <span className="text-muted-foreground/60">{icon}</span>
        )}
      </div>
      <div className="mt-3 flex items-end gap-2">
        <span className="text-3xl font-semibold tracking-tight">{value}</span>
        {change && (
          <span
            className={cn(
              "mb-1 flex items-center gap-0.5 text-xs font-medium",
              trend === "up" && "text-emerald-600 dark:text-emerald-400",
              trend === "down" && "text-red-600 dark:text-red-400",
              trend === "flat" && "text-muted-foreground"
            )}
          >
            {trend === "up" && <TrendingUp className="size-3" />}
            {trend === "down" && <TrendingDown className="size-3" />}
            {trend === "flat" && <Minus className="size-3" />}
            {change.value > 0 ? "+" : ""}
            {change.value}%
          </span>
        )}
      </div>
      {change?.label && (
        <p className="mt-1 text-xs text-muted-foreground">{change.label}</p>
      )}
    </div>
  )
}

export { StatsCard }
export type { StatsCardProps }
