import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="container py-8 md:py-12 lg:py-24">
      <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center gap-4 text-center">
        <h2 className="font-bold text-3xl leading-[1.1] sm:text-3xl md:text-6xl text-balance">
          Ready to transform your workflow?
        </h2>
        <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7 text-balance">
          Join thousands of teams already using NextJs Template to automate their processes and boost productivity. Start your
          free trial today.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button size="lg" className="h-12 px-8">
            Start Free Trial
          </Button>
          <Button variant="outline" size="lg" className="h-12 px-8 bg-transparent">
            Contact Sales
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">14-day free trial • No setup fees • Cancel anytime</p>
      </div>
    </section>
  )
}
