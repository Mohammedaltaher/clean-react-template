import { useTranslation } from 'react-i18next'

export const DashboardFooter = () => {
  const { t } = useTranslation()

  return (
    <footer className="mt-auto border-t bg-white px-4 py-6 sm:px-6">
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        {/* Copyright */}
        <p className="text-center text-xs text-[#616161] sm:text-sm">
          {t('dashboard.footer.copyright')}
        </p>

        {/* Footer Links */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm">
          <a
            href="/terms"
            className="text-[#616161] transition-colors hover:text-[#009688]"
          >
            {t('dashboard.footer.terms')}
          </a>
          <span className="text-[#BDBDBD]">•</span>
          <a
            href="/privacy"
            className="text-[#616161] transition-colors hover:text-[#009688]"
          >
            {t('dashboard.footer.privacy')}
          </a>
          <span className="text-[#BDBDBD]">•</span>
          <a
            href="/support"
            className="text-[#616161] transition-colors hover:text-[#009688]"
          >
            {t('dashboard.footer.support')}
          </a>
        </div>
      </div>
    </footer>
  )
}
