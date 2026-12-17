import type { LucideIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { PageHeader } from '@/components/layout/PageHeader'
import { EmptyState } from '@/components/feedback/EmptyState'
import { usePageTitle } from '@/hooks/usePageTitle'

interface PagePlaceholderProps {
  title: string
  description: string
  icon: LucideIcon
}

/** Temporary body for routes whose feature has not been built yet. */
export function PagePlaceholder({ title, description, icon }: PagePlaceholderProps) {
  usePageTitle(title)
  return (
    <div className="grid gap-8">
      <PageHeader
        title={title}
        description={description}
        actions={<Badge variant="neutral">Em preparação</Badge>}
      />
      <EmptyState
        icon={icon}
        title="Este módulo ainda não está disponível"
        description="A fundação técnica está pronta. As funcionalidades chegam nas próximas sprints."
        className="border border-dashed border-border"
      />
    </div>
  )
}
