import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { StatsCard } from '@/components/data/stats-card'
import { Users, DollarSign, Eye, Activity } from 'lucide-react'

const meta: Meta<typeof StatsCard> = {
  title: 'Data/StatsCard',
  component: StatsCard,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text', description: 'Label text above the value' },
    value: { control: 'text', description: 'Main value to display' },
  },
}

export default meta
type Story = StoryObj<typeof StatsCard>

export const Default: Story = {
  args: {
    label: 'Total Revenue',
    value: '$45,231',
    change: { value: 12.5, label: 'from last month' },
  },
}

export const Negative: Story = {
  args: {
    label: 'Bounce Rate',
    value: '34.2%',
    change: { value: -4.3, label: 'vs last week' },
  },
}

export const Flat: Story = {
  args: {
    label: 'Active Sessions',
    value: '1,234',
    change: { value: 0 },
  },
}

export const WithIcon: Story = {
  args: {
    label: 'Total Users',
    value: '12,543',
    change: { value: 8.1, label: 'from last month' },
    icon: <Users className="size-4" />,
  },
}

export const AnalyticsDashboard: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-4 max-w-2xl">
      <StatsCard
        label="Total Revenue"
        value="$45,231"
        change={{ value: 12.5, label: 'from last month' }}
        icon={<DollarSign className="size-4" />}
      />
      <StatsCard
        label="Total Users"
        value="12,543"
        change={{ value: 8.1, label: 'from last month' }}
        icon={<Users className="size-4" />}
      />
      <StatsCard
        label="Page Views"
        value="89,201"
        change={{ value: -2.4, label: 'from last week' }}
        icon={<Eye className="size-4" />}
      />
      <StatsCard
        label="Active Now"
        value="342"
        change={{ value: 15.2 }}
        icon={<Activity className="size-4" />}
      />
    </div>
  ),
}
