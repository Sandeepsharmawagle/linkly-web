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
} from "lucide-react"

/* ─── Mock data ─── */

const stats = [
  { label: "Total Installs", value: "24,521", change: { value: 12.5, label: "vs last month" }, icon: <Smartphone className="size-4" /> },
  { label: "Active Users", value: "8,312", change: { value: 4.2, label: "vs last month" }, icon: <Users className="size-4" /> },
  { label: "Revenue", value: "$42.8K", change: { value: -2.1, label: "vs last month" }, icon: <CreditCard className="size-4" /> },
  { label: "Conversion Rate", value: "3.24%", change: { value: 0.8, label: "vs last month" }, icon: <MousePointerClick className="size-4" /> },
]

const campaigns = [
  { name: "Summer Launch 2024", clicks: "12,842", installs: "3,219", ctr: "25.1%", status: "Active" },
  { name: "Product Hunt Feature", clicks: "8,391", installs: "2,105", ctr: "25.1%", status: "Active" },
  { name: "Twitter Ads — Q1", clicks: "6,203", installs: "1,024", ctr: "16.5%", status: "Paused" },
  { name: "Referral Program", clicks: "4,512", installs: "1,892", ctr: "41.9%", status: "Active" },
  { name: "Google UAC — Brand", clicks: "3,891", installs: "812", ctr: "20.9%", status: "Ended" },
]

