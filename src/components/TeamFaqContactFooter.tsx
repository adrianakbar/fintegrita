import { useEffect, useState, type FormEvent } from 'react'
import {
  ArrowUp,
  ArrowUpRight,
  Eye,
  Mail,
  MapPin,
  MessageCircle,
  Monitor,
  Moon,
  Phone,
  Send,
  Smartphone,
  Sun,
  Users,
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

interface VisitorStats {
  todayViews: number
  totalViews: number
  uniqueSessions: number
  deviceType: string
  todayLabel: string
}

function useVisitorStats(): VisitorStats {
  const [stats, setStats] = useState<VisitorStats>({
    todayViews: 1,
    totalViews: 1,
    uniqueSessions: 1,
    deviceType: 'Desktop',
    todayLabel: 'Hari ini',
  })

  useEffect(() => {
    try {
      const now = new Date()
      const dateKey = now.toISOString().slice(0, 10)
      const todayLabel = new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }).format(now)

      const storedTotal = Number(window.localStorage.getItem('fintegrita_total_views') || '0')
      const storedDate = window.localStorage.getItem('fintegrita_views_date')
      const storedToday =
        storedDate === dateKey
          ? Number(window.localStorage.getItem('fintegrita_today_views') || '0')
          : 0
      const storedSessions = Number(
        window.localStorage.getItem('fintegrita_unique_sessions') || '0'
      )

      const alreadyCountedThisTab = window.sessionStorage.getItem('fintegrita_session_counted')
      const nextTotal = storedTotal + 1
      const nextToday = storedToday + 1
      const nextSessions = alreadyCountedThisTab ? Math.max(1, storedSessions) : storedSessions + 1

      window.localStorage.setItem('fintegrita_total_views', String(nextTotal))
      window.localStorage.setItem('fintegrita_views_date', dateKey)
      window.localStorage.setItem('fintegrita_today_views', String(nextToday))
      window.localStorage.setItem('fintegrita_unique_sessions', String(nextSessions))
      window.sessionStorage.setItem('fintegrita_session_counted', '1')

      const deviceType = window.innerWidth < 768 ? 'Smartphone' : 'Desktop'

      setStats({
        todayViews: nextToday,
        totalViews: nextTotal,
        uniqueSessions: nextSessions,
        deviceType,
        todayLabel,
      })
    } catch {
      // Keep safe defaults when storage is restricted
    }
  }, [])

  return stats
}

