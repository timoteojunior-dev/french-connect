import { Link } from 'react-router-dom'
import { ShieldOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { EmptyState } from '@/components/feedback/EmptyState'
import { ROUTES } from '@/constants/routes'
import { usePageTitle } from '@/hooks/usePageTitle'

export default function ForbiddenPage() {
  usePageTitle('Acesso negado')
  return (
    <main id="main" className="grid min-h-dvh place-items-center bg-background p-6">
      <EmptyState
        icon={ShieldOff}
        title="Acesso negado"
        description="Não tem permissão para ver esta página."
        action={
          <Button asChild>
            <Link to={ROUTES.home}>Voltar ao início</Link>
          </Button>
        }
      />
    </main>
  )
}
