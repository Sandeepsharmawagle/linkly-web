"use client"
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Toaster } from '@/components/ui/sonner'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'

const meta: Meta = {
  title: 'Feedback/Toast',
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <>
        <Story />
        <Toaster />
      </>
    ),
  ],
}

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() => toast('Event has been created')}
    >
      Show Toast
    </Button>
  ),
}

export const Success: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() => toast.success('Project deployed successfully')}
    >
      Success Toast
    </Button>
  ),
}

export const ErrorToast: Story = {
  name: 'Error',
  render: () => (
    <Button
      variant="outline"
      onClick={() => toast.error('Something went wrong')}
    >
      Error Toast
    </Button>
  ),
}

export const WithDescription: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() =>
        toast('Deployment started', {
          description: 'Your project is being deployed to production.',
        })
      }
    >
      Toast with Description
    </Button>
  ),
}

export const WithAction: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() =>
        toast('File deleted', {
          description: 'The file has been moved to trash.',
          action: {
            label: 'Undo',
            onClick: () => toast('File restored'),
          },
        })
      }
    >
      Toast with Action
    </Button>
  ),
}

export const AllTypes: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" size="sm" onClick={() => toast('Default toast')}>Default</Button>
      <Button variant="outline" size="sm" onClick={() => toast.success('Success!')}>Success</Button>
      <Button variant="outline" size="sm" onClick={() => toast.error('Error!')}>Error</Button>
      <Button variant="outline" size="sm" onClick={() => toast.warning('Warning!')}>Warning</Button>
      <Button variant="outline" size="sm" onClick={() => toast.info('Info message')}>Info</Button>
      <Button variant="outline" size="sm" onClick={() => toast.loading('Loading...')}>Loading</Button>
    </div>
  ),
}