export function TeamSection() {
  return (
    <section
      id="tim"
      className="border-t border-border/60 bg-card py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Dewan direksi dan tim inti FINTEGRITA
          </h2>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            Enam spesialis keuangan, tata kelola IT, rekayasa sistem, dan bisnis
            syariah yang mendampingi implementasi lembaga Anda.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM_MEMBERS.map((member) => (
            <Card
              key={member.name}
              className="overflow-hidden transition-colors hover:border-[#BD1874]/40"
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-gradient-to-b from-[#F5ECF9] to-[#EADAF2] dark:from-[#250543] dark:to-[#18052A]">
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
                <h3 className="text-base font-bold leading-snug text-foreground">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#BD1874] dark:text-[#DF2C8B]">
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
    <section id="faq" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[860px] px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Pertanyaan yang sering diajukan
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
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

export function ContactAndBannerSection() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [org, setOrg] = useState('')
  const [service, setService] = useState(SERVICE_OPTIONS[0])
  const [notes, setNotes] = useState('')

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const message = `Halo FINTEGRITA, saya ingin mengajukan permintaan demo & proposal:\n\n• Nama: ${name.trim()}\n• WhatsApp: ${phone.trim()}\n• Lembaga/Usaha: ${org.trim()}\n• Layanan: ${service}\n• Kebutuhan: ${notes.trim() || '-'}`
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      {/* Contact & Demo Booking Form */}
      <section
        id="kontak"
        className="border-t border-border/60 bg-card py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="min-w-0 lg:col-span-5">
              <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Jadwalkan demo sistem Anda
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                Tim kami siap mendemonstrasikan implementasi FINTEGRITA seperti
                pada Web Koperasi Ar-Roudhoh maupun Portal Strawberry untuk
                lembaga Anda.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-border bg-background/70 p-4 transition-colors hover:border-[#BD1874]/40"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#BD1874]/10 text-[#BD1874] dark:text-[#DF2C8B]">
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
                  className="flex items-center gap-3.5 rounded-2xl border border-border bg-background/70 p-4 transition-colors hover:border-[#16A34A]/50"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#16A34A]/10 text-[#16A34A]">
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
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#630C66]/10 text-[#630C66] dark:text-[#F48BC1]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground">
                      Kantor Operasional
                    </p>
                    <p className="text-sm font-bold text-foreground">
                      Perum Green Tegalgede Residence Blok G11, Jember, Jawa Timur
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Card className="fintegrita-shadow min-w-0 p-6 sm:p-8 lg:col-span-7">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="demoName">Nama Lengkap</Label>
                    <Input
                      id="demoName"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Contoh: Adrian Akbar"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="demoPhone">Nomor WhatsApp</Label>
                    <Input
                      id="demoPhone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0823-xxxx-xxxx"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="demoOrg">Nama Usaha / Lembaga</Label>
                    <Input
                      id="demoOrg"
                      required
                      value={org}
                      onChange={(e) => setOrg(e.target.value)}
                      placeholder="Contoh: Koperasi Sekolah Ar-Roudhoh"
                    />
                  </div>

                  <div className="min-w-0 space-y-2">
                    <Label htmlFor="demoService">Layanan yang Dibutuhkan</Label>
                    <Select value={service} onValueChange={setService}>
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
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ceritakan kebutuhan pembukuan koperasi, portal wali murid, kasir POS, atau website lembaga Anda..."
                  />
                </div>

                <Button type="submit" variant="brand" size="lg" className="w-full">
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Kirim Permintaan Demo via WhatsApp
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Bottom Gradient CTA Banner (edusaka.id .ajakan) */}
      <section className="bg-gradient-to-br from-[#250543] via-[#630C66] to-[#BD1874] py-16 text-white">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6">
          <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
            Siap merapikan pembukuan dan portal digital lembaga Anda?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/85 sm:text-base">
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

export function Footer() {
  const visitor = useVisitorStats()

  return (
    <footer className="bg-[#140326] py-14 text-white/80">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        {/* Live Visitor Counter Card in Footer (adapted from edusaka.id .kunjungan) */}
        <div className="mb-12 rounded-3xl border border-white/10 bg-white/5 p-5 sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 motion-safe:animate-pulse" />
                <h3 className="text-sm font-bold text-white">
                  Statistik Pengunjung Web
                </h3>
              </div>
              <p className="mt-1 text-xs text-white/65">
                Rekap tayangan halaman per perangkat · Diperbarui {visitor.todayLabel}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-2xl border border-white/10 bg-[#1F0738] px-4 py-3">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold text-white/65">
                  <Eye className="h-3.5 w-3.5 text-[#DF2C8B]" aria-hidden="true" />
                  Kunjungan Hari Ini
                </p>
                <p className="mt-1 font-display text-2xl font-bold tabular-nums text-white">
                  {visitor.todayViews}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#1F0738] px-4 py-3">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold text-white/65">
                  <Eye className="h-3.5 w-3.5 text-[#DF2C8B]" aria-hidden="true" />
                  Total Tayangan
                </p>
                <p className="mt-1 font-display text-2xl font-bold tabular-nums text-white">
                  {visitor.totalViews}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#1F0738] px-4 py-3">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold text-white/65">
                  <Users className="h-3.5 w-3.5 text-[#DF2C8B]" aria-hidden="true" />
                  Sesi Pengunjung
                </p>
                <p className="mt-1 font-display text-2xl font-bold tabular-nums text-white">
                  {visitor.uniqueSessions}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#1F0738] px-4 py-3">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold text-white/65">
                  {visitor.deviceType === 'Smartphone' ? (
                    <Smartphone className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <Monitor className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  )}
                  Sedang Online
                </p>
                <p className="mt-1 flex items-center gap-2 font-display text-2xl font-bold tabular-nums text-white">
                  1
                  <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 font-sans text-[10px] font-semibold text-emerald-300">
                    {visitor.deviceType}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <img
                src="/images/logo-mark.png"
                alt=""
                width={34}
                height={34}
                className="h-8 w-8 object-contain"
              />
              <span className="font-display text-xl font-bold tracking-wide text-white">
                FINTEGRITA
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              Financial Technology &amp; Institutional Digital Systems. Rekayasa
              software keuangan koperasi, website lembaga, portal wali murid, dan
              bimtek akuntansi SAK ETAP.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white">Navigasi</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#demo" className="transition-colors hover:text-[#DF2C8B]">
                  Klien &amp; Demo
                </a>
              </li>
              <li>
                <a href="#sak-etap" className="transition-colors hover:text-[#DF2C8B]">
                  Pembukuan SAK ETAP
                </a>
              </li>
              <li>
                <a href="#fitur" className="transition-colors hover:text-[#DF2C8B]">
                  Fitur Utama
                </a>
              </li>
              <li>
                <a href="#modul" className="transition-colors hover:text-[#DF2C8B]">
                  Direktori Modul
                </a>
              </li>
              <li>
                <a href="#lisensi" className="transition-colors hover:text-[#DF2C8B]">
                  Model Lisensi
                </a>
              </li>
              <li>
                <a
                  href={ACADEMY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#DF2C8B]"
                >
                  <span>Fintegrita Academy</span>
                  <span className="rounded-full bg-[#DF2C8B]/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#F9A8D4]">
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
                <a href="#klien" className="transition-colors hover:text-[#DF2C8B]">
                  Koperasi Sekolah Ar-Roudhoh
                </a>
              </li>
              <li>
                <a href="#klien" className="transition-colors hover:text-[#DF2C8B]">
                  Strawberry Preschool &amp; Daycare
                </a>
              </li>
              <li>
                <a href="#tim" className="transition-colors hover:text-[#DF2C8B]">
                  Tim Inti FINTEGRITA
                </a>
              </li>
              <li>
                <a href="#faq" className="transition-colors hover:text-[#DF2C8B]">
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
              <li>Tegalgede, Sumbersari, Jember, Jawa Timur</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row">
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
    const onScroll = () => {
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      setScrollPercent(ratio)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const showTop = scrollPercent > 0.08
  const circumference = 2 * Math.PI * 16
  const dashOffset = circumference * (1 - scrollPercent)

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {/* Glassmorphic Dock (Dark Mode + Scroll-Progress Back-to-Top like edusaka.id) */}
      <div className="flex flex-col items-center gap-1.5 rounded-full border border-border bg-card/85 p-1.5 shadow-lg backdrop-blur-md">
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
          title={isDark ? 'Mode terang' : 'Mode gelap'}
          className="flex h-10 w-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {isDark ? (
            <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
          ) : (
            <Moon className="h-4 w-4 text-[#630C66]" aria-hidden="true" />
          )}
        </button>

        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Kembali ke atas"
            title="Kembali ke atas"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg
              className="absolute inset-0 h-10 w-10 -rotate-90"
              viewBox="0 0 40 40"
              aria-hidden="true"
            >
              <circle
                cx="20"
                cy="20"
                r="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-border"
              />
              <circle
                cx="20"
                cy="20"
                r="16"
                fill="none"
                stroke="#BD1874"
                strokeWidth="2.5"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
              />
            </svg>
            <ArrowUp className="relative h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Pulsing WhatsApp FAB */}
      <a
        href={buildWhatsAppUrl(
          'Halo FINTEGRITA, saya ingin bertanya tentang pembuatan software / website.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat WhatsApp FINTEGRITA"
        className="group relative flex h-14 items-center gap-2.5 rounded-full bg-[#16A34A] px-4 text-sm font-bold text-white shadow-xl transition-transform hover:scale-105 hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-[#16A34A] motion-safe:animate-wa-pulse"
        />
        <MessageCircle className="relative h-6 w-6 shrink-0" aria-hidden="true" />
        <span className="relative hidden sm:inline">Chat WhatsApp</span>
      </a>
    </div>
  )
}
