import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'

export function NotFoundPage() {
  const { t } = useTranslation()

  return (
    <main className="grid min-h-screen place-content-center justify-items-center gap-4 p-6 text-center">
      <h1 className="text-3xl font-bold">{t('notFound.title')}</h1>
      <p className="text-muted-foreground">{t('notFound.description')}</p>
      <Button asChild><Link to="/">{t('auth.login.backToHome')}</Link></Button>
    </main>
  )
}
