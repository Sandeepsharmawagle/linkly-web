import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Container, Section } from '@/components/layout/container'
import { Button } from '@/components/ui/button'

const meta: Meta<typeof Container> = {
  title: 'Layout/Container',
  component: Container,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl', 'full'],
      description: 'Max width of the container',
    },
  },
}

export default meta
type Story = StoryObj<typeof Container>

export const Default: Story = {
  render: () => (
    <Container className="py-8">
      <div className="rounded-xl border border-dashed border-border/60 p-8 text-center">
        <p className="text-sm text-muted-foreground">Container (max-w-6xl by default)</p>
      </div>
    </Container>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="space-y-4 py-8">
      {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <Container key={size} size={size}>
          <div className="rounded-xl border border-dashed border-border/60 p-4 text-center">
            <p className="text-sm text-muted-foreground">size=&quot;{size}&quot;</p>
          </div>
        </Container>
      ))}
    </div>
  ),
}

export const WithSection: Story = {
  render: () => (
    <Container>
      <Section
        title="Overview"
        description="A quick look at your project metrics"
        actions={<Button variant="outline" size="sm">View All</Button>}
      >
        <div className="grid grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="rounded-xl border border-border/50 p-6">
              <p className="text-sm text-muted-foreground">Metric {i}</p>
              <p className="mt-1 text-2xl font-semibold">{i * 1234}</p>
            </div>
          ))}
        </div>
      </Section>
    </Container>
  ),
}
