import { useState } from 'react'
import {
  ArrowUpRight,
  Code2,
  Expand,
  GraduationCap,
  Laptop,
  MessageCircle,
  Sparkles,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  ACADEMY_TRACKS,
  ACADEMY_URL,
  FINCODE_HIGHLIGHTS,
  FINCODE_URL,
  type AcademyTrackItem,
  type FincodeHighlightItem,
  buildWhatsAppUrl,
} from '@/data/fintegrita'

function TrackIcon({ name }: { name: AcademyTrackItem['iconName'] }) {
  const icons = {
    'code-2': Code2,
    laptop: Laptop,
    'graduation-cap': GraduationCap,
  }
  const Icon = icons[name]

  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#F9A8D4]">
      <Icon className="h-5 w-5" aria-hidden="true" />
    </div>
  )
}

/** Spotlight section linking the main corporate site to Fintegrita Academy and FINCODE LMS. */
export function AcademySpotlight() {
  const [lightboxItem, setLightboxItem] = useState<FincodeHighlightItem | null>(
    null
  )

  return (
    <section
      id="academy"
      className="border-t border-border/60 bg-background py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="fintegrita-shadow relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#250543] via-[#530A5B] to-[#BD1874] p-7 text-white sm:p-10 lg:p-12">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#DF2C8B]/30 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-[#9333EA]/25 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/95 backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-[#F9A8D4]" aria-hidden="true" />
                <span>Unit Edukasi · academy.fintegrita.com &amp; coder.fintegrita.com</span>
              </div>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Fintegrita Academy: Kelas Koding &amp; Talenta Digital
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-base">
                Program kelas koding kami hadir melalui{' '}
                <strong className="font-semibold text-white">Fintegrita Academy</strong>{' '}
                serta platform belajar interaktif{' '}
                <strong className="font-semibold text-white">FINCODE LMS</strong>{' '}
                untuk anak usia 5–7 tahun (coding visual 3D &amp; literasi keuangan),
                pelajar, hingga kemitraan ekstrakurikuler sekolah.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button
                  asChild
                  size="lg"
                  className="bg-white text-[#250543] shadow-lg hover:bg-white/90"
                >
                  <a
                    href={FINCODE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Buka FINCODE LMS</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-white/35 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                >
                  <a
                    href={ACADEMY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>academy.fintegrita.com</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-white/35 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                >
                  <a
                    href={buildWhatsAppUrl(
                      'Halo FINTEGRITA, saya ingin informasi program kelas koding dan kemitraan Fintegrita Academy.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Tanya Program &amp; Jadwal
                  </a>
                </Button>
              </div>
            </div>

            <div className="grid gap-3.5 lg:col-span-6">
              {ACADEMY_TRACKS.map((track) => (
                <div
                  key={track.title}
                  className="flex items-start gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm transition-colors hover:bg-white/15 sm:p-5"
                >
                  <TrackIcon name={track.iconName} />
                  <div className="min-w-0">
                    <span className="inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#FBCFE8]">
                      {track.badge}
                    </span>
                    <h3 className="mt-1.5 text-base font-bold text-white">
                      {track.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/80 sm:text-sm">
                      {track.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Highlight Showcase: Live Screenshots of FINCODE LMS */}
          <div className="relative mt-10 border-t border-white/15 pt-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#F9A8D4]">
                  Highlight Platform · coder.fintegrita.com
                </p>
                <h3 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                  Tampilan Langsung FINCODE — Little Coder Experience Class
                </h3>
              </div>
              <a
                href={FINCODE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
              >
                <span>Kunjungi coder.fintegrita.com</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {FINCODE_HIGHLIGHTS.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-white/20 bg-[#1B0A2B]/80 shadow-xl backdrop-blur-sm"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#250543] px-3.5 py-2 text-[11px] text-white/80">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                    </div>
                    <span className="rounded-full bg-[#BD1874] px-2.5 py-0.5 font-semibold text-white">
                      {item.badge}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="group relative block w-full overflow-hidden bg-white text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    aria-label={`Perbesar screenshot ${item.title}`}
                  >
                    <img
                      src={item.image}
                      alt={`Screenshot ${item.title} — FINCODE LMS`}
                      className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#250543]/85 px-3 py-1.5 text-xs font-semibold text-white shadow-md transition-colors group-hover:bg-[#BD1874]">
                      <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                      Perbesar Tampilan
                    </span>
                  </button>

                  <div className="p-4 sm:p-5">
                    <h4 className="text-base font-bold text-white">{item.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-white/80 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Dialog
        open={lightboxItem !== null}
        onOpenChange={(open) => {
          if (!open) setLightboxItem(null)
        }}
      >
        <DialogContent className="max-w-5xl border-border bg-card p-3 sm:p-5">
          {lightboxItem && (
            <>
              <DialogHeader className="pr-8">
                <DialogTitle className="text-lg font-bold text-foreground">
                  {lightboxItem.title}
                </DialogTitle>
                <DialogDescription className="text-xs text-muted-foreground sm:text-sm">
                  {lightboxItem.badge} — {lightboxItem.description}
                </DialogDescription>
              </DialogHeader>
              <div className="overflow-hidden rounded-xl border border-border bg-muted">
                <img
                  src={lightboxItem.image}
                  alt={`Tampilan penuh ${lightboxItem.title}`}
                  className="max-h-[75vh] w-full object-contain"
                />
              </div>
              <div className="flex justify-end pt-1">
                <Button asChild variant="brand" size="sm">
                  <a
                    href={FINCODE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Buka coder.fintegrita.com</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
