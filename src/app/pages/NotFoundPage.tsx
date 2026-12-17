import { Link } from 'react-router-dom'
import { SearchX } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { EmptyState } from '@/components/feedback/EmptyState'
import { ROUTES } from '@/constants/routes'
import { usePageTitle } from '@/hooks/usePageTitle'

export default function NotFoundPage() {
  usePageTitle('Página não encontrada')
  return (
    <main id="main" className="grid min-h-dvh place-items-center bg-background p-6">
      <EmptyState
        icon={SearchX}
        title="Página não encontrada"
        description="O endereço não existe ou foi movido."
        action={
          <Button asChild>
            <Link to={ROUTES.home}>Voltar ao início</Link>
          </Button>
        }
      />
    </main>
  )
}
