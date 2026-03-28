"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface NavbarProps extends React.HTMLAttributes<HTMLElement> {
  logo?: React.ReactNode
  children?: React.ReactNode
  actions?: React.ReactNode
}

function Navbar({ className, logo, children, actions, ...props }: NavbarProps) {
  return (
    <nav
      data-slot="navbar"
      className={cn(
        "sticky top-0 z-50 flex h-14 items-center justify-between border-b border-border/50 bg-background/80 px-6 backdrop-blur-xl",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-6">
        {logo && (
          <div data-slot="navbar-logo" className="flex items-center gap-2 text-sm font-semibold tracking-tight">
            {logo}
          </div>
        )}
        {children && (
          <div data-slot="navbar-links" className="hidden items-center gap-1 md:flex">
            {children}
          </div>
        )}
      </div>
      {actions && (
        <div data-slot="navbar-actions" className="flex items-center gap-2">
          {actions}
        </div>
      )}
    </nav>
  )
}

interface NavbarLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  active?: boolean
}

function NavbarLink({ className, active, children, ...props }: NavbarLinkProps) {
  return (
    <a
      data-slot="navbar-link"
      className={cn(
        "rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
        active && "text-foreground",
        className
      )}
      {...props}
    >
      {children}
    </a>
  )
}

export { Navbar, NavbarLink }
export type { NavbarProps, NavbarLinkProps }
