import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Expand } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  PROJECT_GALLERY_CATEGORIES,
  PROJECT_GALLERY_ITEMS,
  SERVICE_OPTIONS,
  type ProjectGalleryCategory,
  type ProjectGalleryItem,
} from '@/data/fintegrita'

interface ProjectGallerySectionProps {
  onSelectService: (service: string) => void
}

export function ProjectGallerySection({
  onSelectService,
}: ProjectGallerySectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<ProjectGalleryCategory>('Semua')
  const [lightboxItem, setLightboxItem] = useState<ProjectGalleryItem | null>(
    null
  )

  const filteredItems =
    activeCategory === 'Semua'
      ? PROJECT_GALLERY_ITEMS
      : PROJECT_GALLERY_ITEMS.filter((item) => item.category === activeCategory)

  return (
    <section
      id="proyek"
      className="fintegrita-gallery-surface border-y border-border/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Produk &amp; galeri project aktif
            </h2>
            <p className="text-pretty mt-3 text-base text-muted-foreground sm:text-lg">
              Tangkapan layar sistem produksi yang telah dibangun FINTEGRITA
              untuk koperasi, sekolah, penyedia internet, dan program edukasi
              digital.
            </p>
          </div>

          <Button asChild variant="outline" size="sm" className="self-start lg:self-auto">
            <a href="#kontak">
              Diskusikan Project Baru
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </Button>
        </div>

        {/* Category Filters */}
        <div
          role="group"
          aria-label="Filter kategori produk dan project"
          className="mt-8 flex flex-wrap gap-2"
        >
          {PROJECT_GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category
            const count =
              category === 'Semua'
                ? PROJECT_GALLERY_ITEMS.length
                : PROJECT_GALLERY_ITEMS.filter(
                    (item) => item.category === category
                  ).length

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={isActive}
                className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-h-9 sm:text-sm ${
                  isActive
                    ? 'border-fintegrita-bright bg-fintegrita-bright text-white shadow-sm dark:border-fintegrita-light dark:bg-fintegrita-bright'
                    : 'border-border bg-background text-muted-foreground hover:border-fintegrita-bright/40 hover:text-foreground'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums leading-none ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        {/* Visual Project Grid */}
        <div
          className={`mt-8 grid gap-6 ${
            filteredItems.length === 2 || filteredItems.length === 4
              ? 'sm:grid-cols-2'
              : filteredItems.length === 1
                ? 'grid-cols-1'
                : 'sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {filteredItems.map((item, idx) => {
            const isHeroSpan = activeCategory === 'Semua' && idx === 0
            const isSingle = filteredItems.length === 1
            const isFeatured = isHeroSpan || isSingle

            return (
              <article
                key={item.id}
                className={`group flex overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition-colors hover:border-fintegrita-bright/45 ${
                  isHeroSpan
                    ? 'flex-col lg:col-span-2 lg:flex-row'
                    : isSingle
                      ? 'max-w-4xl flex-col lg:flex-row'
                      : 'flex-col'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`Perbesar gambar ${item.title} — ${item.client}`}
                  className={`relative block w-full overflow-hidden border-b border-border/70 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring ${
                    isFeatured
                      ? 'flex items-center justify-center bg-muted/60 p-4 lg:w-[62%] lg:shrink-0 lg:border-b-0 lg:border-r lg:p-5'
                      : 'aspect-[16/10] bg-muted'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.client}`}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    className={
                      isFeatured
                        ? 'aspect-[16/10] w-full rounded-xl object-cover object-top shadow-md transition-transform duration-300 group-hover:scale-[1.02]'
                        : 'h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]'
                    }
                  />
                  <span
                    className={`absolute inline-flex min-h-9 items-center gap-1.5 rounded-full bg-fintegrita-dark/90 px-3 py-1 text-xs font-semibold text-white shadow-md transition-colors group-hover:bg-fintegrita-bright ${
                      isFeatured ? 'bottom-6 left-6 lg:bottom-7 lg:left-7' : 'bottom-3 left-3'
                    }`}
                  >
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    Perbesar
                  </span>
                </button>

                <div
                  className={`flex flex-1 flex-col p-5 ${
                    isFeatured ? 'lg:justify-center lg:p-7' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className="truncate text-fintegrita-bright dark:text-fintegrita-soft">
                      {item.client}
                    </span>
                    <span className="shrink-0 text-muted-foreground">
                      {item.category}
                    </span>
                  </div>

                  <h3
                    className={`text-balance mt-2 font-bold leading-snug text-foreground ${
                      isFeatured ? 'text-lg sm:text-xl' : 'text-base'
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p
                    className={`text-pretty mt-1.5 text-sm leading-relaxed text-muted-foreground ${
                      isFeatured ? '' : 'flex-1'
                    }`}
                  >
                    {item.description}
                  </p>

                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex w-fit items-center gap-1 text-xs font-bold text-fintegrita-mid transition-colors hover:text-fintegrita-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:text-fintegrita-soft dark:hover:text-white"
                    >
                      <span>{item.liveLabel ?? 'Kunjungi Website'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {/* Lightbox Dialog */}
      <Dialog
        open={lightboxItem !== null}
        onOpenChange={(open) => {
          if (!open) setLightboxItem(null)
        }}
      >
        <DialogContent className="max-w-5xl border-border bg-card p-4 sm:p-6">
          {lightboxItem && (
            <>
              <DialogHeader className="pr-8">
                <DialogTitle className="text-lg font-bold text-foreground sm:text-xl">
                  {lightboxItem.title}
                </DialogTitle>
                <DialogDescription className="text-xs text-muted-foreground sm:text-sm">
                  {lightboxItem.client} · {lightboxItem.category} —{' '}
                  {lightboxItem.description}
                </DialogDescription>
              </DialogHeader>

              <div className="overflow-hidden rounded-xl border border-border bg-muted">
                <img
                  src={lightboxItem.image}
                  alt={`${lightboxItem.title} — ${lightboxItem.client}`}
                  width={lightboxItem.width}
                  height={lightboxItem.height}
                  className="max-h-[72vh] w-full object-contain"
                />
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2.5 pt-1">
                {lightboxItem.liveUrl && (
                  <Button asChild variant="outline" size="sm">
                    <a
                      href={lightboxItem.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>{lightboxItem.liveLabel ?? 'Kunjungi Website'}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </Button>
                )}
                <Button asChild variant="brand" size="sm">
                  <a
                    href="#kontak"
                    onClick={() => {
                      const targetService =
                        SERVICE_OPTIONS[lightboxItem.serviceIndex] ??
                        SERVICE_OPTIONS[0]
                      onSelectService(targetService)
                      setLightboxItem(null)
                    }}
                  >
                    <span>Diskusikan Project Serupa</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
