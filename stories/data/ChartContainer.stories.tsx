import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { ChartContainer } from '@/components/data/chart-container'
import { Button } from '@/components/ui/button'

const meta: Meta<typeof ChartContainer> = {
  title: 'Data/ChartContainer',
  component: ChartContainer,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text', description: 'Chart title' },
    description: { control: 'text', description: 'Chart description' },
    height: { control: 'number', description: 'Minimum height of chart area' },
  },
}

export default meta
type Story = StoryObj<typeof ChartContainer>

export const Default: Story = {
  args: {
    title: 'Revenue Overview',
    description: 'Monthly revenue for the current year',
  },
}

export const WithActions: Story = {
  render: () => (
    <ChartContainer
      title="Conversion Rate"
      description="Daily conversion rate over the past 30 days"
      actions={
        <>
          <Button variant="ghost" size="xs">7D</Button>
          <Button variant="secondary" size="xs">30D</Button>
          <Button variant="ghost" size="xs">90D</Button>
        </>
      }
    />
  ),
}

export const WithContent: Story = {
  render: () => (
    <ChartContainer
      title="User Signups"
      description="New registrations per day"
      height={250}
    >
      <div className="flex h-full min-h-[250px] items-end justify-around gap-2 px-4">
        {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 50].map((h, i) => (
          <div
            key={i}
            className="w-full rounded-t-md bg-foreground/10 transition-colors hover:bg-foreground/20"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    </ChartContainer>
  ),
}

export const SmallChart: Story = {
  render: () => (
    <div className="max-w-sm">
      <ChartContainer
        title="Latency (ms)"
        height={150}
      >
        <div className="flex h-full min-h-[150px] items-end justify-around gap-1 px-4">
          {[20, 35, 15, 45, 30, 55, 25, 40, 20, 35, 50, 30, 25, 40, 35].map((h, i) => (
            <div
              key={i}
              className="w-full rounded-t-sm bg-accent-orange/30 transition-colors hover:bg-accent-orange/50"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </ChartContainer>
    </div>
  ),
}
