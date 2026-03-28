import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Loader } from '@/components/ui/loader'

const meta: Meta<typeof Loader> = {
  title: 'Feedback/Loader',
  component: Loader,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['spinner', 'dots', 'pulse'],
      description: 'Visual style of the loader',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size of the loader',
    },
  },
}

export default meta
type Story = StoryObj<typeof Loader>

export const Spinner: Story = {
  args: {
    variant: 'spinner',
    size: 'md',
  },
}

export const Dots: Story = {
  args: {
    variant: 'dots',
    size: 'md',
  },
}

export const Pulse: Story = {
  args: {
    variant: 'pulse',
    size: 'md',
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <div className="text-center space-y-2">
        <Loader variant="spinner" size="sm" />
        <p className="text-xs text-muted-foreground">Small</p>
      </div>
      <div className="text-center space-y-2">
        <Loader variant="spinner" size="md" />
        <p className="text-xs text-muted-foreground">Medium</p>
      </div>
      <div className="text-center space-y-2">
        <Loader variant="spinner" size="lg" />
        <p className="text-xs text-muted-foreground">Large</p>
      </div>
    </div>
  ),
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex items-center gap-8">
      <div className="text-center space-y-2">
        <Loader variant="spinner" />
        <p className="text-xs text-muted-foreground">Spinner</p>
      </div>
      <div className="text-center space-y-2">
        <Loader variant="dots" />
        <p className="text-xs text-muted-foreground">Dots</p>
      </div>
      <div className="text-center space-y-2">
        <Loader variant="pulse" />
        <p className="text-xs text-muted-foreground">Pulse</p>
      </div>
    </div>
  ),
}
