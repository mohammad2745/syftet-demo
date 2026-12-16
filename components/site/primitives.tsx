import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-7xl px-5 sm:px-8', className)}>{children}</div>
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label="Syftet home" className={cn('inline-flex shrink-0 items-center', className)}>
      <Image
        src="/brand/logo-light.png"
        alt="Syftet"
        width={182}
        height={78}
        priority
        className="h-9 w-auto dark:hidden"
      />
      <Image
        src="/brand/logo-dark.webp"
        alt="Syftet"
        width={731}
        height={322}
        priority
        className="hidden h-9 w-auto dark:block"
      />
    </Link>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  id,
}: {
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
  id?: string
}) {
  return (
    <div className={cn('flex max-w-2xl flex-col gap-4', align === 'center' && 'mx-auto items-center text-center')}>
      <p className="text-sm font-semibold uppercase tracking-widest text-primary">{eyebrow}</p>
      <h2 id={id} className="text-3xl font-bold tracking-tight text-balance text-foreground sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && <p className="text-lg leading-relaxed text-pretty text-muted-foreground">{description}</p>}
    </div>
  )
}

/** Visible marker for content that still needs verified company data (brief: no invented proof). */
export function PendingBadge({ children = 'Pending verification' }: { children?: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-border bg-surface px-2.5 py-1 text-xs font-medium text-muted-foreground">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-primary/60" />
      {children}
    </span>
  )
}
