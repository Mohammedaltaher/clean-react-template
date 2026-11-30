import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/Dialog'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import { Loader2 } from 'lucide-react'
import { cn } from '@/utils/cn'
import type { User, CreateUserRequest, UpdateUserRequest } from '@/services/userService'

interface UserFormModalProps {
  user: User | null
  showPlatformAdmin: boolean
  tenantId: string
  open: boolean
  onClose: () => void
  onSubmit: (data: CreateUserRequest | UpdateUserRequest) => void
  isPending: boolean
  error: Error | null
}

export const UserFormModal = ({
  user,
  showPlatformAdmin,
  tenantId,
  open,
  onClose,
  onSubmit,
  isPending,
  error,
}: UserFormModalProps) => {
  const { t, i18n } = useTranslation()
  const isArabic = i18n.language === 'ar'
  const direction = isArabic ? 'rtl' : 'ltr'

  const [formData, setFormData] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    phoneNumber: user?.phoneNumber || '',
    password: '',
    role: user?.role || 'Staff',
    isActive: user?.isActive ?? true,
  })

  const [validationErrors, setValidationErrors] = useState({
    phoneNumber: '',
    email: '',
    password: '',
  })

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

  // Validate password (only for new users)
  const validatePassword = (password: string): boolean => {
    if (user) return true // Password not required for updates
    return password.length >= 8
  }

  // Update form data when user changes
  useEffect(() => {
    if (user) {
      setFormData({
        fullName: user.fullName || '',
        email: user.email || '',
        phoneNumber: user.phoneNumber || '',
        password: '',
        role: user.role || 'Staff',
        isActive: user.isActive ?? true,
      })
    } else {
      setFormData({
        fullName: '',
        email: '',
        phoneNumber: '',
        password: '',
        role: 'Staff',
        isActive: true,
      })
    }
    // Reset validation errors
    setValidationErrors({ phoneNumber: '', email: '', password: '' })
  }, [user])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validate fields
    const phoneValid = validatePhoneNumber(formData.phoneNumber)
    const emailValid = validateEmail(formData.email)
    const passwordValid = validatePassword(formData.password)

    const errors = {
      phoneNumber: !phoneValid ? t('dashboard.users.form.invalidPhone') : '',
      email: !emailValid ? t('dashboard.users.form.invalidEmail') : '',
      password: !passwordValid ? t('dashboard.users.form.invalidPassword') : '',
    }

    setValidationErrors(errors)

    // If there are validation errors, don't submit
    if (!phoneValid || !emailValid || !passwordValid) {
      return
    }

    if (user) {
      const updateData: UpdateUserRequest = {
        id: user.id,
        fullName: formData.fullName,
        email: formData.email,
        phoneNumber: formData.phoneNumber || undefined,
        role: formData.role,
        isActive: formData.isActive,
      }
      onSubmit(updateData)
    } else {
      const createData: CreateUserRequest = {
        tenantId,
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
        phoneNumber: formData.phoneNumber || undefined,
        role: formData.role,
      }
      onSubmit(createData)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent dir={direction} className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader dir={direction}>
          <DialogTitle className="text-xl font-bold text-[#1A237E]">
            {user ? t('dashboard.users.form.editTitle') : t('dashboard.users.form.createTitle')}
          </DialogTitle>
          <DialogDescription>
            {user ? t('dashboard.users.form.editDescription') : t('dashboard.users.form.createDescription')}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fullName">{t('dashboard.users.form.fullName')} *</Label>
            <Input
              id="fullName"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">{t('dashboard.users.form.email')} *</Label>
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
              required
              placeholder="example@email.com"
              className={validationErrors.email ? 'border-red-500' : ''}
            />
            {validationErrors.email && (
              <p className="text-sm text-red-600">{validationErrors.email}</p>
            )}
          </div>

          {!user && (
            <div className="space-y-2">
              <Label htmlFor="password">{t('dashboard.users.form.password')} *</Label>
              <Input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) => {
                  setFormData({ ...formData, password: e.target.value })
                  if (validationErrors.password) {
                    setValidationErrors({ ...validationErrors, password: '' })
                  }
                }}
                required
                placeholder="••••••••"
                className={validationErrors.password ? 'border-red-500' : ''}
              />
              {validationErrors.password && (
                <p className="text-sm text-red-600">{validationErrors.password}</p>
              )}
              <p className="text-xs text-gray-500">{t('dashboard.users.form.passwordHelp')}</p>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="phoneNumber">{t('dashboard.users.form.phoneNumber')}</Label>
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
              placeholder="+971585199392"
              className={validationErrors.phoneNumber ? 'border-red-500' : ''}
            />
            {validationErrors.phoneNumber && (
              <p className="text-sm text-red-600">{validationErrors.phoneNumber}</p>
            )}
            <p className="text-xs text-gray-500">{t('dashboard.users.form.phoneHelp')}</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="role">{t('dashboard.users.form.role')} *</Label>
            <select
              id="role"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              required
            >
              <option value="Staff">{t('dashboard.users.roles.Staff')}</option>
              <option value="BusinessOwner">{t('dashboard.users.roles.BusinessOwner')}</option>
              {(showPlatformAdmin || user?.role === 'PlatformAdmin') && (
                <option value="PlatformAdmin">{t('dashboard.users.roles.PlatformAdmin')}</option>
              )}
            </select>
          </div>

          {user && (
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="isActive"
                checked={formData.isActive}
                onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                className="h-4 w-4 rounded border-gray-300 text-[#009688] focus:ring-[#009688]"
              />
              <Label htmlFor="isActive" className="cursor-pointer">
                {t('dashboard.users.form.activeUser')}
              </Label>
            </div>
          )}

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded text-sm text-red-700">
              {user ? t('dashboard.users.form.updateError') : t('dashboard.users.form.createError')}
            </div>
          )}

          <DialogFooter dir={direction} className="gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose} disabled={isPending} className="flex-1">
              {t('dashboard.users.form.cancel')}
            </Button>
            <Button type="submit" disabled={isPending} className="flex-1 bg-[#009688] hover:bg-[#00796B]">
              {isPending ? (
                <>
                  <Loader2 className={cn('h-4 w-4 animate-spin', isArabic ? 'ml-2' : 'mr-2')} />
                  {user ? t('dashboard.users.form.updating') : t('dashboard.users.form.creating')}
                </>
              ) : (
                <>{user ? t('dashboard.users.form.update') : t('dashboard.users.form.create')}</>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
