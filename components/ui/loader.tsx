import * as React from "react"
import { cn } from "@/lib/utils"

interface LoaderProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "spinner" | "dots" | "pulse"
  size?: "sm" | "md" | "lg"
}

function Loader({ className, variant = "spinner", size = "md", ...props }: LoaderProps) {
  const sizeClasses = {
    sm: "size-4",
    md: "size-6",
    lg: "size-8",
  }

  if (variant === "dots") {
    return (
      <div
        data-slot="loader"
        className={cn("flex items-center gap-1", className)}
        {...props}
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={cn(
              "rounded-full bg-foreground/60",
              size === "sm" ? "size-1" : size === "md" ? "size-1.5" : "size-2",
              "animate-pulse"
            )}
            style={{ animationDelay: `${i * 200}ms` }}
          />
        ))}
      </div>
    )
  }

  if (variant === "pulse") {
    return (
      <div
        data-slot="loader"
        className={cn(
          "rounded-full bg-foreground/20 animate-pulse",
          sizeClasses[size],
          className
        )}
        {...props}
      />
    )
  }

  return (
    <div
      data-slot="loader"
      className={cn(sizeClasses[size], className)}
      role="status"
      {...props}
    >
      <svg
        className="animate-spin text-muted-foreground"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="3"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
        />
      </svg>
      <span className="sr-only">Loading...</span>
    </div>
  )
}

export { Loader }
export type { LoaderProps }
