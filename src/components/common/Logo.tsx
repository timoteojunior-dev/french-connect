import { cn } from '@/lib/utils'
import { SITE } from '@/config/site'

export function Logo({
  showWordmark = true,
  className,
}: {
  showWordmark?: boolean
  className?: string
}) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden="true">
        <rect width="32" height="32" rx="8" className="fill-primary" />
        <circle
          cx="12.5"
          cy="16"
          r="6.5"
          fill="none"
          strokeWidth="2.4"
          className="stroke-primary-foreground"
        />
        <circle cx="19.5" cy="16" r="6.5" fill="none" strokeWidth="2.4" className="stroke-accent" />
      </svg>
      <span
        className={cn(
          'font-display text-lg font-semibold tracking-tight',
          !showWordmark && 'sr-only',
        )}
      >
        {SITE.name}
      </span>
    </span>
  )
}
