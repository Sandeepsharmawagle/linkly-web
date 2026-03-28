import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { LoginScreen } from '@/components/screens/auth/login-screen'

const meta: Meta<typeof LoginScreen> = {
  title: 'Screens/Auth/Login',
  component: LoginScreen,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    error: {
      control: 'text',
      description: 'Error message to display',
    },
  },
}

export default meta
type Story = StoryObj<typeof LoginScreen>

export const Default: Story = {
  args: {},
}

export const WithError: Story = {
  args: {
    error: 'Invalid email or password. Please try again.',
  },
}
