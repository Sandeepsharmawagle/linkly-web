import * as React from "react"
import { cn } from "@/lib/utils"

interface ChartContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  description?: string
  actions?: React.ReactNode
  /** Minimum height for the chart area */
  height?: number
}

function ChartContainer({
  className,
  title,
  description,
  actions,
  height = 300,
  children,
  ...props
}: ChartContainerProps) {
  return (
    <div
      data-slot="chart-container"
      className={cn(
        "rounded-xl border border-border/50 bg-card",
        className
      )}
      {...props}
    >
      {(title || description || actions) && (
        <div className="flex items-start justify-between border-b border-border/50 p-6 pb-4">
          <div>
            {title && (
              <h3 className="text-sm font-semibold">{title}</h3>
            )}
            {description && (
              <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>
            )}
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      )}
      <div
        className="p-6"
        style={{ minHeight: height }}
      >
        {children || (
          <div className="flex h-full min-h-[inherit] items-center justify-center rounded-lg border border-dashed border-border/40">
            <span className="text-sm text-muted-foreground">Chart goes here</span>
          </div>
        )}
      </div>
    </div>
  )
}

export { ChartContainer }
export type { ChartContainerProps }
