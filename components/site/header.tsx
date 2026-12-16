'use client'

import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { siteContent } from '@/lib/content'
import { cn } from '@/lib/utils'
import { Container, Logo } from './primitives'
import { ThemeSwitch } from './theme-switch'

const { navItems, serviceGroups, cta } = siteContent.navigation

export function Header() {
  const pathname = usePathname()
  const [megaOpen, setMegaOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const megaRef = useRef<HTMLLIElement>(null)
  const isServicesActive = pathname.startsWith('/services')

  useEffect(() => {
    setMegaOpen(false)
    setDrawerOpen(false)
    setMobileServicesOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!megaOpen && !drawerOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false)
        setDrawerOpen(false)
      }
    }
    const onClick = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) setMegaOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [megaOpen, drawerOpen])

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : ''
  }, [drawerOpen])

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <Container className="flex h-18 items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) =>
              item.label === 'Services' ? (
                <li
                  key={item.label}
                  ref={megaRef}
                  className="relative"
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={megaOpen}
                    aria-controls="services-menu"
                    onClick={() => setMegaOpen((v) => !v)}
                    className={cn(
                      'inline-flex h-10 items-center gap-1 rounded-full px-3.5 text-sm font-medium transition-colors hover:bg-surface hover:text-foreground',
                      isServicesActive ? 'bg-accent text-accent-foreground' : 'text-foreground/80',
                    )}
                  >
                    Services
                    <ChevronDown
                      className={cn('size-4 transition-transform', megaOpen && 'rotate-180')}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    id="services-menu"
                    hidden={!megaOpen}
                    className="absolute top-full left-1/2 w-[640px] -translate-x-1/2 pt-3"
                  >
                    <div className="rounded-2xl border border-border bg-popover p-6 shadow-xl shadow-foreground/5">
                      <div className="grid grid-cols-3 gap-6">
                        {serviceGroups.map((group) => (
                          <div key={group.title} className="flex flex-col gap-3">
                            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                              {group.title}
                            </p>
                            <ul className="flex flex-col gap-1">
                              {group.links.map((link) => (
                                <li key={link.label}>
                                  <Link
                                    href={link.href}
                                    scroll={true}
                                    aria-current={pathname === link.href ? 'page' : undefined}
                                    className={cn(
                                      'block rounded-lg px-2 py-1.5 -mx-2 text-sm transition-colors hover:bg-surface hover:text-primary',
                                      pathname === link.href
                                        ? 'bg-accent font-medium text-accent-foreground'
                                        : 'text-foreground/90',
                                    )}
                                  >
                                    {link.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                        <span className="text-xs text-muted-foreground">
                          Explore all 12 full-cycle engineering services
                        </span>
                        <Link
                          href="/services"
                          scroll={true}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4"
                        >
                          View all services
                          <ArrowRight className="size-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex h-10 items-center rounded-full px-3.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-surface hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={cta.href}
            className="hidden h-11 items-center gap-2 rounded-full border border-primary px-5 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground sm:inline-flex"
          >
            {cta.label}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <span aria-hidden="true" className="hidden h-8 w-px bg-border sm:block" />
          <ThemeSwitch className="hidden sm:inline-flex" />
          <button
            type="button"
            aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={drawerOpen}
            aria-controls="mobile-drawer"
            onClick={() => setDrawerOpen((v) => !v)}
            className="inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground lg:hidden"
          >
            {drawerOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </Container>

      <div
        id="mobile-drawer"
        hidden={!drawerOpen}
        className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-border bg-background lg:hidden"
      >
        <Container className="flex flex-col gap-8 py-8">
          <nav aria-label="Mobile">
            <ul className="flex flex-col">
              {navItems.map((item) =>
                item.label === 'Services' ? (
                  <li key={item.label} className="border-b border-border">
                    <button
                      type="button"
                      aria-expanded={mobileServicesOpen}
                      onClick={() => setMobileServicesOpen((v) => !v)}
                      className="flex w-full items-center justify-between py-4 font-heading text-xl font-semibold text-foreground"
                    >
                      {item.label}
                      <ChevronDown
                        className={cn(
                          'size-5 text-muted-foreground transition-transform',
                          mobileServicesOpen && 'rotate-180',
                        )}
                        aria-hidden="true"
                      />
                    </button>
                    {mobileServicesOpen && (
                      <div className="flex flex-col gap-5 pb-5 pl-2">
                        {serviceGroups.map((group) => (
                          <div key={group.title} className="flex flex-col gap-2">
                            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                              {group.title}
                            </p>
                            <ul className="flex flex-col gap-1">
                              {group.links.map((link) => (
                                <li key={link.label}>
                                  <Link
                                    href={link.href}
                                    scroll={true}
                                    onClick={() => setDrawerOpen(false)}
                                    className={cn(
                                      'block py-1.5 text-base transition-colors hover:text-primary',
                                      pathname === link.href ? 'font-semibold text-primary' : 'text-foreground/85',
                                    )}
                                  >
                                    {link.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                        <Link
                          href="/services"
                          scroll={true}
                          onClick={() => setDrawerOpen(false)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                        >
                          View all services
                          <ArrowRight className="size-4" aria-hidden="true" />
                        </Link>
                      </div>
                    )}
                  </li>
                ) : (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className="flex items-center justify-between border-b border-border py-4 font-heading text-xl font-semibold text-foreground"
                    >
                      {item.label}
                      <ArrowRight className="size-5 text-muted-foreground" aria-hidden="true" />
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Theme</span>
            <ThemeSwitch />
          </div>
          <Link
            href={cta.href}
            onClick={() => setDrawerOpen(false)}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-foreground text-base font-semibold text-background"
          >
            {cta.label}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Container>
      </div>
    </header>
  )
}
