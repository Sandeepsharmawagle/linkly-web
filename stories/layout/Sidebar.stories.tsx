"use client"
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { Sidebar, SidebarItem } from '@/components/layout/sidebar'
import { Home, BarChart3, Settings, Users, FolderOpen, Bell } from 'lucide-react'

const meta: Meta<typeof Sidebar> = {
  title: 'Layout/Sidebar',
  component: Sidebar,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
}

export default meta
type Story = StoryObj<typeof Sidebar>

export const Default: Story = {
  render: () => (
    <div className="flex h-[500px] border rounded-xl overflow-hidden">
      <Sidebar
        header={<span className="text-sm font-semibold">Dashboard</span>}
      >
        <div className="space-y-1">
          <SidebarItem icon={<Home className="size-4" />} active>Home</SidebarItem>
          <SidebarItem icon={<BarChart3 className="size-4" />}>Analytics</SidebarItem>
          <SidebarItem icon={<Users className="size-4" />}>Team</SidebarItem>
          <SidebarItem icon={<FolderOpen className="size-4" />}>Projects</SidebarItem>
          <SidebarItem icon={<Bell className="size-4" />}>Notifications</SidebarItem>
          <SidebarItem icon={<Settings className="size-4" />}>Settings</SidebarItem>
        </div>
      </Sidebar>
      <div className="flex-1 p-6">
        <p className="text-sm text-muted-foreground">Main content area</p>
      </div>
    </div>
  ),
}

const CollapsibleDemo = () => {
  const [collapsed, setCollapsed] = useState(false)
  return (
    <div className="flex h-[500px] border rounded-xl overflow-hidden">
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed(!collapsed)}
        header={!collapsed ? <span className="text-sm font-semibold">App</span> : undefined}
      >
        <div className="space-y-1">
          <SidebarItem icon={<Home className="size-4" />} active collapsed={collapsed}>Home</SidebarItem>
          <SidebarItem icon={<BarChart3 className="size-4" />} collapsed={collapsed}>Analytics</SidebarItem>
          <SidebarItem icon={<Users className="size-4" />} collapsed={collapsed}>Team</SidebarItem>
          <SidebarItem icon={<Settings className="size-4" />} collapsed={collapsed}>Settings</SidebarItem>
        </div>
      </Sidebar>
      <div className="flex-1 p-6">
        <p className="text-sm text-muted-foreground">Click the toggle button to collapse/expand the sidebar.</p>
      </div>
    </div>
  )
}

export const Collapsible: Story = {
  render: () => <CollapsibleDemo />,
}

export const CollapsedState: Story = {
  render: () => (
    <div className="flex h-[500px] border rounded-xl overflow-hidden">
      <Sidebar collapsed>
        <div className="space-y-1">
          <SidebarItem icon={<Home className="size-4" />} active collapsed>Home</SidebarItem>
          <SidebarItem icon={<BarChart3 className="size-4" />} collapsed>Analytics</SidebarItem>
          <SidebarItem icon={<Users className="size-4" />} collapsed>Team</SidebarItem>
          <SidebarItem icon={<Settings className="size-4" />} collapsed>Settings</SidebarItem>
        </div>
      </Sidebar>
      <div className="flex-1 p-6">
        <p className="text-sm text-muted-foreground">Sidebar in collapsed state (icon-only)</p>
      </div>
    </div>
  ),
}
