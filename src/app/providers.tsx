import { useEffect, type ReactNode } from 'react'
import { MotionConfig } from 'framer-motion'
import { Toaster } from '@/components/feedback/Toaster'
import { useAuthStore } from '@/features/auth'
import { applyTheme, useThemeStore } from '@/stores/theme.store'

/** Keeps <html> in sync when the OS theme changes while "system" is selected. */
function useThemeSync() {
  const theme = useThemeStore((s) => s.theme)
  useEffect(() => {
    applyTheme(theme)
    if (theme !== 'system') return
    const mql = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => applyTheme('system')
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [theme])
}

export function AppProviders({ children }: { children: ReactNode }) {
  useThemeSync()
  useEffect(() => useAuthStore.getState().initialize(), [])

  return (
    // reducedMotion="user": every Framer Motion animation honours the OS setting.
    <MotionConfig reducedMotion="user">
      {children}
      <Toaster />
    </MotionConfig>
  )
}
