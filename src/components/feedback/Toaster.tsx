import { Toaster as Sonner, toast } from 'sonner'
import { useResolvedTheme } from '@/hooks/useResolvedTheme'

export function Toaster() {
  const theme = useResolvedTheme()
  return (
    <Sonner
      theme={theme}
      position="bottom-right"
      closeButton
      toastOptions={{
        classNames: {
          toast: '!border-border !bg-surface !text-foreground !shadow-lg',
          description: '!text-muted-foreground',
        },
      }}
    />
  )
}

export { toast }
