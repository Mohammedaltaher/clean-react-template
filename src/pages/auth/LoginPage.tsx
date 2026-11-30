import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { isDemoMode } from '@/services/api'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { LogIn, Mail, Lock, AlertCircle, LayoutDashboard } from 'lucide-react'

export const LoginPage = () => {
  const { t } = useTranslation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const [isSubmitting, setIsSubmitting] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      await login({ email, password })
      navigate('/dashboard')
    } catch {
      setError(t('auth.login.error'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#F5F5F5] via-white to-[#009688]/10 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#009688]">
            <LayoutDashboard className="h-8 w-8 text-white" />
          </div>
          <h1 className="mb-2 text-3xl font-bold text-[#1A237E] sm:text-4xl">
            {t('common.appName')}
          </h1>
          <p className="text-[#616161]">{t('auth.login.subtitle')}</p>
        </div>

        <Card className="border-2 shadow-xl">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold text-[#1A237E]">
              {t('auth.login.title')}
            </CardTitle>
            <CardDescription className="text-base">
              {t('auth.login.description')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isDemoMode && <p className="mb-4 rounded-md bg-slate-100 p-3 text-sm">{t('auth.demoCredentials')}</p>}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email Field */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-[#1A237E]">
                  {t('auth.login.email')}
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[#616161]" />
                  <Input
                    id="email"
                    type="email"
                    placeholder={t('auth.login.emailPlaceholder')}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    required
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-[#1A237E]">
                  {t('auth.login.password')}
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[#616161]" />
                  <Input
                    id="password"
                    type="password"
                    placeholder={t('auth.login.passwordPlaceholder')}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10"
                    required
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div role="alert" className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3">
                  <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-600" />
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full gap-2 bg-[#009688] py-6 text-white hover:bg-[#00796B]"
                disabled={isSubmitting}
              >
                <LogIn className="h-5 w-5" />
                {t(isSubmitting ? 'auth.login.loggingIn' : 'auth.login.loginButton')}
              </Button>
            </form>

            {/* Register Link */}
            <div className="mt-6 text-center">
              <p className="text-sm text-[#616161]">
                {t('auth.login.noAccount')}{' '}
                <Link
                  to="/register"
                  className="font-semibold text-[#009688] transition hover:text-[#00796B]"
                >
                  {t('auth.login.signUp')}
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Back to Home */}
        <div className="mt-6 text-center">
          <Link
            to="/"
            className="text-sm text-[#616161] transition hover:text-[#1A237E]"
          >
            ← {t('auth.login.backToHome')}
          </Link>
        </div>
      </div>
    </div>
  )
}
