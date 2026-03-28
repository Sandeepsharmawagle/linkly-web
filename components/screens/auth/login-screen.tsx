"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Hexagon, AlertCircle, Github, Loader2 } from "lucide-react"

interface LoginScreenProps {
  error?: string
  onSubmit?: (email: string, password: string) => void
}

function LoginScreen({ error, onSubmit }: LoginScreenProps) {
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [isLoading, setIsLoading] = React.useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      onSubmit?.(email, password)
    }, 1000)
  }

  return (
    <div className="grid min-h-screen w-full grid-cols-1 lg:grid-cols-2 bg-background">
      {/* Left Panel - Branding (Hidden on mobile) */}
      <div className="relative hidden flex-col justify-between bg-zinc-950 p-10 text-white overflow-hidden lg:flex">
        {/* Subtle abstract background effects */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />
        <div className="absolute top-0 left-0 w-full h-[500px] bg-[radial-gradient(circle_at_top_left,rgba(255,100,0,0.1),transparent_50%)] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-accent-orange/15 blur-[120px] rounded-full pointer-events-none" />
        
        {/* Logo */}
        <div className="relative z-10 flex items-center gap-2 font-medium">
          <div className="flex size-7 items-center justify-center rounded-lg bg-white text-zinc-950">
            <Hexagon className="size-4" />
          </div>
          <span className="text-xl tracking-tight">Acme UI</span>
        </div>

        {/* Testimonial / Copy */}
        <div className="relative z-10 max-w-lg">
          <blockquote className="space-y-6">
            <p className="text-3xl font-medium leading-tight text-white/90">
              "This library has saved us countless hours of development time. 
              The attention to detail and premium feel is unmatched."
            </p>
            <footer className="flex items-center gap-3">
              <div className="size-10 rounded-full bg-zinc-800 border border-zinc-700 overflow-hidden flex items-center justify-center font-medium bg-gradient-to-tr from-accent-orange/20 to-zinc-800 text-xs">
                SD
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-white">Sofia Davis</span>
                <span className="text-sm text-zinc-400">Product Engineer</span>
              </div>
            </footer>
          </blockquote>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex flex-col justify-center px-8 py-10 sm:px-16 lg:px-24">
        <div className="mx-auto w-full max-w-[380px]">
          {/* Mobile logo */}
          <div className="mb-8 flex items-center gap-2 font-medium lg:hidden">
            <div className="flex size-8 items-center justify-center rounded-lg bg-foreground text-background">
              <Hexagon className="size-4" />
            </div>
            <span className="text-xl tracking-tight">Acme UI</span>
          </div>

          <div className="mb-8">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
              Welcome back
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Enter your email below to sign in to your account
            </p>
          </div>

          {/* Error Banner */}
          {error && (
            <div className="mb-6 flex items-center gap-2 rounded-lg border border-destructive/20 bg-destructive/5 px-3 py-2.5 text-sm text-destructive dark:border-destructive/30 dark:bg-destructive/10">
              <AlertCircle className="size-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Social Auth */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <Button variant="outline" className="h-10 hover:bg-muted font-medium bg-background" onClick={() => {}}>
              <Github className="mr-2 size-4" />
              GitHub
            </Button>
            <Button variant="outline" className="h-10 hover:bg-muted font-medium bg-background" onClick={() => {}}>
              <svg className="mr-2 size-4" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                <path d="M1 1h22v22H1z" fill="none" />
              </svg>
              Google
            </Button>
          </div>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border/60" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-background px-2 text-muted-foreground uppercase tracking-wider">
                Or continue with
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                Email
              </label>
              <Input
                id="email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-10 bg-background/50 hover:bg-background transition-colors"
                autoComplete="email"
                required
              />
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-sm font-medium leading-none">
                  Password
                </label>
                <Button type="button" variant="link" className="h-auto p-0 text-xs font-normal text-muted-foreground hover:text-accent-orange">
                  Forgot password?
                </Button>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-10 bg-background/50 hover:bg-background transition-colors"
                autoComplete="current-password"
                required
              />
            </div>

            <Button
              type="submit"
              className="mt-2 h-10 w-full font-medium transition-all hover:bg-accent-orange hover:text-accent-orange-foreground focus-visible:ring-accent-orange/50"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Please wait
                </>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Button variant="link" className="h-auto p-0 font-medium text-foreground hover:text-accent-orange">
              Sign up
            </Button>
          </p>
        </div>
      </div>
    </div>
  )
}

export { LoginScreen }
export type { LoginScreenProps }
