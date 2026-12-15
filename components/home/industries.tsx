import { ArrowUpRight, Building2, GraduationCap, HeartPulse, Landmark, ShoppingBag, Truck } from 'lucide-react'
import Link from 'next/link'
import { Container, SectionHeading } from '@/components/site/primitives'

const industries = [
  { Icon: Landmark, name: 'Banking & FinTech', note: 'Secure digital banking, payments and core integrations' },
  { Icon: GraduationCap, name: 'Education', note: 'Learning platforms, portals and student services' },
  { Icon: ShoppingBag, name: 'Retail & e-commerce', note: 'Storefronts, catalogues and order operations' },
  { Icon: Truck, name: 'Logistics', note: 'Tracking, dispatch and supply-chain visibility' },
  { Icon: HeartPulse, name: 'Healthcare', note: 'Patient-facing apps and clinical workflow tools' },
  { Icon: Building2, name: 'Public sector', note: 'Citizen services and records digitisation' },
]

export function Industries() {
  return (
    <section id="industries" aria-labelledby="industries-title" className="bg-surface py-20 sm:py-28">
      <Container className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="flex flex-col gap-8 lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="industries-title"
            eyebrow="Industries"
            title="We learn your sector before we write the code."
            description="Regulation, legacy systems and customer expectations differ by industry. Our teams start with that context."
          />
          <p className="text-sm leading-relaxed text-muted-foreground">
            Sector list shown for layout; final list will include only industries backed by delivered projects.
          </p>
        </div>

        <ul className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
          {industries.map(({ Icon, name, note }) => (
            <li key={name} className="group relative flex flex-col gap-5 bg-card p-7 transition-colors hover:bg-accent/60">
              <div className="flex items-center justify-between">
                <Icon className="size-7 text-primary" aria-hidden="true" />
                <ArrowUpRight
                  className="size-5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-lg font-bold text-card-foreground">
                  <Link href="#industries" className="after:absolute after:inset-0 focus-visible:outline-none">
                    {name}
                  </Link>
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{note}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
