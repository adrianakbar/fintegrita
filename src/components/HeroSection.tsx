import { useEffect, useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MessageCircle,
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

interface HeroSectionProps {
  onSelectClientTab: (tabId: string) => void
}

export function HeroSection({ onSelectClientTab }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [zoomOpen, setZoomOpen] = useState(false)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 5500)
    return () => window.clearInterval(timer)
  }, [])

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

            <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              Satu Ekosistem untuk{' '}
              <span className="text-[#BD1874] dark:text-[#DF2C8B]">
                Keuangan &amp; Lembaga
              </span>
            </h1>

            {/* Fintegrita Tri-color brand accent bar */}
            <div className="mt-5 flex h-1.5 w-36 overflow-hidden rounded-full" aria-hidden="true">
              <span className="w-[34%] bg-[#250543] dark:bg-[#9333EA]" />
              <span className="w-[36%] bg-[#630C66] dark:bg-[#BD1874]" />
              <span className="w-[30%] bg-[#DF2C8B]" />
            </div>

            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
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
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#BD1874] dark:text-[#DF2C8B]" aria-hidden="true" />
                <span>Database terisolasi per lembaga</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#BD1874] dark:text-[#DF2C8B]" aria-hidden="true" />
                <span>Standar pembukuan SAK ETAP</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#BD1874] dark:text-[#DF2C8B]" aria-hidden="true" />
                <span>Pendampingan migrasi Excel</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#BD1874] dark:text-[#DF2C8B]" aria-hidden="true" />
                <span>Responsif di desktop &amp; HP</span>
              </li>
            </ul>
          </div>

          {/* Right Carousel with Real Client Screenshots + Overlapping Smartphone Frame */}
          <div className="relative min-w-0 lg:col-span-7 lg:pb-8 lg:pr-8">
            <div className="fintegrita-shadow group relative overflow-hidden rounded-3xl border border-border bg-[#1B0A2B]">
              {/* Browser top bar */}
              <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#250543] px-3 py-2.5 text-xs text-white/80 sm:gap-3 sm:px-4">
                <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="shrink-0 rounded-full bg-[#BD1874] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                  {currentSlide.badge}
                </span>
              </div>

              {/* Screenshot Frame */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                {HERO_SLIDES.map((slide, idx) => (
                  <img
                    key={slide.id}
                    src={slide.image}
                    alt={`${slide.client} — ${slide.title}`}
                    className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700 ${
                      idx === activeIndex ? 'opacity-100' : 'pointer-events-none opacity-0'
                    }`}
                  />
                ))}

                {/* Zoom Button */}
                <Button
                  type="button"
                  size="sm"
                  onClick={() => setZoomOpen(true)}
                  className="absolute bottom-3 left-3 bg-[#250543]/85 text-white shadow-md hover:bg-[#BD1874]"
                  aria-label={`Perbesar screenshot ${currentSlide.title}`}
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Perbesar Layar
                </Button>
              </div>
            </div>

            {/* Overlapping Smartphone Component (edusaka.id signature device frame) */}
            <div className="hidden sm:block sm:absolute sm:bottom-2 sm:right-0 sm:z-10 sm:w-52">
              <div className="overflow-hidden rounded-[30px] border-[6px] border-[#250543] bg-card shadow-[0_24px_50px_-12px_rgba(37,5,67,0.48)] ring-2 ring-[#BD1874]/40">
                <div className="flex items-center justify-between bg-[#250543] px-3.5 py-1.5 text-[10px] font-semibold text-white/90">
                  <span className="flex items-center gap-1">
                    <Smartphone className="h-3 w-3 text-[#F48BC1]" aria-hidden="true" />
                    HP
                  </span>
                  <span className="h-1.5 w-10 rounded-full bg-white/30" />
                  <span>4G</span>
                </div>

                <div className="relative flex aspect-[9/16] flex-col bg-white">
                  <img
                    src={currentSlide.mobileImage}
                    alt={`Tampilan HP ${currentSlide.client} — ${currentSlide.title}`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* Carousel Controls & Pagination Dots */}
            <div className="mt-4 flex items-center justify-center gap-3 lg:pr-20">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Slide sebelumnya"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:border-[#BD1874]/50 hover:text-[#BD1874] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Lihat slide ${slide.client}`}
                    aria-current={idx === activeIndex ? 'true' : undefined}
                    className={`h-2.5 rounded-full transition-[width,background-color] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      idx === activeIndex
                        ? 'w-7 bg-[#BD1874] dark:bg-[#DF2C8B]'
                        : 'w-2.5 bg-border hover:bg-primary/40'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={goNext}
                aria-label="Slide berikutnya"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:border-[#BD1874]/50 hover:text-[#BD1874] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Floating Client Logos Card */}
        <Card
          id="klien"
          className="fintegrita-shadow mt-12 rounded-3xl border-border/90 px-6 py-6 sm:px-8 sm:py-7"
        >
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <h2 className="text-center text-lg font-extrabold text-foreground sm:text-xl md:text-left">
              Dipercaya oleh klien lembaga aktif di Jember
            </h2>

            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              <button
                type="button"
                onClick={() => {
                  onSelectClientTab('arroudhoh-dashboard')
                  document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })
                }}
                aria-label="Lihat demo Koperasi Sekolah Ar-Roudhoh"
                title="Koperasi Sekolah Ar-Roudhoh"
                className="group flex h-24 w-44 items-center justify-center rounded-2xl border border-border bg-white px-5 py-3 shadow-sm transition-transform hover:-translate-y-0.5 hover:border-[#BD1874]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <img
                  src="/images/clients/logo-arroudhoh.png"
                  alt="Logo Koperasi Sekolah Ar-Roudhoh"
                  className="h-16 w-auto object-contain"
                />
              </button>

              <button
                type="button"
                onClick={() => {
                  onSelectClientTab('strawberry-portal')
                  document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })
                }}
                aria-label="Lihat demo Strawberry Preschool & Daycare"
                title="Strawberry Preschool & Daycare"
                className="group flex h-24 w-52 items-center justify-center rounded-2xl border border-border bg-white px-5 py-3 shadow-sm transition-transform hover:-translate-y-0.5 hover:border-[#BD1874]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <img
                  src="/images/clients/logo-strawberry.png"
                  alt="Logo Strawberry Preschool & Daycare"
                  className="h-16 w-auto object-contain"
                />
              </button>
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
