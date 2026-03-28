"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Sidebar, SidebarItem } from "@/components/layout/sidebar"
import { Navbar, NavbarLink } from "@/components/layout/navbar"
import { StatsCard } from "@/components/data/stats-card"
import { ChartContainer } from "@/components/data/chart-container"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  BarChart3,
  Bell,
  Download,
  FolderOpen,
  Hexagon,
  Home,
  Layers,
  Search,
  Settings,
  Users,
  Zap,
  MousePointerClick,
  Smartphone,
  Globe,
  CreditCard,
  ChevronsUpDown,
} from "lucide-react"

/* ─── Mock data ─── */

const stats = [
  { label: "Total Installs", value: "24,521", change: { value: 12.5, label: "vs last month" }, icon: <Smartphone className="size-4 text-orange-500" />, glowClass: "bg-orange-500/10" },
  { label: "Active Users", value: "8,312", change: { value: 4.2, label: "vs last month" }, icon: <Users className="size-4 text-blue-500" />, glowClass: "bg-blue-500/10" },
  { label: "Revenue", value: "$42.8K", change: { value: -2.1, label: "vs last month" }, icon: <CreditCard className="size-4 text-emerald-500" />, glowClass: "bg-emerald-500/10" },
  { label: "Conversion Rate", value: "3.24%", change: { value: 0.8, label: "vs last month" }, icon: <MousePointerClick className="size-4 text-purple-500" />, glowClass: "bg-purple-500/10" },
]

const campaigns = [
  { name: "Summer Launch 2024", clicks: "12,842", installs: "3,219", ctr: "25.1%", status: "Active" },
  { name: "Product Hunt Feature", clicks: "8,391", installs: "2,105", ctr: "25.1%", status: "Active" },
  { name: "Twitter Ads — Q1", clicks: "6,203", installs: "1,024", ctr: "16.5%", status: "Paused" },
  { name: "Referral Program", clicks: "4,512", installs: "1,892", ctr: "41.9%", status: "Active" },
  { name: "Google UAC — Brand", clicks: "3,891", installs: "812", ctr: "20.9%", status: "Ended" },
]

const activityEvents = [
  { time: "2 min ago", text: 'New install from Campaign "Summer Launch"', icon: <Smartphone className="size-3.5" /> },
  { time: "8 min ago", text: "Revenue milestone: $42K reached", icon: <Zap className="size-3.5 text-accent-orange" /> },
  { time: "23 min ago", text: 'Campaign "Referral Program" hit 1,500 installs', icon: <Layers className="size-3.5 text-emerald-500" /> },
  { time: "1 hr ago", text: "New user signup via Google UAC", icon: <Globe className="size-3.5 text-blue-500" /> },
  { time: "2 hr ago", text: "CTR spike detected on Product Hunt campaign", icon: <MousePointerClick className="size-3.5 text-purple-500" /> },
]

/* ─── Sparkline SVG placeholder charts ─── */

function MiniLineChart() {
  const points = [20, 35, 28, 42, 38, 55, 48, 62, 58, 72, 65, 80]
  const width = 480
  const height = 200
  const padding = 20

  const xStep = (width - padding * 2) / (points.length - 1)
  const maxY = Math.max(...points)
  const minY = Math.min(...points)
  const yScale = (height - padding * 2) / (maxY - minY || 1)

  const pathD = points
    .map((p, i) => {
      const x = padding + i * xStep
      const y = height - padding - (p - minY) * yScale
      return `${i === 0 ? "M" : "L"} ${x} ${y}`
    })
    .join(" ")

  const areaD = `${pathD} L ${padding + (points.length - 1) * xStep} ${height - padding} L ${padding} ${height - padding} Z`

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-full w-full">
      {[0.25, 0.5, 0.75].map((frac) => (
        <line
          key={frac}
          x1={padding}
          x2={width - padding}
          y1={padding + (height - padding * 2) * frac}
          y2={padding + (height - padding * 2) * frac}
          className="stroke-border/30"
          strokeDasharray="4 4"
        />
      ))}
      <path d={areaD} className="fill-foreground/5" />
      <path d={pathD} fill="none" className="stroke-foreground" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {points.map((p, i) => {
        const x = padding + i * xStep
        const y = height - padding - (p - minY) * yScale
        return <circle key={i} cx={x} cy={y} r="3" className="fill-background stroke-foreground transition-all hover:r-4 hover:stroke-accent-orange" strokeWidth="2.5" />
      })}
    </svg>
  )
}

