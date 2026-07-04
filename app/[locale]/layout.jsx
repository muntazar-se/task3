import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { ThemeProvider } from 'next-themes'
import { Toaster } from 'sonner'
import { Amiri, Cairo } from 'next/font/google'
import { rtlLocales } from '@/i18n/config'
import '../globals.css'

const amiri = Amiri({ subsets: ['arabic'], weight: ['400', '700'], variable: '--font-amiri' })
const cairo = Cairo({ subsets: ['arabic', 'latin'], weight: ['400', '500', '600', '700'], variable: '--font-cairo' })

// Dev theme defaults — backend will replace with DB values in Layer 2
const devTheme = {
  '--color-primary': '#245882',
  '--color-secondary': '#1a1a1a',
  '--color-accent': '#dfb743',
  '--color-background': '#ffffff',
  '--color-surface': '#f5f5f5',
  '--color-text': '#050505',
  '--color-muted': '#666666',
  '--font-heading': 'Amiri',
  '--font-body': 'Cairo',
  '--border-radius-card': '8px',
  '--button-style': 'outline',
  '--product-card-style': 'elegant',
}

export function generateStaticParams() {
  return [{ locale: 'ar' }, { locale: 'en' }, { locale: 'ku' }]
}

export default async function RootLayout({ children, params }) {
  const { locale } = await params
  const messages = await getMessages()
  const isRTL = rtlLocales.includes(locale)

  return (
    <html
      lang={locale}
      dir={isRTL ? 'rtl' : 'ltr'}
      style={devTheme}
      suppressHydrationWarning
    >
      <body
        className={`${amiri.variable} ${cairo.variable} bg-[var(--color-background)] text-[var(--color-text)]`}
        suppressHydrationWarning
      >
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
            {children}
            <Toaster position={isRTL ? 'bottom-left' : 'bottom-right'} richColors />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
