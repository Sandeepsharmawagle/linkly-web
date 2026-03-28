import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { DashboardScreen } from '@/components/screens/dashboard/dashboard-screen'

const meta: Meta<typeof DashboardScreen> = {
  title: 'Screens/Dashboard/Main',
  component: DashboardScreen,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
}

export default meta
type Story = StoryObj<typeof DashboardScreen>

export const Default: Story = {
  args: {},
}
