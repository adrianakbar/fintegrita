import { useEffect, useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MessageCircle,
  Pause,
  Play,
  Smartphone,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { HERO_SLIDES, buildWhatsAppUrl } from '@/data/fintegrita'
import { getScrollBehavior } from '@/lib/utils'

interface HeroSectionProps {
  onSelectClientTab: (tabId: string) => void
}

export function HeroSection({ onSelectClientTab }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [loadedSlides, setLoadedSlides] = useState<number[]>([0])
  const [zoomOpen, setZoomOpen] = useState(false)
  const [isPaused, setIsPaused] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const [isInteracting, setIsInteracting] = useState(false)

  useEffect(() => {
    setLoadedSlides((prev) =>
      prev.includes(activeIndex) ? prev : [...prev, activeIndex]
    )
  }, [activeIndex])

  useEffect(() => {
    if (isPaused || isInteracting || zoomOpen) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 5500)
    return () => window.clearInterval(timer)
  }, [isPaused, isInteracting, zoomOpen])

  const currentSlide = HERO_SLIDES[activeIndex]

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)

  return (
    <section
      id="atas"
      className="fintegrita-hero-mesh relative border-b border-border/60 pb-14 pt-10 sm:pb-20 sm:pt-14"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy */}
          <div className="min-w-0 lg:col-span-5">
            <Badge variant="soft" className="mb-5 max-w-full">
              Software Keuangan, Portal Lembaga &amp; Bimtek Akuntansi
            </Badge>

            <h1 className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1] xl:text-[3.35rem] xl:leading-[1.08]">
              Satu Ekosistem untuk{' '}
              <span className="text-fintegrita-bright dark:text-fintegrita-soft">
                Keuangan &amp; Lembaga
              </span>
            </h1>

            {/* Fintegrita Tri-color brand accent bar */}
            <div className="mt-5 flex h-1.5 w-36 overflow-hidden rounded-full" aria-hidden="true">
              <span className="w-[34%] bg-fintegrita-dark dark:bg-fintegrita-violet" />
              <span className="w-[36%] bg-fintegrita-mid dark:bg-fintegrita-bright" />
              <span className="w-[30%] bg-fintegrita-light" />
            </div>

            <p className="text-pretty mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Core simpan pinjam koperasi, website profil sekolah, portal wali
              murid dan tagihan SPP, kasir POS QRIS, hingga bimtek SAK ETAP.
              Terintegrasi penuh untuk operasional koperasi dan lembaga Anda.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button asChild variant="brand" size="lg">
                <a href="#demo">
                  Lihat Demo Klien
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="whatsapp" size="lg">
                <a
                  href={buildWhatsAppUrl(
                    'Halo FINTEGRITA, saya ingin menjadwalkan demo sistem untuk lembaga kami.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Tanya via WhatsApp
                </a>
              </Button>
            </div>

            <ul className="mt-7 grid gap-2.5 text-sm font-medium text-foreground/90 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-fintegrita-bright dark:text-fintegrita-soft" aria-hidden="true" />
                <span>Database terisolasi per lembaga</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-fintegrita-bright dark:text-fintegrita-soft" aria-hidden="true" />
                <span>Standar pembukuan SAK ETAP</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-fintegrita-bright dark:text-fintegrita-soft" aria-hidden="true" />
                <span>Pendampingan migrasi Excel</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-fintegrita-bright dark:text-fintegrita-soft" aria-hidden="true" />
                <span>Responsif di desktop &amp; HP</span>
              </li>
            </ul>
          </div>

          {/* Right Carousel with Real Client Screenshots + Overlapping Smartphone Frame */}
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Sorotan sistem klien FINTEGRITA"
            className="relative min-w-0 lg:col-span-7 lg:pb-6 xl:pb-8 xl:pr-8"
            onMouseEnter={() => setIsInteracting(true)}
            onMouseLeave={() => setIsInteracting(false)}
            onFocus={() => setIsInteracting(true)}
            onBlur={() => setIsInteracting(false)}
          >
            <div className="group relative overflow-hidden rounded-3xl border border-border bg-fintegrita-frame shadow-xl">
              {/* Client Preview Header */}
              <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-fintegrita-dark px-3.5 py-2.5 text-xs text-white/90 sm:gap-3 sm:px-4">
                <span className="truncate font-semibold">{currentSlide.client}</span>
                <span className="shrink-0 rounded-full bg-fintegrita-bright px-2.5 py-0.5 text-xs font-semibold text-white">
                  {currentSlide.badge}
                </span>
              </div>

              {/* Screenshot Frame */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                {HERO_SLIDES.map((slide, idx) =>
                  loadedSlides.includes(idx) ? (
                    <img
                      key={slide.id}
                      src={slide.image}
                      alt={`${slide.client} — ${slide.title}`}
                      width={slide.desktopWidth}
                      height={slide.desktopHeight}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      aria-hidden={idx !== activeIndex}
                      className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${
                        idx === activeIndex ? 'opacity-100' : 'pointer-events-none opacity-0'
                      }`}
                    />
                  ) : null
                )}

                {/* Zoom Button */}
                <Button
                  type="button"
                  size="sm"
                  onClick={() => setZoomOpen(true)}
                  className="absolute bottom-3 left-3 min-h-11 bg-fintegrita-dark/90 text-white shadow-md hover:bg-fintegrita-bright"
                  aria-label={`Perbesar screenshot ${currentSlide.title}`}
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Perbesar Layar
                </Button>
              </div>
            </div>

            {/* Overlapping Smartphone Component (shown only when matched mobile screenshot exists) */}
            {currentSlide.mobileImage && (
              <div className="hidden sm:block sm:absolute sm:bottom-2 sm:right-0 sm:z-10 sm:w-44 lg:w-36 xl:w-52">
                <div className="overflow-hidden rounded-[26px] border-[5px] border-fintegrita-dark bg-card shadow-2xl ring-2 ring-fintegrita-bright/40 xl:rounded-[30px] xl:border-[6px]">
                  <div className="flex items-center justify-between bg-fintegrita-dark px-3 py-1 text-[11px] font-semibold text-white/90 xl:px-3.5 xl:py-1.5">
                    <span className="flex items-center gap-1">
                      <Smartphone className="h-3 w-3 text-fintegrita-soft" aria-hidden="true" />
                      HP
                    </span>
                    <span className="h-1.5 w-8 rounded-full bg-white/30 xl:w-10" aria-hidden="true" />
                    <span>4G</span>
                  </div>

                  <div className="relative flex aspect-[9/16] flex-col bg-white">
                    <img
                      src={currentSlide.mobileImage}
                      alt={`Tampilan HP ${currentSlide.client} — ${currentSlide.title}`}
                      width={390}
                      height={currentSlide.mobileFit === 'contain' ? 844 : 693}
                      className={`h-full w-full ${
                        currentSlide.mobileFit === 'contain'
                          ? 'object-contain object-top'
                          : 'object-cover object-top'
                      }`}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Carousel Controls & Pagination Dots */}
            <div
              className={`mt-4 flex items-center justify-center gap-0.5 sm:gap-1.5 ${
                currentSlide.mobileImage ? 'lg:justify-start lg:pl-2 xl:justify-center xl:pr-20' : ''
              }`}
            >
              <button
                type="button"
                onClick={goPrev}
                aria-label="Slide sebelumnya"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:border-fintegrita-bright/50 hover:text-fintegrita-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="flex items-center">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Lihat slide ${slide.client} — ${slide.badge}`}
                    aria-current={idx === activeIndex ? 'true' : undefined}
                    className="flex min-h-11 min-w-11 items-center justify-center px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span
                      className={`h-2.5 rounded-full transition-[width,background-color] ${
                        idx === activeIndex
                          ? 'w-7 bg-fintegrita-bright dark:bg-fintegrita-soft'
                          : 'w-2.5 bg-border hover:bg-primary/40'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={goNext}
                aria-label="Slide berikutnya"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:border-fintegrita-bright/50 hover:text-fintegrita-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Putar slide otomatis' : 'Jeda slide otomatis'}
                aria-pressed={isPaused}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-sm transition-colors hover:border-fintegrita-bright/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {isPaused ? (
                  <Play className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Floating Client Logos Card */}
        <Card
          id="klien"
          className="fintegrita-shadow mt-12 rounded-3xl border-border/90 px-6 py-6 sm:px-8 sm:py-7"
        >
          <div className="flex flex-col items-center gap-6">
            <h2 className="text-balance text-center text-lg font-extrabold text-foreground sm:text-xl">
              Dipercaya oleh klien lembaga &amp; bisnis aktif
            </h2>

            <div className="grid w-full grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              <button
                type="button"
                onClick={() => {
                  onSelectClientTab('arroudhoh-dashboard')
                  document.getElementById('demo')?.scrollIntoView({ behavior: getScrollBehavior() })
                }}
                aria-label="Lihat demo Koperasi Sekolah Ar-Roudhoh"
                title="Koperasi Sekolah Ar-Roudhoh"
                className="group flex h-24 w-full items-center justify-center rounded-2xl border border-border bg-white px-4 py-3 shadow-sm transition-transform hover:-translate-y-0.5 hover:border-fintegrita-bright/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-5"
              >
                <img
                  src="/images/clients/logo-arroudhoh.webp"
                  alt="Logo Koperasi Sekolah Ar-Roudhoh"
                  width={256}
                  height={256}
                  loading="lazy"
                  className="max-h-16 w-auto object-contain"
                />
              </button>

              <button
                type="button"
                onClick={() => {
                  onSelectClientTab('strawberry-portal')
                  document.getElementById('demo')?.scrollIntoView({ behavior: getScrollBehavior() })
                }}
                aria-label="Lihat demo Strawberry Preschool & Daycare"
                title="Strawberry Preschool & Daycare"
                className="group flex h-24 w-full items-center justify-center rounded-2xl border border-border bg-white px-4 py-3 shadow-sm transition-transform hover:-translate-y-0.5 hover:border-fintegrita-bright/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-5"
              >
                <img
                  src="/images/clients/logo-strawberry.webp"
                  alt="Logo Strawberry Preschool & Daycare"
                  width={534}
                  height={256}
                  loading="lazy"
                  className="max-h-16 w-auto object-contain"
                />
              </button>

              <button
                type="button"
                onClick={() => {
                  onSelectClientTab('berkahnet-portal')
                  document.getElementById('demo')?.scrollIntoView({ behavior: getScrollBehavior() })
                }}
                aria-label="Lihat demo Berkah Net"
                title="Berkah Net"
                className="group flex h-24 w-full items-center justify-center rounded-2xl border border-border bg-white px-4 py-3 shadow-sm transition-transform hover:-translate-y-0.5 hover:border-fintegrita-bright/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-5"
              >
                <img
                  src="/images/clients/logo-berkah-net.webp"
                  alt="Logo Berkah Net"
                  width={560}
                  height={178}
                  loading="lazy"
                  className="max-h-14 w-auto object-contain"
                />
              </button>

              <div
                title="ALÉZORA"
                className="flex h-24 w-full items-center justify-center rounded-2xl border border-border bg-white px-4 py-3 shadow-sm sm:px-5"
              >
                <img
                  src="/images/clients/logo-alezora.webp"
                  alt="Logo ALÉZORA"
                  width={382}
                  height={373}
                  loading="lazy"
                  className="max-h-16 w-auto object-contain"
                />
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Lightbox Dialog */}
      <Dialog open={zoomOpen} onOpenChange={setZoomOpen}>
        <DialogContent className="max-w-5xl p-4 sm:p-6">
          <DialogHeader>
            <DialogTitle>{currentSlide.title}</DialogTitle>
            <DialogDescription>
              {currentSlide.client} · {currentSlide.subtitle}
            </DialogDescription>
          </DialogHeader>
          <div className="overflow-hidden rounded-xl border border-border bg-muted">
            <img
              src={currentSlide.image}
              alt={`${currentSlide.client} — ${currentSlide.title}`}
              className="max-h-[75vh] w-full object-contain"
            />
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}
