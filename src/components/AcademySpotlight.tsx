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
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-fintegrita-dark/45 text-fintegrita-tint">
      <Icon className="h-5 w-5" aria-hidden="true" />
    </div>
  )
}

/** Spotlight section linking the main corporate site to Fintegrita Academy. */
export function AcademySpotlight() {
  const [lightboxItem, setLightboxItem] = useState<FincodeHighlightItem | null>(
    null
  )

  return (
    <section
      id="academy"
      className="fintegrita-ambient-soft border-t border-border/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-fintegrita-dark via-fintegrita-deep to-fintegrita-bright p-7 text-white shadow-2xl sm:p-10 lg:p-12">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-fintegrita-light/30 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-fintegrita-violet/25 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-fintegrita-dark/45 px-3.5 py-1.5 text-xs font-semibold text-white">
                <Sparkles className="h-3.5 w-3.5 text-fintegrita-tint" aria-hidden="true" />
                <span>Unit Edukasi · academy.fintegrita.com</span>
              </div>

              <h2 className="text-balance mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Fintegrita Academy: Kelas Koding &amp; Talenta Digital
              </h2>

              <p className="text-pretty mt-4 text-sm leading-relaxed text-white/90 sm:text-base">
                Program kelas koding FINTEGRITA kini hadir terpusat di{' '}
                <strong className="font-semibold text-white">Fintegrita Academy</strong>,
                termasuk modul interaktif{' '}
                <strong className="font-semibold text-white">Little Coder (FINCODE LMS)</strong>{' '}
                untuk anak usia dini, kelas pelajar &amp; mahasiswa, hingga
                program ekstrakurikuler sekolah mitra.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button
                  asChild
                  size="lg"
                  className="bg-white text-fintegrita-dark shadow-lg hover:bg-white/90"
                >
                  <a
                    href={ACADEMY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Kunjungi Fintegrita Academy</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white"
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

            <div className="divide-y divide-white/15 overflow-hidden rounded-2xl bg-white/[0.09] lg:col-span-6">
              {ACADEMY_TRACKS.map((track) => (
                <div
                  key={track.title}
                  className="flex items-start gap-4 p-4 transition-colors hover:bg-white/[0.06] sm:p-5"
                >
                  <TrackIcon name={track.iconName} />
                  <div className="min-w-0">
                    <span className="inline-block rounded-full bg-fintegrita-dark/60 px-2.5 py-0.5 text-xs font-semibold text-fintegrita-tint">
                      {track.badge}
                    </span>
                    <h3 className="mt-1.5 text-base font-bold text-white">
                      {track.title}
                    </h3>
                    <p className="text-pretty mt-1 text-xs leading-relaxed text-white/85 sm:text-sm">
                      {track.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Highlight Showcase: Live Screenshots of Little Coder / FINCODE LMS */}
          <div className="relative mt-10 border-t border-white/15 pt-8">
            <h3 className="text-balance text-xl font-bold text-white sm:text-2xl">
              Preview Kelas: Little Coder Experience (FINCODE LMS)
            </h3>

            <div className="mt-5 grid gap-6 md:grid-cols-2">
              {FINCODE_HIGHLIGHTS.map((item) => (
                <div key={item.id} className="flex flex-col">
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="group relative block w-full overflow-hidden rounded-2xl bg-fintegrita-frame text-left shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    aria-label={`Perbesar screenshot ${item.title}`}
                  >
                    <img
                      src={item.image}
                      alt={`Screenshot ${item.title} — FINCODE LMS`}
                      width={1024}
                      height={640}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-fintegrita-dark/90 px-3 py-1 text-xs font-semibold text-white">
                      {item.badge}
                    </span>
                    <span className="absolute bottom-3 left-3 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-fintegrita-dark/90 px-3.5 py-1.5 text-xs font-semibold text-white shadow-md transition-colors group-hover:bg-fintegrita-bright sm:min-h-9">
                      <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                      Perbesar Tampilan
                    </span>
                  </button>

                  <h4 className="text-balance mt-3.5 text-base font-bold text-white">
                    {item.title}
                  </h4>
                  <p className="text-pretty mt-1 text-xs leading-relaxed text-white/85 sm:text-sm">
                    {item.description}
                  </p>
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
                    href={ACADEMY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Kunjungi Fintegrita Academy</span>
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
