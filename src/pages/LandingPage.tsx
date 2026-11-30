import { Button } from '@/components/ui/Button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { LayoutDashboard, Users, Settings, ArrowRight } from 'lucide-react';

export default function LandingPage() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gradient-to-b from-soft-grey to-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-teal-blue">
                <LayoutDashboard className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-teal-blue">{t('common.appName')}</h1>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 md:gap-4 lg:gap-6">
              <LanguageSwitcher />
              <Link to="/login">
                <Button variant="ghost" className="text-deep-navy text-sm px-2 sm:px-4">{t('landingPage.nav.login')}</Button>
              </Link>
              <Link to="/register">
                <Button className="bg-teal-blue hover:bg-teal-blue/90 text-white text-sm px-3 sm:px-4">{t('landingPage.nav.getStarted')}</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 sm:pt-24 md:pt-32 pb-12 sm:pb-16 md:pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-deep-navy mb-4 sm:mb-6 leading-tight">
              {t('landingPage.hero.title')}
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-secondary-text mb-6 sm:mb-8 max-w-3xl mx-auto">
              {t('landingPage.hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Link to="/register" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto bg-teal-blue hover:bg-teal-blue/90 text-white text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6">
                  {t('landingPage.hero.getStarted')}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/login" className="w-full sm:w-auto">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-teal-blue text-teal-blue hover:bg-teal-blue/10 text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6">
                  {t('landingPage.hero.login')}
                </Button>
              </Link>
            </div>
            <Button asChild variant="link" className="mt-4 text-teal-blue">
              <Link to="/sample">
                {t('landingPage.hero.sampleDashboard')}
                <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-deep-navy mb-3 sm:mb-4">
              {t('landingPage.features.title')}
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-secondary-text max-w-2xl mx-auto">
              {t('landingPage.features.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            <Card className="border-2 hover:border-teal-blue transition-all hover:shadow-lg">
              <CardHeader>
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-teal-blue/10 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                  <LayoutDashboard className="w-5 h-5 sm:w-6 sm:h-6 text-teal-blue" />
                </div>
                <CardTitle className="text-base sm:text-lg text-deep-navy">{t('landingPage.features.dashboard.title')}</CardTitle>
                <CardDescription className="text-sm sm:text-base">
                  {t('landingPage.features.dashboard.description')}
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-bright-cyan transition-all hover:shadow-lg">
              <CardHeader>
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-bright-cyan/10 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                  <Users className="w-5 h-5 sm:w-6 sm:h-6 text-bright-cyan" />
                </div>
                <CardTitle className="text-base sm:text-lg text-deep-navy">{t('landingPage.features.users.title')}</CardTitle>
                <CardDescription className="text-sm sm:text-base">
                  {t('landingPage.features.users.description')}
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-lime-green transition-all hover:shadow-lg">
              <CardHeader>
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-lime-green/10 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                  <Settings className="w-5 h-5 sm:w-6 sm:h-6 text-lime-green" />
                </div>
                <CardTitle className="text-base sm:text-lg text-deep-navy">{t('landingPage.features.settings.title')}</CardTitle>
                <CardDescription className="text-sm sm:text-base">
                  {t('landingPage.features.settings.description')}
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-r from-teal-blue to-bright-cyan text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
            {t('landingPage.cta.title')}
          </h2>
          <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 opacity-90">
            {t('landingPage.cta.subtitle')}
          </p>
          <Link to="/register" className="w-full sm:w-auto inline-block">
            <Button size="lg" className="w-full sm:w-auto bg-white text-teal-blue hover:bg-gray-100 text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6">
              {t('landingPage.cta.getStarted')}
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-deep-navy text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-10 sm:mb-12">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-teal-blue">
                  <LayoutDashboard className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold">{t('common.appName')}</h3>
              </div>
              <p className="text-sm sm:text-base text-gray-400">
                {t('landingPage.footer.tagline')}
              </p>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-xs sm:text-sm">{t('landingPage.footer.copyright')}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
