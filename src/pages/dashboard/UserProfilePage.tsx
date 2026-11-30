import { useState, useEffect } from 'react'
import { useAuth } from '@/context/AuthContext'
import { useTranslation } from 'react-i18next'
import { useCurrentUser, useUpdateUserProfile } from '@/hooks/useUsers'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import { Loader2, User as UserIcon, Mail, Phone, Shield, Calendar, Save } from 'lucide-react'
import type { UpdateUserProfileRequest } from '@/services/userService'

export const UserProfilePage = () => {
  const { t, i18n } = useTranslation()
  const { user: authUser, syncProfile } = useAuth()
  const isArabic = i18n.language === 'ar'

  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
  })

  const [validationErrors, setValidationErrors] = useState({
    phoneNumber: '',
    email: '',
  })

  // Fetch current user data
  const { data: userData, isLoading } = useCurrentUser(authUser?.id)
  const updateMutation = useUpdateUserProfile(authUser?.id)

  // Populate form when user data loads
  useEffect(() => {
    if (userData) {
      setFormData({
        fullName: userData.fullName || '',
        email: userData.email || '',
        phoneNumber: userData.phoneNumber || '',
      })
    }
  }, [userData])

  // Validate phone number (E.164 format)
  const validatePhoneNumber = (phone: string): boolean => {
    if (!phone) return true // Phone is optional
    const phoneRegex = /^\+[1-9]\d{1,14}$/
    return phoneRegex.test(phone)
  }

  // Validate email
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validate fields
    const phoneValid = validatePhoneNumber(formData.phoneNumber)
    const emailValid = validateEmail(formData.email)

    const errors = {
      phoneNumber: !phoneValid ? t('dashboard.userProfile.form.invalidPhone') : '',
      email: !emailValid ? t('dashboard.userProfile.form.invalidEmail') : '',
    }

    setValidationErrors(errors)

    // If there are validation errors, don't submit
    if (!phoneValid || !emailValid) {
      return
    }

    if (!userData) return

    const updateData: UpdateUserProfileRequest = {
      id: userData.id,
      fullName: formData.fullName,
      email: formData.email,
      phoneNumber: formData.phoneNumber || undefined,
    }

    updateMutation.mutate(updateData, {
      onSuccess: profile => {
        syncProfile(profile)
        setIsEditing(false)
      },
    })
  }

  const handleCancel = () => {
    if (userData) {
      setFormData({
        fullName: userData.fullName || '',
        email: userData.email || '',
        phoneNumber: userData.phoneNumber || '',
      })
    }
    setValidationErrors({ phoneNumber: '', email: '' })
    setIsEditing(false)
  }

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'PlatformAdmin':
        return 'bg-purple-100 text-purple-800 border-purple-200'
      case 'BusinessOwner':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'Staff':
        return 'bg-green-100 text-green-800 border-green-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  if (isLoading || !userData) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-[#009688]" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#1A237E] sm:text-3xl">{t('dashboard.userProfile.title')}</h1>
        <p className="text-sm text-[#616161] sm:text-base">
          {t('dashboard.userProfile.subtitle')}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile Overview Card */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>{t('dashboard.userProfile.overview.title')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-[#009688] text-white">
                <UserIcon className="h-12 w-12" />
              </div>
              <h2 className="text-xl font-bold text-[#1A237E]">{userData.fullName}</h2>
              <p className="text-sm text-gray-600">{userData.email}</p>
              <div className="mt-2">
                <span className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium ${getRoleBadgeColor(userData.role)}`}>
                  <Shield className="h-3 w-3" />
                  {t(`dashboard.users.roles.${userData.role}`)}
                </span>
              </div>
            </div>

            <div className="border-t pt-4 space-y-3">
              {userData.phoneNumber && (
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-[#009688]" />
                  <span dir="ltr">{userData.phoneNumber}</span>
                </div>
              )}
              {userData.lastLoginAt && (
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-[#009688]" />
                  <span>{t('dashboard.userProfile.overview.lastLogin')}: {new Date(userData.lastLoginAt).toLocaleDateString()}</span>
                </div>
              )}
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-[#009688]" />
                <span>{t('dashboard.userProfile.overview.memberSince')}: {new Date(userData.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Edit Profile Form */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>{t('dashboard.userProfile.form.title')}</CardTitle>
            <CardDescription>
              {t('dashboard.userProfile.form.description')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">{t('dashboard.userProfile.form.fullName')} *</Label>
                <Input
                  id="fullName"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  disabled={!isEditing}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">{t('dashboard.userProfile.form.email')} *</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value })
                      if (validationErrors.email) {
                        setValidationErrors({ ...validationErrors, email: '' })
                      }
                    }}
                    disabled={!isEditing}
                    required
                    className={`pl-10 ${validationErrors.email ? 'border-red-500' : ''}`}
                  />
                </div>
                {validationErrors.email && (
                  <p className="text-sm text-red-600">{validationErrors.email}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phoneNumber">{t('dashboard.userProfile.form.phoneNumber')}</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="phoneNumber"
                    type="tel"
                    value={formData.phoneNumber}
                    onChange={(e) => {
                      setFormData({ ...formData, phoneNumber: e.target.value })
                      if (validationErrors.phoneNumber) {
                        setValidationErrors({ ...validationErrors, phoneNumber: '' })
                      }
                    }}
                    disabled={!isEditing}
                    placeholder="+971585199392"
                    className={`pl-10 ${validationErrors.phoneNumber ? 'border-red-500' : ''}`}
                  />
                </div>
                {validationErrors.phoneNumber && (
                  <p className="text-sm text-red-600">{validationErrors.phoneNumber}</p>
                )}
                <p className="text-xs text-gray-500">{t('dashboard.userProfile.form.phoneHelp')}</p>
              </div>

              <div className="space-y-2">
                <Label>{t('dashboard.userProfile.form.role')}</Label>
                <Input
                  value={t(`dashboard.users.roles.${userData.role}`)}
                  disabled
                  className="bg-gray-50"
                />
                <p className="text-xs text-gray-500">{t('dashboard.userProfile.form.roleHelp')}</p>
              </div>

              {updateMutation.error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded text-sm text-red-700">
                  {t('dashboard.userProfile.form.updateError')}
                </div>
              )}

              {updateMutation.isSuccess && !isEditing && (
                <div className="p-3 bg-green-50 border border-green-200 rounded text-sm text-green-700">
                  {t('dashboard.userProfile.form.updateSuccess')}
                </div>
              )}

              <div className="flex gap-3 pt-4">
                {isEditing ? (
                  <>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleCancel}
                      disabled={updateMutation.isPending}
                      className="flex-1"
                    >
                      {t('dashboard.userProfile.form.cancel')}
                    </Button>
                    <Button
                      type="submit"
                      disabled={updateMutation.isPending}
                      className="flex-1 bg-[#009688] hover:bg-[#00796B]"
                    >
                      {updateMutation.isPending ? (
                        <>
                          <Loader2 className={`h-4 w-4 animate-spin ${isArabic ? 'ml-2' : 'mr-2'}`} />
                          {t('dashboard.userProfile.form.saving')}
                        </>
                      ) : (
                        <>
                          <Save className={`h-4 w-4 ${isArabic ? 'ml-2' : 'mr-2'}`} />
                          {t('dashboard.userProfile.form.save')}
                        </>
                      )}
                    </Button>
                  </>
                ) : (
                  <Button
                    type="button"
                    onClick={() => setIsEditing(true)}
                    className="w-full bg-[#009688] hover:bg-[#00796B]"
                  >
                    {t('dashboard.userProfile.form.edit')}
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
