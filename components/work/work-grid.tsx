'use client'

import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import type { WorkCaseStudyContent, WorkCategory } from '@/lib/content/types'
import { cn } from '@/lib/utils'

const CATEGORIES: ('All' | WorkCategory)[] = ['All', 'Web', 'Apps & iOS', 'Desktop', 'Products']

export function WorkGrid({ projects }: { projects: WorkCaseStudyContent[] }) {
  const [active, setActive] = useState<'All' | WorkCategory>('All')

  const filtered = active === 'All' ? projects : projects.filter((p) => (p.category ?? 'Web') === active)

  return (
    <div className="flex flex-col gap-10">
      <div role="tablist" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {CATEGORIES.map((category) => {
          const count =
            category === 'All'
              ? projects.length
              : projects.filter((p) => (p.category ?? 'Web') === category).length
          const isSelected = active === category
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActive(category)}
              className={cn(
                'inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors',
                isSelected
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-foreground/80 hover:border-primary/40 hover:text-foreground',
              )}
            >
              <span>{category}</span>
              <span
                className={cn(
                  'rounded-full px-1.5 py-0.5 font-mono text-[11px]',
                  isSelected ? 'bg-primary-foreground/20 text-primary-foreground' : 'bg-surface text-muted-foreground',
                )}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <li key={project.slug}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-foreground/5">
              <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none"
                />
                <span className="absolute top-4 left-4 rounded-full bg-background/90 px-3 py-1 text-xs font-medium text-foreground backdrop-blur">
                  {project.badge}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-4 p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-primary">{project.sector}</span>
                  <span aria-hidden="true" className="text-muted-foreground">
                    {'·'}
                  </span>
                  <span className="text-muted-foreground">{project.client}</span>
                </div>
                <div className="flex flex-1 flex-col gap-2">
                  <h2 className="text-xl font-bold text-card-foreground">
                    <Link
                      href={`/work/${project.slug}`}
                      scroll={true}
                      className="after:absolute after:inset-0 focus-visible:outline-none"
                    >
                      {project.title}
                    </Link>
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
                </div>
                <div className="flex items-center justify-between gap-3 pt-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
                    {project.outcomeTag}
                  </span>
                  <ArrowRight
                    className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  )
}