const activityEvents = [
  { time: "2 min ago", text: 'New install from Campaign "Summer Launch 2024"', icon: <Smartphone className="size-3.5" /> },
  { time: "8 min ago", text: "Revenue milestone: $42K reached", icon: <Zap className="size-3.5" /> },
  { time: "23 min ago", text: 'Campaign "Referral Program" hit 1,500 installs', icon: <Layers className="size-3.5" /> },
  { time: "1 hr ago", text: "New user signup via Google UAC", icon: <Globe className="size-3.5" /> },
  { time: "2 hr ago", text: "CTR spike detected on Product Hunt campaign", icon: <MousePointerClick className="size-3.5" /> },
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
      {/* Grid lines */}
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
      {/* Area fill */}
      <path d={areaD} className="fill-foreground/5" />
      {/* Line */}
      <path d={pathD} fill="none" className="stroke-foreground" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Dots */}
      {points.map((p, i) => {
        const x = padding + i * xStep
        const y = height - padding - (p - minY) * yScale
        return <circle key={i} cx={x} cy={y} r="3" className="fill-background stroke-foreground" strokeWidth="2" />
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
  const barWidth = (width - padding * 2) / bars.length - 8

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-full w-full">
      {/* Grid lines */}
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
        const x = padding + i * ((width - padding * 2) / bars.length) + 4
        const y = height - padding - barH
        return (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width={barWidth}
              height={barH}
              rx={4}
              className="fill-foreground/80 transition-colors hover:fill-accent-orange"
            />
            <text
              x={x + barWidth / 2}
              y={height - 4}
              textAnchor="middle"
              className="fill-muted-foreground text-[10px]"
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
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false)

  return (
    <div className={cn("flex h-screen w-full bg-background", className)}>
      {/* Sidebar */}
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        header={
          !sidebarCollapsed ? (
            <div className="flex items-center gap-2">
              <div className="flex size-7 items-center justify-center rounded-lg bg-foreground text-background">
                <Hexagon className="size-3.5" />
              </div>
              <span className="text-sm font-semibold tracking-tight">Linkrunner</span>
            </div>
          ) : (
            <div className="flex w-full justify-center">
              <div className="flex size-7 items-center justify-center rounded-lg bg-foreground text-background">
                <Hexagon className="size-3.5" />
              </div>
            </div>
          )
        }
        footer={
          <SidebarItem
            icon={<Settings className="size-4" />}
            collapsed={sidebarCollapsed}
          >
            Settings
          </SidebarItem>
        }
      >
        <div className="space-y-1">
          <SidebarItem icon={<Home className="size-4" />} active collapsed={sidebarCollapsed}>
            Overview
          </SidebarItem>
          <SidebarItem icon={<BarChart3 className="size-4" />} collapsed={sidebarCollapsed}>
            Analytics
          </SidebarItem>
          <SidebarItem icon={<Layers className="size-4" />} collapsed={sidebarCollapsed}>
            Campaigns
          </SidebarItem>
          <SidebarItem icon={<FolderOpen className="size-4" />} collapsed={sidebarCollapsed}>
            Projects
          </SidebarItem>
          <SidebarItem icon={<Users className="size-4" />} collapsed={sidebarCollapsed}>
            Team
          </SidebarItem>
        </div>
      </Sidebar>

      {/* Main area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Navbar */}
        <Navbar
          logo={<span className="text-sm font-medium text-muted-foreground">Overview</span>}
          actions={
            <div className="flex items-center gap-1.5">
              <Button variant="ghost" size="icon-sm">
                <Search className="size-4" />
              </Button>
              <Button variant="ghost" size="icon-sm">
                <Bell className="size-4" />
              </Button>
              <div className="ml-2 flex size-7 items-center justify-center rounded-full bg-foreground text-xs font-medium text-background">
                A
              </div>
            </div>
          }
        >
          <NavbarLink href="#" active>Dashboard</NavbarLink>
          <NavbarLink href="#">Campaigns</NavbarLink>
          <NavbarLink href="#">Reports</NavbarLink>
        </Navbar>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-7xl space-y-6 p-6">
            {/* Page header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-xl font-semibold tracking-tight">Dashboard</h1>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  Track your app installs, revenue, and campaign performance.
                </p>
              </div>
              <Button variant="outline" size="sm">
                <Download className="size-3.5" />
                Export
              </Button>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <StatsCard
                  key={stat.label}
                  label={stat.label}
                  value={stat.value}
                  change={stat.change}
                  icon={stat.icon}
                />
              ))}
            </div>

            {/* Charts row */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <ChartContainer
                title="Events Over Time"
                description="Daily installs and events for the last 30 days"
                height={240}
              >
                <MiniLineChart />
              </ChartContainer>
              <ChartContainer
                title="Campaign Performance"
                description="Installs by campaign source"
                height={240}
              >
                <MiniBarChart />
              </ChartContainer>
            </div>

            {/* Table + Activity feed row */}
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
              {/* Campaign table */}
              <div className="xl:col-span-2 rounded-xl border border-border/50 bg-card">
                <div className="flex items-center justify-between border-b border-border/50 p-6 pb-4">
                  <div>
                    <h3 className="text-sm font-semibold">Campaigns</h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Performance overview of all campaigns
                    </p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-xs">
                    View all
                  </Button>
                </div>
                <div className="p-6 pt-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Campaign</TableHead>
                        <TableHead className="text-right">Clicks</TableHead>
                        <TableHead className="text-right">Installs</TableHead>
                        <TableHead className="text-right">CTR</TableHead>
                        <TableHead className="text-right">Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {campaigns.map((campaign) => (
                        <TableRow key={campaign.name}>
                          <TableCell className="font-medium">
                            {campaign.name}
                          </TableCell>
                          <TableCell className="text-right text-muted-foreground">
                            {campaign.clicks}
                          </TableCell>
                          <TableCell className="text-right text-muted-foreground">
                            {campaign.installs}
                          </TableCell>
                          <TableCell className="text-right text-muted-foreground">
                            {campaign.ctr}
                          </TableCell>
                          <TableCell className="text-right">
                            <Badge
                              variant={
                                campaign.status === "Active"
                                  ? "default"
                                  : campaign.status === "Paused"
                                    ? "secondary"
                                    : "outline"
                              }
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

              {/* Activity feed */}
              <div className="rounded-xl border border-border/50 bg-card">
                <div className="border-b border-border/50 p-6 pb-4">
                  <h3 className="text-sm font-semibold">Recent Activity</h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Latest events and updates
                  </p>
                </div>
                <div className="p-6 pt-4">
                  <div className="space-y-4">
                    {activityEvents.map((event, i) => (
                      <div key={i} className="flex gap-3">
                        <div className="flex size-7 shrink-0 items-center justify-center rounded-full border border-border/50 bg-muted/50 text-muted-foreground">
                          {event.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm leading-snug text-foreground/90">
                            {event.text}
                          </p>
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            {event.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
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
