import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { EmptyState } from '@/components/ui/empty-state'
import { FileText, Image, Search, Users } from 'lucide-react'

const meta: Meta<typeof EmptyState> = {
  title: 'Feedback/EmptyState',
  component: EmptyState,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof EmptyState>

export const Default: Story = {
  args: {
    title: 'No results found',
    description: 'Try adjusting your search or filter to find what you\'re looking for.',
  },
}

export const WithAction: Story = {
  args: {
    title: 'No projects yet',
    description: 'Get started by creating your first project.',
    action: {
      label: 'Create Project',
      onClick: () => alert('Create project clicked'),
    },
  },
}

export const CustomIcon: Story = {
  render: () => (
    <div className="space-y-6 max-w-lg">
      <EmptyState
        icon={<Search className="size-5" />}
        title="No search results"
        description="We couldn't find anything matching your search. Try different keywords."
      />
      <EmptyState
        icon={<Users className="size-5" />}
        title="No team members"
        description="Start building your team by inviting collaborators."
        action={{ label: 'Invite People', onClick: () => {} }}
      />
    </div>
  ),
}

export const Variations: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-4 max-w-2xl">
      <EmptyState
        icon={<FileText className="size-5" />}
        title="No documents"
        description="Upload your first document to get started."
      />
      <EmptyState
        icon={<Image className="size-5" />}
        title="No images"
        description="Drag and drop images here."
      />
    </div>
  ),
}
