import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { Menu, User, LogOut } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

interface DashboardHeaderProps {
  onMenuClick: () => void
}

export const DashboardHeader = ({ onMenuClick }: DashboardHeaderProps) => {
  const { t, i18n } = useTranslation()
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const isRtl = i18n.language === 'ar'

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'ar' : 'en'
    i18n.changeLanguage(newLang)
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = newLang
  }

  const handleLogout = () => {
    logout()
    setShowProfileMenu(false)
  }

  const handleProfileClick = () => {
    navigate('/dashboard/profile')
    setShowProfileMenu(false)
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white">
      <div className="flex h-16 items-center gap-4 px-4 sm:px-6">
        {/* Mobile Menu Button */}
        <button
          onClick={onMenuClick}
          className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-[#F5F5F5] lg:hidden"
          aria-label={t('dashboard.header.menu')}
        >
          <Menu className="h-6 w-6 text-[#1A237E]" />
        </button>

        {/* Logo */}
        <div className="flex sm:hidden items-center gap-2">
          <img src="/images/onlylog.ico" alt="MyMawid Logo" className="h-8 w-8 sm:h-10 sm:w-10" />
          <h1 className="text-xl font-bold text-[#1A237E] sm:text-2xl">{t('common.myMawid')}</h1>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Right Side Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Language Toggle */}
          <button
            onClick={toggleLanguage}
            className="flex h-10 items-center justify-center rounded-lg px-3 text-sm font-medium text-[#1A237E] hover:bg-[#F5F5F5]"
          >
            {i18n.language === 'en' ? 'العربية' : 'English'}
          </button>

          {/* Profile Menu */}
          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex h-10 items-center gap-2 rounded-lg px-3 hover:bg-[#F5F5F5]"
              aria-label={t('dashboard.header.profile')}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#009688] text-white">
                <User className="h-4 w-4" />
              </div>
              <span className="hidden text-sm font-medium text-[#1A237E] sm:block">
                {user?.fullName || user?.name}
              </span>
            </button>

            {/* Profile Dropdown */}
            {showProfileMenu && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowProfileMenu(false)}
                />
                <div
                  className={`absolute ${isRtl ? 'left-0' : 'right-0'} top-12 z-50 w-48 rounded-lg border bg-white shadow-lg`}
                >
                  <div className="border-b p-4">
                    <p className="text-sm font-medium text-[#1A237E]">{user?.fullName || user?.name}</p>
                    <p className="text-xs text-[#616161]">{user?.email}</p>
                  </div>
                  <div className="p-2">
                    <button
                      onClick={handleProfileClick}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-[#212121] hover:bg-[#F5F5F5]"
                    >
                      <User className="h-4 w-4" />
                      {t('dashboard.nav.profile')}
                    </button>
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-[#212121] hover:bg-[#F5F5F5]"
                    >
                      <LogOut className="h-4 w-4" />
                      {t('dashboard.nav.logout')}
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
