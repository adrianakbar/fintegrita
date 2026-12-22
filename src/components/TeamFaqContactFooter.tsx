import { useEffect, useState, type FormEvent } from 'react'
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  Phone,
  Send,
  Sun,
} from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import {
  ACADEMY_URL,
  CONTACT_EMAIL,
  FAQ_ITEMS,
  SERVICE_OPTIONS,
  TEAM_MEMBERS,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '@/data/fintegrita'
import { getScrollBehavior } from '@/lib/utils'

export function TeamSection() {
  return (
    <section
      id="tim"
      className="fintegrita-team-surface border-t border-border/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Dewan direksi dan tim inti FINTEGRITA
          </h2>
          <p className="text-pretty mt-3 text-base text-muted-foreground sm:text-lg">
            Enam spesialis keuangan, tata kelola IT, rekayasa sistem, dan bisnis
            syariah yang mendampingi implementasi lembaga Anda.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM_MEMBERS.map((member) => (
            <Card
              key={member.name}
              className="overflow-hidden transition-colors hover:border-fintegrita-bright/40"
            >
              <div className="fintegrita-avatar-bg aspect-[4/5] w-full overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  width={400}
                  height={500}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="p-5">
                <h3 className="text-balance text-base font-bold leading-snug text-foreground">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs font-semibold text-fintegrita-bright dark:text-fintegrita-soft">
                  {member.role}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FaqSection() {
  return (
    <section id="faq" className="fintegrita-faq-surface border-t border-border/60 py-16 sm:py-24">
      <div className="mx-auto max-w-[860px] px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Pertanyaan yang sering diajukan
          </h2>
          <p className="text-pretty mt-3 text-base text-muted-foreground">
            Seputar kustomisasi SOP, keamanan data lembaga, migrasi Excel, dan
            waktu go-live.
          </p>
        </div>

        <Accordion type="single" collapsible className="mt-10 space-y-3">
          {FAQ_ITEMS.map((faq) => (
            <AccordionItem key={faq.id} value={faq.id}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

export function ContactAndBannerSection({
  service,
  onServiceChange,
}: {
  service: string
  onServiceChange: (next: string) => void
}) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [org, setOrg] = useState('')
  const [notes, setNotes] = useState('')
  const [errors, setErrors] = useState<{
    name?: string
    phone?: string
    org?: string
  }>({})
  const [submittedState, setSubmittedState] = useState<{
    waUrl: string
    message: string
  } | null>(null)
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle')

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const trimmedName = name.trim()
    const trimmedPhone = phone.trim()
    const digitsOnly = trimmedPhone.replace(/\D/g, '')
    const trimmedOrg = org.trim()

    const nextErrors: { name?: string; phone?: string; org?: string } = {}
    if (!trimmedName) {
      nextErrors.name = 'Mohon isi nama lengkap Anda.'
    }
    if (!trimmedPhone || digitsOnly.length < 9) {
      nextErrors.phone = 'Masukkan nomor WhatsApp yang valid (minimal 9 digit).'
    }
    if (!trimmedOrg) {
      nextErrors.org = 'Mohon isi nama usaha atau lembaga Anda.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      const firstInvalidId = nextErrors.name
        ? 'demoName'
        : nextErrors.phone
          ? 'demoPhone'
          : 'demoOrg'
      window.requestAnimationFrame(() => {
        document.getElementById(firstInvalidId)?.focus()
      })
      return
    }

    setErrors({})
    const message = `Halo FINTEGRITA, saya ingin mengajukan permintaan demo & proposal:\n\n• Nama: ${trimmedName}\n• WhatsApp: ${trimmedPhone}\n• Lembaga/Usaha: ${trimmedOrg}\n• Layanan: ${service}\n• Kebutuhan: ${notes.trim() || '-'}`
    const waUrl = buildWhatsAppUrl(message)

    setSubmittedState({ waUrl, message })
    setCopyStatus('idle')
    window.open(waUrl, '_blank', 'noopener,noreferrer')
  }

  const handleCopyMessage = async () => {
    if (!submittedState) return
    try {
      await navigator.clipboard.writeText(submittedState.message)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('error')
    }
  }

  return (
    <>
      {/* Contact & Demo Booking Form */}
      <section
        id="kontak"
        className="fintegrita-contact-surface border-t border-border/60 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="min-w-0 lg:col-span-5">
              <h2 className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Jadwalkan demo sistem Anda
              </h2>
              <p className="text-pretty mt-3 text-base leading-relaxed text-muted-foreground">
                Tim kami siap mendemonstrasikan implementasi FINTEGRITA seperti
                pada Web Koperasi Ar-Roudhoh maupun Portal Strawberry untuk
                lembaga Anda.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-border bg-background/70 p-4 transition-colors hover:border-fintegrita-bright/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-fintegrita-bright/10 text-fintegrita-bright dark:text-fintegrita-soft">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-muted-foreground">
                      Email Resmi
                    </p>
                    <p className="break-words text-sm font-bold text-foreground">
                      {CONTACT_EMAIL}
                    </p>
                  </div>
                </a>

                <a
                  href={buildWhatsAppUrl(
                    'Halo FINTEGRITA, saya ingin konsultasi sistem.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl border border-border bg-background/70 p-4 transition-colors hover:border-whatsapp/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-whatsapp/10 text-whatsapp dark:text-emerald-400">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground">
                      WhatsApp Konsultasi
                    </p>
                    <p className="text-sm font-bold text-foreground">
                      {WHATSAPP_DISPLAY}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 rounded-2xl border border-border bg-background/70 p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-fintegrita-mid/10 text-fintegrita-mid dark:text-fintegrita-soft">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground">
                      Kantor Operasional
                    </p>
                    <p className="text-pretty text-sm font-bold text-foreground">
                      Perum Green Tegalgede Residence Blok G11, Jember, Jawa&nbsp;Timur
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Card className="fintegrita-shadow min-w-0 p-6 sm:p-8 lg:col-span-7">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <p className="text-xs text-muted-foreground">
                  Kolom bertanda <span className="font-bold text-destructive">*</span> wajib diisi.
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="demoName">
                      Nama Lengkap <span className="text-destructive" aria-hidden="true">*</span>
                    </Label>
                    <Input
                      id="demoName"
                      name="name"
                      autoComplete="name"
                      required
                      maxLength={100}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'demoName-error' : undefined}
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value)
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
                      }}
                      placeholder="Contoh: Adrian Akbar"
                    />
                    {errors.name && (
                      <p id="demoName-error" role="alert" className="text-xs font-medium text-destructive">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="demoPhone">
                      Nomor WhatsApp <span className="text-destructive" aria-hidden="true">*</span>
                    </Label>
                    <Input
                      id="demoPhone"
                      name="tel"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      maxLength={20}
                      required
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'demoPhone-error' : undefined}
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value)
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }))
                      }}
                      placeholder="0823-xxxx-xxxx"
                    />
                    {errors.phone && (
                      <p id="demoPhone-error" role="alert" className="text-xs font-medium text-destructive">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="demoOrg">
                      Nama Usaha / Lembaga <span className="text-destructive" aria-hidden="true">*</span>
                    </Label>
                    <Input
                      id="demoOrg"
                      name="organization"
                      autoComplete="organization"
                      required
                      maxLength={100}
                      aria-invalid={Boolean(errors.org)}
                      aria-describedby={errors.org ? 'demoOrg-error' : undefined}
                      value={org}
                      onChange={(e) => {
                        setOrg(e.target.value)
                        if (errors.org) setErrors((prev) => ({ ...prev, org: undefined }))
                      }}
                      placeholder="Contoh: Koperasi Sekolah Ar-Roudhoh"
                    />
                    {errors.org && (
                      <p id="demoOrg-error" role="alert" className="text-xs font-medium text-destructive">
                        {errors.org}
                      </p>
                    )}
                  </div>

                  <div className="min-w-0 space-y-2">
                    <Label htmlFor="demoService">Layanan yang Dibutuhkan</Label>
                    <Select value={service} onValueChange={onServiceChange}>
                      <SelectTrigger id="demoService" className="w-full min-w-0">
                        <SelectValue placeholder="Pilih layanan" />
                      </SelectTrigger>
                      <SelectContent>
                        {SERVICE_OPTIONS.map((opt) => (
                          <SelectItem key={opt} value={opt}>
                            {opt}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="demoNotes">Kebutuhan Utama</Label>
                  <Textarea
                    id="demoNotes"
                    rows={3}
                    maxLength={1000}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ceritakan kebutuhan pembukuan koperasi, portal wali murid, kasir POS, atau website lembaga Anda..."
                  />
                </div>

                <p className="text-xs leading-relaxed text-muted-foreground">
                  Dengan menekan tombol di bawah, detail permintaan Anda diteruskan ke WhatsApp
                  FINTEGRITA untuk keperluan demo &amp; proposal. Mohon tidak menulis data sensitif
                  (password, nomor rekening, dsb.) di formulir ini.
                </p>

                <Button type="submit" variant="brand" size="lg" className="w-full">
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Kirim Permintaan Demo via WhatsApp
                </Button>

                {submittedState && (
                  <div
                    role="status"
                    className="rounded-2xl border border-emerald-600/30 bg-emerald-600/10 p-4 text-sm text-foreground"
                  >
                    <p className="font-semibold">
                      Pesan permintaan demo telah disiapkan untuk WhatsApp.
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Jika tab WhatsApp tidak terbuka otomatis oleh browser, gunakan tombol di bawah ini.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Button asChild variant="whatsapp" size="sm">
                        <a
                          href={submittedState.waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          Buka WhatsApp Sekarang
                        </a>
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={handleCopyMessage}
                      >
                        {copyStatus === 'copied' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                            Pesan Tersalin
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            Salin Ringkasan Pesan
                          </>
                        )}
                      </Button>
                    </div>
                    {copyStatus === 'error' && (
                      <p role="alert" className="mt-2 text-xs font-medium text-destructive">
                        Gagal menyalin otomatis. Silakan gunakan tombol Buka WhatsApp Sekarang di atas.
                      </p>
                    )}
                  </div>
                )}
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Bottom Gradient CTA Banner */}
      <section className="fintegrita-cta-banner py-16 text-white">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6">
          <h2 className="text-balance mx-auto max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
            Siap merapikan pembukuan dan portal digital lembaga Anda?
          </h2>
          <p className="text-pretty mx-auto mt-3 max-w-xl text-sm text-white/90 sm:text-base">
            Mulai dari demo sistem nyata atau konsultasi kebutuhan SOP bersama
            tim FINTEGRITA.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Button asChild variant="whatsapp" size="lg">
              <a
                href={buildWhatsAppUrl(
                  'Halo FINTEGRITA, kami siap konsultasi implementasi sistem.'
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat via WhatsApp
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white"
            >
              <a href="#demo">Lihat Demo Klien</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}

export function Footer({
  onSelectClientTab,
}: {
  onSelectClientTab: (tabId: string) => void
}) {
  return (
    <footer className="bg-fintegrita-footer py-14 pb-24 text-white/80 sm:pb-14">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <img
                src="/images/logo-mark.webp"
                alt=""
                width={34}
                height={34}
                loading="lazy"
                className="h-8 w-8 object-contain"
              />
              <span className="font-display text-xl font-bold tracking-wide text-white">
                FINTEGRITA
              </span>
            </div>
            <p className="text-pretty mt-3 text-sm leading-relaxed text-white/75">
              Financial Technology &amp; Institutional Digital Systems. Rekayasa
              software keuangan koperasi, website lembaga, portal wali murid, dan
              bimtek akuntansi SAK ETAP.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white">Navigasi</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#demo" className="transition-colors hover:text-fintegrita-soft">
                  Klien &amp; Demo
                </a>
              </li>
              <li>
                <a href="#sak-etap" className="transition-colors hover:text-fintegrita-soft">
                  Pembukuan SAK ETAP
                </a>
              </li>
              <li>
                <a href="#fitur" className="transition-colors hover:text-fintegrita-soft">
                  Fitur Utama
                </a>
              </li>
              <li>
                <a href="#modul" className="transition-colors hover:text-fintegrita-soft">
                  Direktori Modul
                </a>
              </li>
              <li>
                <a href="#proyek" className="transition-colors hover:text-fintegrita-soft">
                  Produk &amp; Project
                </a>
              </li>
              <li>
                <a
                  href={ACADEMY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-fintegrita-soft"
                >
                  <span>Fintegrita Academy</span>
                  <span className="rounded-full bg-fintegrita-dark/70 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-fintegrita-tint ring-1 ring-fintegrita-light/40">
                    Baru
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white">Klien Aktif</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="#demo"
                  onClick={() => onSelectClientTab('arroudhoh-dashboard')}
                  className="transition-colors hover:text-fintegrita-soft"
                >
                  Koperasi Sekolah Ar-Roudhoh
                </a>
              </li>
              <li>
                <a
                  href="#demo"
                  onClick={() => onSelectClientTab('strawberry-portal')}
                  className="transition-colors hover:text-fintegrita-soft"
                >
                  Strawberry Preschool &amp; Daycare
                </a>
              </li>
              <li>
                <a
                  href="#demo"
                  onClick={() => onSelectClientTab('berkahnet-olt')}
                  className="transition-colors hover:text-fintegrita-soft"
                >
                  Berkah Net
                </a>
              </li>
              <li>
                <a href="#klien" className="transition-colors hover:text-fintegrita-soft">
                  ALÉZORA
                </a>
              </li>
              <li>
                <a href="#tim" className="transition-colors hover:text-fintegrita-soft">
                  Tim Inti FINTEGRITA
                </a>
              </li>
              <li>
                <a href="#faq" className="transition-colors hover:text-fintegrita-soft">
                  FAQ &amp; Pertanyaan
                </a>
              </li>
            </ul>
          </div>

          <div className="min-w-0">
            <h3 className="text-sm font-bold text-white">Hubungi Kami</h3>
            <ul className="mt-3 space-y-2 break-words text-sm text-white/75">
              <li>{WHATSAPP_DISPLAY}</li>
              <li>{CONTACT_EMAIL}</li>
              <li>Tegalgede, Sumbersari, Jember, Jawa&nbsp;Timur</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/65 sm:flex-row">
          <span>2026 FINTEGRITA Technologies, Jember</span>
          <span>Know Your Numbers. Grow Your Business.</span>
        </div>
      </div>
    </footer>
  )
}

export function FloatingDock({
  isDark,
  onToggleTheme,
}: {
  isDark: boolean
  onToggleTheme: () => void
}) {
  const [scrollPercent, setScrollPercent] = useState(0)

  useEffect(() => {
    let rafId = 0
    const updateScroll = () => {
      rafId = 0
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      setScrollPercent(ratio)
    }
    const onScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateScroll)
      }
    }
    updateScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId !== 0) window.cancelAnimationFrame(rafId)
    }
  }, [])

  const showTop = scrollPercent > 0.08
  const circumference = 2 * Math.PI * 18
  const dashOffset = circumference * (1 - scrollPercent)

  return (
    <div className="fixed bottom-3 right-3 z-40 flex flex-col items-end gap-2.5 sm:bottom-5 sm:right-5 sm:gap-3">
      {/* Glassmorphic Dock (Dark Mode + Scroll-Progress Back-to-Top) */}
      <div className="flex flex-col items-center gap-1 rounded-full border border-border bg-card/90 p-1 shadow-lg backdrop-blur-md sm:gap-1.5 sm:p-1.5">
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
          title={isDark ? 'Mode terang' : 'Mode gelap'}
          className="flex h-11 w-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {isDark ? (
            <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
          ) : (
            <Moon className="h-4 w-4 text-fintegrita-mid" aria-hidden="true" />
          )}
        </button>

        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: getScrollBehavior() })}
            aria-label="Kembali ke atas"
            title="Kembali ke atas"
            className="relative flex h-11 w-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg
              className="absolute inset-0 h-11 w-11 -rotate-90"
              viewBox="0 0 44 44"
              aria-hidden="true"
            >
              <circle
                cx="22"
                cy="22"
                r="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-border"
              />
              <circle
                cx="22"
                cy="22"
                r="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
                className="text-fintegrita-bright dark:text-fintegrita-soft"
              />
            </svg>
            <ArrowUp className="relative h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* WhatsApp FAB (WCAG AA compliant token) */}
      <a
        href={buildWhatsAppUrl(
          'Halo FINTEGRITA, saya ingin bertanya tentang pembuatan software / website.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat WhatsApp FINTEGRITA"
        className="group relative flex h-12 w-12 items-center justify-center gap-2.5 rounded-full bg-whatsapp text-sm font-bold text-white shadow-xl transition-transform hover:scale-105 hover:bg-whatsapp-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2 sm:h-14 sm:w-auto sm:px-4"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-whatsapp motion-safe:animate-wa-pulse"
        />
        <MessageCircle className="relative h-5 w-5 shrink-0 sm:h-6 sm:w-6" aria-hidden="true" />
        <span className="relative hidden sm:inline">Chat WhatsApp</span>
      </a>
    </div>
  )
}
