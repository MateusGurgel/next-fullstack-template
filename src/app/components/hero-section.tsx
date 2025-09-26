import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function HeroSection() {
  return (
    <section className="container space-y-6 pb-8 pt-6 md:pb-12 md:pt-10 lg:py-32">
      <div className="mx-auto flex max-w-[64rem] flex-col items-center gap-4 text-center">
        <Badge variant="outline" className="rounded-lg px-3 py-1">
          <span className="mr-2 text-primary">✨</span>
          New: Advanced Analytics Dashboard
        </Badge>

        <h1 className="font-bold text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-balance">
          Streamline your workflow with <span className="text-primary">intelligent automation</span>
        </h1>

        <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8 text-balance">
          Transform your business operations with our AI-powered platform. Automate tasks, gain insights, and scale
          effortlessly with tools designed for modern teams.
        </p>

        <div className="flex flex-col gap-4 sm:flex-row">
          <Button size="lg" className="h-12 px-8">
            Start Free Trial
          </Button>
          <Button variant="outline" size="lg" className="h-12 px-8 bg-transparent">
            Watch Demo
          </Button>
        </div>

        <p className="text-sm text-muted-foreground">No credit card required • 14-day free trial • Cancel anytime</p>
      </div>
    </section>
  )
}