function MiniBarChart() {
  const bars = [
    { label: "Summer", value: 85 },
    { label: "PH", value: 62 },
    { label: "Twitter", value: 45 },
    { label: "Referral", value: 78 },
    { label: "Google", value: 35 },
  ]
  const maxVal = Math.max(...bars.map((b) => b.value))
  const width = 480
  const height = 200
  const padding = 20
  const barWidth = (width - padding * 2) / bars.length - 12

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-full w-full">
      {[0.25, 0.5, 0.75].map((frac) => (
        <line
          key={frac}
          x1={padding}
          x2={width - padding}
          y1={padding + (height - padding * 2) * frac}
          y2={padding + (height - padding * 2) * frac}
          className="stroke-border/30"
          strokeDasharray="4 4"
        />
      ))}
      {bars.map((bar, i) => {
        const barH = (bar.value / maxVal) * (height - padding * 2)
        const x = padding + i * ((width - padding * 2) / bars.length) + 6
        const y = height - padding - barH
        return (
          <g key={i} className="group cursor-pointer">
            <rect
              x={x}
              y={y}
              width={barWidth}
              height={barH}
              rx={6}
              className="fill-foreground/10 transition-colors group-hover:fill-accent-orange/90"
            />
            <rect
              x={x}
              y={y + barH - 4}
              width={barWidth}
              height={4}
              className="fill-foreground transition-colors group-hover:fill-accent-orange"
            />
            <text
              x={x + barWidth / 2}
              y={height - 4}
              textAnchor="middle"
              className="fill-muted-foreground text-[10px] font-medium transition-colors group-hover:fill-foreground"
            >
              {bar.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

/* ─── Dashboard Screen ─── */

function DashboardScreen({ className }: { className?: string }) {
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(true)

  return (
    <div className={cn("flex h-screen w-full bg-background selection:bg-accent-orange/20 selection:text-foreground", className)}>
      {/* Sidebar - Collapsed by default for a wider feel */}
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        header={
          !sidebarCollapsed ? (
            <div className="flex w-full items-center justify-between rounded-md border border-border/50 bg-card p-1.5 shadow-sm transition-colors hover:bg-muted cursor-pointer">
              <div className="flex items-center gap-2">
                <div className="flex size-6 items-center justify-center rounded bg-foreground text-background">
                  <Hexagon className="size-3" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold leading-none text-foreground tracking-tight">Vercel Inc.</span>
                  <span className="text-[10px] text-muted-foreground">Pro Plan</span>
                </div>
              </div>
              <ChevronsUpDown className="size-3 text-muted-foreground" />
            </div>
          ) : (
            <div className="flex w-full justify-center">
              <div className="flex size-7 items-center justify-center rounded-lg bg-foreground text-background shadow-sm">
                <Hexagon className="size-4" />
              </div>
            </div>
          )
        }
        footer={
          <SidebarItem icon={<Settings className="size-4" />} collapsed={sidebarCollapsed}>
            Settings
          </SidebarItem>
        }
        className="bg-card dark:bg-zinc-950"
      >
        <div className="space-y-1">
          <SidebarItem icon={<Home className="size-4" />} active collapsed={sidebarCollapsed}>Overview</SidebarItem>
          <SidebarItem icon={<BarChart3 className="size-4" />} collapsed={sidebarCollapsed}>Analytics</SidebarItem>
          <SidebarItem icon={<Layers className="size-4" />} collapsed={sidebarCollapsed}>Campaigns</SidebarItem>
          <SidebarItem icon={<FolderOpen className="size-4" />} collapsed={sidebarCollapsed}>Projects</SidebarItem>
          <SidebarItem icon={<Users className="size-4" />} collapsed={sidebarCollapsed}>Team</SidebarItem>
        </div>
      </Sidebar>

      {/* Main area */}
      <div className="flex flex-1 flex-col overflow-hidden relative">
        {/* Subtle background glow effect over the entire dashboard */}
        <div className="absolute top-[-20%] left-1/2 w-[800px] h-[400px] -translate-x-1/2 bg-accent-orange/5 blur-[120px] rounded-[100%] pointer-events-none" />

        {/* Global sticky header container */}
        <div className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/70 backdrop-blur-2xl transition-all">
          <Navbar
            className="border-none bg-transparent h-14 backdrop-blur-none px-4 sm:px-6 lg:px-8"
            logo={
              <div className="flex items-center gap-2.5">
                {/* Project Context Selector */}
                <div className="flex items-center gap-2 rounded-full border border-border/60 bg-card/50 px-3 py-1 shadow-sm transition-all hover:bg-muted/80 hover:shadow cursor-pointer">
                  <div className="flex size-4 items-center justify-center rounded bg-foreground text-background">
                    <Hexagon className="size-2.5" />
                  </div>
                  <span className="text-xs font-semibold tracking-tight">linkly-web</span>
                  <Badge variant="secondary" className="h-[18px] px-1.5 text-[10px] font-medium leading-none rounded-sm bg-muted-foreground/10 text-muted-foreground hover:bg-muted-foreground/20 border-none">Production</Badge>
                  <ChevronsUpDown className="ml-1 size-3 text-muted-foreground" />
                </div>
              </div>
            }
            actions={
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="size-8 rounded-full">
                  <Search className="size-4" />
                </Button>
                <Button variant="ghost" size="icon" className="size-8 rounded-full relative">
                  <Bell className="size-4" />
                  <span className="absolute top-2 right-2 flex size-1.5 rounded-full bg-accent-orange" />
                </Button>
                <div className="ml-2 flex size-7 items-center justify-center rounded-full border border-border bg-gradient-to-tr from-accent-orange/20 to-zinc-200 dark:to-zinc-800 text-xs font-semibold cursor-pointer shadow-sm hover:shadow transition-shadow">
                  A
                </div>
              </div>
            }
          />
          {/* Sub-navigation tabs (Vercel style) */}
          <div className="flex items-center space-x-6 px-4 sm:px-6 lg:px-8 overflow-x-auto no-scrollbar">
            <button className="border-b-[2px] border-foreground py-3 text-sm font-medium text-foreground transition-all">
              Overview
            </button>
            <button className="border-b-[2px] border-transparent py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:border-muted-foreground/30 transition-all whitespace-nowrap">
              Integrations
            </button>
            <button className="border-b-[2px] border-transparent py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:border-muted-foreground/30 transition-all whitespace-nowrap">
              Usage
            </button>
            <button className="border-b-[2px] border-transparent py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:border-muted-foreground/30 transition-all whitespace-nowrap">
              Domains
            </button>
            <button className="border-b-[2px] border-transparent py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:border-muted-foreground/30 transition-all whitespace-nowrap">
              Settings
            </button>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-[1280px] space-y-8 p-4 sm:p-6 lg:p-8 pt-6">
            
            {/* Page header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight">Overview</h1>
                <p className="mt-1 text-sm text-muted-foreground font-medium">
                  Track your app installs, revenue, and campaign performance across all platforms.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" className="h-9 shadow-sm bg-background border-border hover:bg-muted font-medium text-xs sm:text-sm">
                  <Download className="mr-2 size-3.5" />
                  Export
                </Button>
                <Button className="h-9 shadow-sm hover:bg-accent-orange font-medium text-xs sm:text-sm">
                  Create Campaign
                </Button>
              </div>
            </div>

            {/* Elevated Stats row */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="group relative overflow-hidden rounded-xl border border-border/50 bg-card/60 backdrop-blur-sm p-6 shadow-sm transition-all hover:shadow-md hover:border-border">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-muted-foreground">{stat.label}</span>
                    <div className={cn("flex size-8 items-center justify-center rounded-lg shadow-inner", stat.glowClass)}>
                      {stat.icon}
                    </div>
                  </div>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-3xl font-bold tracking-tight text-foreground">{stat.value}</span>
                  </div>
                  <div className="mt-1">
                    <span className="text-sm font-medium text-foreground tracking-tight">
                      {stat.change.value > 0 ? "+" : ""}{stat.change.value}%
                    </span>
                    <span className="text-sm text-muted-foreground ml-1">from last month</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Charts row */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <ChartContainer
                title="Events Over Time"
                description="Daily installs and events for the last 30 days"
                height={260}
                className="shadow-sm border-border/50 bg-card/60 backdrop-blur-sm"
              >
                <MiniLineChart />
              </ChartContainer>
              <ChartContainer
                title="Campaign Performance"
                description="Installs by campaign source"
                height={260}
                className="shadow-sm border-border/50 bg-card/60 backdrop-blur-sm"
              >
                <MiniBarChart />
              </ChartContainer>
            </div>

            {/* Table + Activity feed row */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
              {/* Campaign table with elevated styling */}
              <div className="xl:col-span-2 rounded-xl border border-border/50 bg-card/60 backdrop-blur-sm shadow-sm overflow-hidden flex flex-col">
                <div className="flex items-center justify-between border-b border-border/40 p-5 bg-card/40">
                  <div>
                    <h3 className="text-base font-semibold tracking-tight">Campaigns</h3>
                    <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                      Performance overview of recent marketing channels
                    </p>
                  </div>
                  <Button variant="ghost" size="sm" className="h-8 text-xs font-medium">
                    View all projects
                  </Button>
                </div>
                <div className="flex-1 overflow-x-auto">
                  <Table className="w-full">
                    <TableHeader className="bg-muted/30">
                      <TableRow className="border-border/40 hover:bg-transparent">
                        <TableHead className="h-10 text-xs font-semibold px-5">Campaign Name</TableHead>
                        <TableHead className="text-right h-10 text-xs font-semibold">Clicks</TableHead>
                        <TableHead className="text-right h-10 text-xs font-semibold">Installs</TableHead>
                        <TableHead className="text-right h-10 text-xs font-semibold">CTR</TableHead>
                        <TableHead className="text-right h-10 text-xs font-semibold px-5">State</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {campaigns.map((campaign) => (
                        <TableRow key={campaign.name} className="border-border/40 group transition-colors hover:bg-muted/40 cursor-pointer">
                          <TableCell className="font-medium text-sm px-5 py-3.5 group-hover:text-foreground text-foreground/90">
                            {campaign.name}
                          </TableCell>
                          <TableCell className="text-right text-sm text-muted-foreground font-medium">
                            {campaign.clicks}
                          </TableCell>
                          <TableCell className="text-right text-sm text-foreground/80 font-medium">
                            {campaign.installs}
                          </TableCell>
                          <TableCell className="text-right text-sm text-muted-foreground font-medium">
                            {campaign.ctr}
                          </TableCell>
                          <TableCell className="text-right px-5 py-3.5">
                            <Badge
                              variant={
                                campaign.status === "Active"
                                  ? "default"
                                  : campaign.status === "Paused"
                                    ? "secondary"
                                    : "outline"
                              }
                              className={cn(
                                "h-5 px-2 text-[10.px] rounded font-medium border-0 tracking-wide",
                                campaign.status === "Active" ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/25" : "",
                                campaign.status === "Paused" ? "bg-amber-500/15 text-amber-700 dark:text-amber-400 hover:bg-amber-500/25" : "",
                                campaign.status === "Ended" ? "bg-muted text-muted-foreground hover:bg-muted/80" : ""
                              )}
                            >
                              {campaign.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>

              {/* Enhanced Activity Feed (Timeline style) */}
              <div className="rounded-xl border border-border/50 bg-card/60 backdrop-blur-sm shadow-sm flex flex-col">
                <div className="border-b border-border/40 p-5 bg-card/40">
                  <h3 className="text-base font-semibold tracking-tight">Recent Activity</h3>
                  <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                    Real-time operational events
                  </p>
                </div>
                <div className="p-6">
                  <div className="relative pl-[22px]">
                    {/* Vertical tracking line */}
                    <div className="absolute left-[7px] top-2 bottom-4 w-px bg-gradient-to-b from-border via-border/60 to-transparent" />
                    
                    <div className="space-y-6">
                      {activityEvents.map((event, i) => (
                        <div key={i} className="relative group">
                          {/* Timeline node */}
                          <div className="absolute -left-[29px] top-[2px] flex size-7 items-center justify-center rounded-full border border-border/80 bg-background shadow-xs transition-colors group-hover:border-foreground/30 group-hover:shadow-sm z-10">
                            {event.icon}
                          </div>
                          <div className="flex flex-col min-w-0 pb-1">
                            <p className="text-sm font-medium leading-snug text-foreground/90 transition-colors group-hover:text-foreground">
                              {event.text}
                            </p>
                            <p className="mt-1 text-xs font-medium text-muted-foreground/80">
                              {event.time}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <Button variant="outline" className="w-full mt-6 h-9 shadow-sm bg-background">
                    View full log
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export { DashboardScreen }
