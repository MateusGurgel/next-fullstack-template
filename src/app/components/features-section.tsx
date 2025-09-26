import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const features = [
  {
    title: "Smart Automation",
    description: "Automate repetitive tasks with AI-powered workflows that learn and adapt to your business needs.",
    icon: "🤖",
  },
  {
    title: "Real-time Analytics",
    description: "Get instant insights with comprehensive dashboards and customizable reporting tools.",
    icon: "📊",
  },
  {
    title: "Team Collaboration",
    description: "Seamlessly collaborate with your team using integrated communication and project management tools.",
    icon: "👥",
  },
  {
    title: "Enterprise Security",
    description: "Bank-level security with end-to-end encryption, SSO, and compliance with industry standards.",
    icon: "🔒",
  },
  {
    title: "API Integration",
    description: "Connect with 500+ apps and services through our robust API and pre-built integrations.",
    icon: "🔗",
  },
  {
    title: "24/7 Support",
    description: "Get help when you need it with our dedicated support team and comprehensive documentation.",
    icon: "💬",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="container space-y-6 py-8 md:py-12 lg:py-24">
      <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
        <h2 className="font-bold text-3xl leading-[1.1] sm:text-3xl md:text-6xl text-balance">
          Everything you need to succeed
        </h2>
        <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7 text-balance">
          Powerful features designed to help you work smarter, not harder. From automation to analytics, we've got you
          covered.
        </p>
      </div>
      <div className="mx-auto grid justify-center gap-4 sm:grid-cols-2 md:max-w-[64rem] md:grid-cols-3">
        {features.map((feature, index) => (
          <Card key={index} className="relative overflow-hidden">
            <CardHeader>
              <div className="text-4xl mb-2">{feature.icon}</div>
              <CardTitle className="text-xl">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base leading-relaxed">{feature.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
