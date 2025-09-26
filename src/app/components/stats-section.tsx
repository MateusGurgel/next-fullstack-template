const stats = [
  { value: "99.9%", label: "Uptime guarantee" },
  { value: "10k+", label: "Happy customers" },
  { value: "500+", label: "Integrations" },
  { value: "24/7", label: "Expert support" },
]

export function StatsSection() {
  return (
    <section className="border-t bg-muted/50">
      <div className="container py-8 md:py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl font-bold text-primary md:text-4xl">{stat.value}</div>
              <div className="text-sm text-muted-foreground md:text-base">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
