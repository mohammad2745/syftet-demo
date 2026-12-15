import Link from 'next/link'
import { offices } from '@/lib/site-data'
import { Container, Logo } from './primitives'

const columns = [
  {
    title: 'Services',
    links: ['Custom software', 'Web platforms', 'Mobile apps', 'Product & UX design', 'AI / ML solutions'],
  },
  { title: 'Company', links: ['About', 'Team', 'How we work', 'Life at Syftet', 'Careers'] },
  { title: 'Explore', links: ['Work', 'Industries', 'AI Lab', 'Insights', 'Contact'] },
]

const socials = ['LinkedIn', 'Facebook', 'X', 'GitHub']

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <Container className="flex flex-col gap-14 py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div className="flex max-w-sm flex-col gap-5">
            <Logo />
            <p className="leading-relaxed text-muted-foreground">
              A software engineering partner building digital products, enterprise platforms and practical AI-enabled
              solutions.
            </p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {socials.map((s) => (
                <li key={s}>
                  <Link href="#" className="text-sm font-medium text-foreground/80 hover:text-primary">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title} className="flex flex-col gap-4">
                <h2 className="text-sm font-semibold text-foreground">{col.title}</h2>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <Link href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="grid gap-8 border-t border-border pt-10 md:grid-cols-3">
          {offices.map((o) => (
            <address key={o.country} className="flex flex-col gap-2 not-italic">
              <span className="text-sm font-semibold text-foreground">Syftet {o.country}</span>
              <span className="text-sm leading-relaxed text-muted-foreground">{o.address}</span>
            </address>
          ))}
        </div>

        <div className="flex flex-col gap-4 border-t border-border pt-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{'© 2026 Syftet Ltd. All rights reserved.'}</p>
          <ul className="flex gap-6">
            <li>
              <Link href="#" className="hover:text-foreground">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-foreground">
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  )
}
