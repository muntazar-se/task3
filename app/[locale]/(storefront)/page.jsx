'use client'
import { useTranslations } from 'next-intl'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { ShoppingBag, ArrowLeft, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const mockProducts = [
  { id: '1', name: 'عطر الورد', slug: 'attar-ward', price: 25000, image_urls: ['/placeholder.jpg'], featured: true, in_stock: true },
  { id: '2', name: 'عطر العود', slug: 'attar-oud', price: 45000, image_urls: ['/placeholder.jpg'], featured: true, in_stock: true },
  { id: '3', name: 'عطر المسك', slug: 'attar-musk', price: 35000, image_urls: ['/placeholder.jpg'], featured: true, in_stock: false },
]
const mockCategories = [
  { id: '1', name: 'عطور نسائية', slug: 'womens', image_url: '/placeholder.jpg' },
  { id: '2', name: 'عطور رجالية', slug: 'mens', image_url: '/placeholder.jpg' },
]
const mockSettings = {
  store_name: 'المتجر',
  currency_symbol: 'د.ع',
  homepage_sections: { heroEnabled: true, featuredEnabled: true, categoriesEnabled: true },
  hero_banners: [
    { title: 'مرحباً بكم', subtitle: 'أفضل العطور', cta_label: 'تسوق الآن', cta_link: '/ar/products' },
    { title: 'مجموعة فاخرة', subtitle: 'عطور شرقية أصيلة', cta_label: 'اكتشف', cta_link: '/ar/products' },
  ],
  tier_features: { multi_lang_unlocked: false },
}

function Hero({ banners }) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % banners.length), 5000)
    return () => clearInterval(t)
  }, [banners.length])

  const banner = banners[index]

  return (
    <section
      className="relative min-h-[70vh] md:min-h-[85vh] w-full flex items-center justify-center overflow-hidden"
      style={{ background: 'var(--color-secondary)' }}
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            'radial-gradient(circle at 30% 20%, var(--color-accent) 0%, transparent 45%), radial-gradient(circle at 70% 80%, var(--color-primary) 0%, transparent 50%)',
        }}
      />
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative z-10 text-center max-w-3xl px-6"
        >
          <p
            className="text-sm md:text-base tracking-[0.3em] uppercase mb-4"
            style={{ color: 'var(--color-accent)' }}
          >
            {banner.subtitle}
          </p>
          <h1
            className="text-4xl md:text-7xl font-bold mb-8 leading-tight"
            style={{ fontFamily: 'var(--font-amiri)', color: '#fff' }}
          >
            {banner.title}
          </h1>
          <Link
            href={banner.cta_link}
            className="inline-flex items-center gap-2 px-8 py-4 min-h-[44px] rounded-full font-semibold transition-transform hover:scale-105"
            style={{
              background: 'var(--color-accent)',
              color: 'var(--color-secondary)',
              borderRadius: 'var(--border-radius-card)',
            }}
          >
            {banner.cta_label}
          </Link>
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {banners.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`slide ${i + 1}`}
            className="min-h-[12px] min-w-[12px] rounded-full transition-all"
            style={{
              width: i === index ? 32 : 12,
              height: 4,
              background: i === index ? 'var(--color-accent)' : 'rgba(255,255,255,0.4)',
            }}
          />
        ))}
      </div>
    </section>
  )
}

function ProductCard({ product, currencySymbol }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden border"
      style={{
        background: 'var(--color-surface)',
        borderColor: 'color-mix(in oklab, var(--color-accent) 15%, transparent)',
        borderRadius: 'var(--border-radius-card)',
      }}
    >
      <div
        className="aspect-square w-full"
        style={{ background: 'color-mix(in oklab, var(--color-primary) 10%, var(--color-surface))' }}
      />
      {!product.in_stock && (
        <div
          className="absolute top-3 end-3 px-3 py-1 text-xs rounded-full"
          style={{ background: 'var(--color-secondary)', color: '#fff' }}
        >
          نفدت
        </div>
      )}
      <div className="p-4">
        <h3
          className="text-lg font-semibold mb-2"
          style={{ fontFamily: 'var(--font-amiri)', color: 'var(--color-text)' }}
        >
          {product.name}
        </h3>
        <p style={{ color: 'var(--color-accent)' }} className="font-semibold">
          {product.price.toLocaleString()} {currencySymbol}
        </p>
      </div>
    </motion.div>
  )
}

function Featured({ products, currencySymbol }) {
  const t = useTranslations('featured')
  return (
    <section className="py-16 md:py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p
            className="text-sm tracking-[0.3em] uppercase mb-2"
            style={{ color: 'var(--color-accent)' }}
          >
            {t('subtitle')}
          </p>
          <h2
            className="text-3xl md:text-5xl font-bold"
            style={{ fontFamily: 'var(--font-amiri)', color: 'var(--color-text)' }}
          >
            {t('title')}
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} currencySymbol={currencySymbol} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Categories({ categories }) {
  const t = useTranslations('categories')
  return (
    <section
      className="py-16 md:py-24 px-4"
      style={{ background: 'var(--color-surface)' }}
    >
      <div className="max-w-7xl mx-auto">
        <h2
          className="text-3xl md:text-5xl font-bold text-center mb-12"
          style={{ fontFamily: 'var(--font-amiri)', color: 'var(--color-text)' }}
        >
          {t('title')}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {categories.map((c) => (
            <motion.div
              key={c.id}
              whileHover={{ scale: 1.02 }}
              className="relative aspect-[16/10] overflow-hidden flex items-end p-8"
              style={{
                background:
                  'linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)',
                borderRadius: 'var(--border-radius-card)',
              }}
            >
              <div>
                <h3
                  className="text-2xl md:text-3xl font-bold mb-2"
                  style={{ fontFamily: 'var(--font-amiri)', color: '#fff' }}
                >
                  {c.name}
                </h3>
                <span
                  className="inline-flex items-center gap-2 text-sm"
                  style={{ color: 'var(--color-accent)' }}
                >
                  {t('browse')}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const { hero_banners, homepage_sections, currency_symbol } = mockSettings
  return (
    <main>
      {homepage_sections.heroEnabled && <Hero banners={hero_banners} />}
      {homepage_sections.featuredEnabled && (
        <Featured products={mockProducts} currencySymbol={currency_symbol} />
      )}
      {homepage_sections.categoriesEnabled && <Categories categories={mockCategories} />}
    </main>
  )
}
