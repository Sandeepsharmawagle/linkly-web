"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface SidebarProps extends React.HTMLAttributes<HTMLElement> {
  collapsed?: boolean
  onToggle?: () => void
  header?: React.ReactNode
  footer?: React.ReactNode
}

function Sidebar({
  className,
  collapsed = false,
  onToggle,
  header,
  footer,
  children,
  ...props
}: SidebarProps) {
  return (
    <aside
      data-slot="sidebar"
      data-collapsed={collapsed}
      className={cn(
        "relative flex h-full flex-col border-r border-border/50 bg-background transition-[width] duration-300 ease-in-out",
        collapsed ? "w-16" : "w-64",
        className
      )}
      {...props}
    >
      {header && (
        <div data-slot="sidebar-header" className="flex h-14 items-center border-b border-border/50 px-4">
          {header}
        </div>
      )}
      <div className="flex-1 overflow-y-auto p-3">
        {children}
      </div>
      {footer && (
        <div data-slot="sidebar-footer" className="border-t border-border/50 p-3">
          {footer}
        </div>
      )}
      {onToggle && (
        <button
          onClick={onToggle}
          className="absolute -right-3 top-20 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-background text-muted-foreground shadow-sm transition-colors hover:text-foreground"
        >
          {collapsed ? <ChevronRight className="size-3" /> : <ChevronLeft className="size-3" />}
        </button>
      )}
    </aside>
  )
}

interface SidebarItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: React.ReactNode
  active?: boolean
  collapsed?: boolean
}

function SidebarItem({ className, icon, active, collapsed, children, ...props }: SidebarItemProps) {
  return (
    <button
      data-slot="sidebar-item"
      className={cn(
        "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
        active && "bg-muted text-foreground",
        collapsed && "justify-center px-0",
        className
      )}
      {...props}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {!collapsed && children}
    </button>
  )
}

export { Sidebar, SidebarItem }
export type { SidebarProps, SidebarItemProps }
