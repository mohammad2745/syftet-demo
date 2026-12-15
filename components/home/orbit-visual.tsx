import { BarChart3, Cloud, Code2, type LucideIcon } from 'lucide-react'
import { LogoMark } from '@/components/site/primitives'
import { cn } from '@/lib/utils'

type Chip = { label: [string, string]; icon: LucideIcon; position: string; delay: string }

const chips: Chip[] = [
  { label: ['Scalable', 'Solutions'], icon: Code2, position: 'left-[6%] top-[11%]', delay: '[animation-delay:0s]' },
  { label: ['AI-Powered', 'Innovation'], icon: BarChart3, position: 'right-[4%] top-[29%]', delay: '[animation-delay:-2s]' },
  { label: ['Cloud-Native', 'Architecture'], icon: Cloud, position: 'left-[14%] bottom-[14%]', delay: '[animation-delay:-4s]' },
]

const rings = [
  { size: 'size-full', dot: 'size-2.5 bg-primary', speed: 'animate-orbit-slow', start: 'rotate-[200deg]' },
  { size: 'size-[73%]', dot: 'size-2.5 bg-primary', speed: 'animate-orbit', start: 'rotate-0' },
  { size: 'size-[47%]', dot: 'size-2 bg-primary/50', speed: 'animate-orbit-fast', start: 'rotate-[220deg]' },
]

export function OrbitVisual() {
  return (
    <div
      role="img"
      aria-label="Syftet at the centre of scalable solutions, AI-powered innovation and cloud-native architecture"
      className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-primary/15 bg-accent"
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative flex aspect-square h-[91%] items-center justify-center">
          {rings.map((ring) => (
            <div
              key={ring.size}
              className={cn('absolute rounded-full border border-primary/20', ring.size, ring.start)}
            >
              <div className={cn('size-full', ring.speed)}>
                <span
                  className={cn('absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full', ring.dot)}
                />
              </div>
            </div>
          ))}
          <div className="relative flex size-[23%] items-center justify-center rounded-full bg-card shadow-[0_8px_30px_-12px] shadow-primary/30">
            <LogoMark className="h-[34%]" />
          </div>
        </div>
      </div>

      {chips.map(({ label, icon: Icon, position, delay }) => (
        <div
          key={label[0]}
          aria-hidden="true"
          className={cn(
            'absolute flex animate-float items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-xs text-card-foreground shadow-sm sm:text-sm',
            position,
            delay,
          )}
        >
          <Icon className="size-5 shrink-0 text-primary" strokeWidth={1.75} />
          <span className="flex flex-col leading-snug">
            <span>{label[0]}</span>
            <span>{label[1]}</span>
          </span>
        </div>
      ))}
    </div>
  )
}
