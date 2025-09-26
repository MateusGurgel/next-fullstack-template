import { Button } from "@/components/ui/button"
import Link from 'next/link'

export function Header() {



  return (
    <header className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 hidden md:flex">
          <a className="mr-6 flex items-center space-x-2" href="/">
            <div className="h-6 w-6 rounded bg-primary"></div>
            <span className="hidden font-bold sm:inline-block">NextJs Template</span>
          </a>
          <nav className="flex items-center gap-6 text-sm">
            <a className="transition-colors hover:text-foreground/80 text-foreground/60" href="#features">
              Features
            </a>
            <a className="transition-colors hover:text-foreground/80 text-foreground/60" href="#pricing">
              Pricing
            </a>
            <a className="transition-colors hover:text-foreground/80 text-foreground/60" href="#about">
              About
            </a>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
              <Link href={"/login"}>
                <Button variant="ghost" className="mr-2">
                  Login
                </Button>
              </Link>
              <Link href="/sign-up">
                <Button>Get Started</Button>
              </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
