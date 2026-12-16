import Link from 'next/link'
import { siteContent } from '@/lib/content'
import { Container, Logo } from './primitives'

export function Footer() {
  const { brand, footer, offices } = siteContent

  return (
    <footer className="border-t border-border bg-surface">
      <Container className="flex flex-col gap-14 py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div className="flex max-w-sm flex-col gap-5">
            <Logo />
            <p className="leading-relaxed text-muted-foreground">{brand.tagline}</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {footer.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-foreground/80 hover:text-primary"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {footer.columns.map((col) => (
              <div key={col.title} className="flex flex-col gap-4">
                <h2 className="text-sm font-semibold text-foreground">{col.title}</h2>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.href.startsWith('mailto:') || link.href.startsWith('http') ? (
                        <a
                          href={link.href}
                          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="grid gap-8 border-t border-border pt-10 md:grid-cols-3">
          {offices.map((office) => (
            <address key={office.country} className="flex flex-col gap-2 not-italic">
              <span className="text-sm font-semibold text-foreground">
                {brand.name} {office.country}
              </span>
              <span className="text-sm leading-relaxed text-muted-foreground">{office.address}</span>
            </address>
          ))}
        </div>

        <div className="flex flex-col gap-4 border-t border-border pt-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{brand.copyright}</p>
          <ul className="flex gap-6">
            {footer.legal.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  )
}
