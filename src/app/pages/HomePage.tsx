import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { SITE } from '@/config/site'
import { ROUTES } from '@/constants/routes'
import { usePageTitle } from '@/hooks/usePageTitle'

/** Placeholder landing — the real home page is designed in a later sprint. */
export default function HomePage() {
  usePageTitle()
  return (
    <section className="grid max-w-2xl gap-6 py-8 sm:py-16">
      <h1 className="text-h1">{SITE.tagline}</h1>
      <p className="text-body text-muted-foreground">{SITE.description}</p>
      <div className="flex flex-wrap gap-3">
        <Button asChild size="lg">
          <Link to={ROUTES.register}>Criar conta</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link to={ROUTES.login}>Entrar</Link>
        </Button>
      </div>
    </section>
  )
}
