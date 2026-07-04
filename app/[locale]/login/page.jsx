'use client'
import { useTranslations } from 'next-intl'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import { useState } from 'react'
import { Lock, Mail, Loader2 } from 'lucide-react'

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
})

export default function LoginPage() {
  const t = useTranslations('login')
  const [loading, setLoading] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) })

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      // TODO: Backend — wire this
      // const result = await handleLogin(data.email, data.password)
      // if (result.error) toast.error(t('invalidCredentials'))
      await new Promise((r) => setTimeout(r, 600))
      toast.success(t('adminOnly'))
    } catch {
      toast.error(t('genericError'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-12"
      style={{ background: 'var(--color-secondary)' }}
    >
      <div
        className="w-full max-w-md rounded-2xl border p-8 shadow-2xl"
        style={{
          background: 'var(--color-surface)',
          borderColor: 'color-mix(in oklab, var(--color-accent) 25%, transparent)',
          borderRadius: 'var(--border-radius-card)',
        }}
      >
        <div className="flex flex-col items-center mb-8">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center mb-4"
            style={{ background: 'color-mix(in oklab, var(--color-accent) 20%, transparent)' }}
          >
            <Lock className="w-6 h-6" style={{ color: 'var(--color-accent)' }} />
          </div>
          <h1
            className="text-2xl font-bold"
            style={{ fontFamily: 'var(--font-amiri)', color: 'var(--color-text)' }}
          >
            {t('title')}
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--color-muted)' }}>
            {t('subtitle')}
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label
              className="block text-sm font-medium mb-2"
              style={{ color: 'var(--color-text)' }}
            >
              {t('email')}
            </label>
            <div className="relative">
              <Mail
                className="absolute top-1/2 -translate-y-1/2 start-3 w-4 h-4"
                style={{ color: 'var(--color-muted)' }}
              />
              <input
                type="email"
                autoComplete="email"
                placeholder={t('emailPlaceholder')}
                className="w-full ps-10 pe-4 py-3 min-h-[44px] rounded-lg border outline-none transition-colors"
                style={{
                  background: 'var(--color-background)',
                  borderColor: 'color-mix(in oklab, var(--color-muted) 30%, transparent)',
                  color: 'var(--color-text)',
                }}
                {...register('email')}
              />
            </div>
            {errors.email && (
              <p className="text-xs mt-1" style={{ color: '#e57373' }}>
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label
              className="block text-sm font-medium mb-2"
              style={{ color: 'var(--color-text)' }}
            >
              {t('password')}
            </label>
            <div className="relative">
              <Lock
                className="absolute top-1/2 -translate-y-1/2 start-3 w-4 h-4"
                style={{ color: 'var(--color-muted)' }}
              />
              <input
                type="password"
                autoComplete="current-password"
                placeholder={t('passwordPlaceholder')}
                className="w-full ps-10 pe-4 py-3 min-h-[44px] rounded-lg border outline-none transition-colors"
                style={{
                  background: 'var(--color-background)',
                  borderColor: 'color-mix(in oklab, var(--color-muted) 30%, transparent)',
                  color: 'var(--color-text)',
                }}
                {...register('password')}
              />
            </div>
            {errors.password && (
              <p className="text-xs mt-1" style={{ color: '#e57373' }}>
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full min-h-[44px] rounded-lg font-semibold flex items-center justify-center gap-2 transition-opacity disabled:opacity-60"
            style={{
              background: 'var(--color-accent)',
              color: 'var(--color-secondary)',
            }}
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {loading ? t('submitting') : t('submit')}
          </button>

          <p className="text-center text-xs" style={{ color: 'var(--color-muted)' }}>
            {t('adminOnly')}
          </p>
        </form>
      </div>
    </div>
  )
}
