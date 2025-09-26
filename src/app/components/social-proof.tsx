const companies = [
  { name: "Acme Corp", logo: "AC" },
  { name: "TechFlow", logo: "TF" },
  { name: "DataSync", logo: "DS" },
  { name: "CloudBase", logo: "CB" },
  { name: "InnovateLab", logo: "IL" },
  { name: "ScaleUp", logo: "SU" },
]

export function SocialProof() {
  return (
    <section className="container py-8 md:py-12">
      <div className="mx-auto max-w-[58rem] text-center">
        <p className="text-sm text-muted-foreground mb-8">Trusted by over 10,000+ companies worldwide</p>
        <div className="flex flex-wrap items-center justify-center gap-8 opacity-60">
          {companies.map((company, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded bg-muted flex items-center justify-center text-xs font-bold">
                {company.logo}
              </div>
              <span className="font-semibold text-sm">{company.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
