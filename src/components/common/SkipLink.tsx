import { cn } from '@/lib/utils'

/** Visually hidden until focused — first focusable element for keyboard users. */
export function SkipLink({ className }: { className?: string }) {
  return (
    <a
      href="#main"
      className={cn(
        'sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50',
        'rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground',
        className,
      )}
    >
      Saltar para o conteúdo
    </a>
  )
}
