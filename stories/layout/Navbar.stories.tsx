import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Navbar, NavbarLink } from '@/components/layout/navbar'
import { Button } from '@/components/ui/button'

const meta: Meta<typeof Navbar> = {
  title: 'Layout/Navbar',
  component: Navbar,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
}

export default meta
type Story = StoryObj<typeof Navbar>

export const Default: Story = {
  render: () => (
    <Navbar
      logo={
        <>
          <svg width="18" height="18" viewBox="0 0 76 65" fill="currentColor">
            <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" />
          </svg>
          <span>Acme Inc</span>
        </>
      }
      actions={
        <>
          <Button variant="ghost" size="sm">Log in</Button>
          <Button size="sm">Sign Up</Button>
        </>
      }
    >
      <NavbarLink href="#" active>Dashboard</NavbarLink>
      <NavbarLink href="#">Projects</NavbarLink>
      <NavbarLink href="#">Team</NavbarLink>
      <NavbarLink href="#">Settings</NavbarLink>
    </Navbar>
  ),
}

export const Minimal: Story = {
  render: () => (
    <Navbar
      logo={<span className="text-base font-bold">Logo</span>}
      actions={<Button size="sm" variant="outline">Deploy</Button>}
    />
  ),
}

export const WithBranding: Story = {
  render: () => (
    <Navbar
      logo={
        <>
          <div className="flex size-6 items-center justify-center rounded-md bg-foreground text-background text-xs font-bold">A</div>
          <span>Attribution</span>
        </>
      }
      actions={
        <>
          <Button variant="ghost" size="sm">Docs</Button>
          <Button variant="ghost" size="sm">Support</Button>
          <Button size="sm">Get Started</Button>
        </>
      }
    >
      <NavbarLink href="#" active>Overview</NavbarLink>
      <NavbarLink href="#">Analytics</NavbarLink>
      <NavbarLink href="#">Campaigns</NavbarLink>
      <NavbarLink href="#">Reports</NavbarLink>
    </Navbar>
  ),
}
