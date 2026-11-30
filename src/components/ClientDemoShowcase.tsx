import { useState } from 'react'
import {
  ArrowRight,
  Expand,
  Monitor,
  Smartphone,
  Tablet,
} from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { CLIENT_SHOWCASE_TABS, type ClientShowcaseTab } from '@/data/fintegrita'

interface ClientDemoShowcaseProps {
  activeTab: string
  onTabChange: (tabId: string) => void
}

export function ClientDemoShowcase({
  activeTab,
  onTabChange,
}: ClientDemoShowcaseProps) {
  const [lightboxItem, setLightboxItem] = useState<{
    title: string
    subtitle: string
    image: string
  } | null>(null)

  const currentTab: ClientShowcaseTab =
    CLIENT_SHOWCASE_TABS.find((t) => t.id === activeTab) ??
    CLIENT_SHOWCASE_TABS[0]

  return (
    <section
      id="demo"
      className="border-b border-border/60 bg-card py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Lihat sistem nyata yang sudah berjalan di klien
            </h2>
            <p className="text-pretty mt-3 text-base text-muted-foreground sm:text-lg">
              Pilih modul dari implementasi resmi{' '}
              <strong className="font-semibold text-foreground">
                Web Koperasi Sekolah Ar-Roudhoh
              </strong>{' '}
              dan{' '}
              <strong className="font-semibold text-foreground">
                Strawberry Preschool &amp; Daycare
              </strong>{' '}
              yang siap diakses melalui desktop, tablet, maupun ponsel.
            </p>
          </div>

          {/* Device Compatibility Pill Strip */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-foreground">
              <Monitor className="h-3.5 w-3.5 text-fintegrita-bright dark:text-fintegrita-light" aria-hidden="true" />
              Desktop
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-foreground">
              <Tablet className="h-3.5 w-3.5 text-fintegrita-mid dark:text-fintegrita-light" aria-hidden="true" />
              Tablet
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-foreground">
              <Smartphone className="h-3.5 w-3.5 text-fintegrita-bright dark:text-fintegrita-light" aria-hidden="true" />
              Smartphone
            </span>
          </div>
        </div>

        <Tabs
          value={activeTab}
          onValueChange={onTabChange}
          className="mt-10 grid items-start gap-6 lg:grid-cols-12 lg:gap-8"
        >
          {/* Left Role & Client Switcher (horizontal compact strip on mobile) */}
          <TabsList className="flex h-auto w-full min-w-0 flex-row items-stretch justify-start gap-2 overflow-x-auto rounded-2xl bg-muted/70 p-2 lg:col-span-4 lg:flex-col lg:overflow-visible">
            {CLIENT_SHOWCASE_TABS.map((item) => {
              const isSelected = item.id === activeTab
              return (
                <TabsTrigger
                  key={item.id}
                  value={item.id}
                  className={`flex min-w-[230px] shrink-0 flex-col items-start gap-1 whitespace-normal rounded-xl border px-4 py-3 text-left transition-colors lg:w-full lg:min-w-0 lg:py-3.5 ${
                    isSelected
                      ? 'border-fintegrita-bright/40 bg-card text-foreground shadow-sm'
                      : 'border-transparent bg-transparent text-muted-foreground hover:bg-card/60 hover:text-foreground'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-fintegrita-bright dark:text-fintegrita-light">
                      {item.client}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-fintegrita-bright/10 px-2 py-0.5 text-[11px] font-semibold text-[#9E1260] dark:text-[#F48BC1]">
                      <Smartphone className="h-3 w-3" aria-hidden="true" />
                      Desktop + HP
                    </span>
                  </div>
                  <span className="text-sm font-bold text-foreground">
                    {item.label}
                  </span>
                  <span className="text-xs font-normal text-muted-foreground">
                    {item.roleLabel}
                  </span>
                </TabsTrigger>
              )
            })}
          </TabsList>

          {/* Right Stage: Desktop Browser + Overlapping Smartphone Component */}
          <div className="min-w-0 lg:col-span-8">
            {CLIENT_SHOWCASE_TABS.map((item) => (
              <TabsContent key={item.id} value={item.id} className="mt-0">
                <div className="fintegrita-shadow relative rounded-3xl border border-border bg-background p-4 pb-6 sm:p-6 sm:pb-10">
                  <div className="relative">
                    {/* Browser Frame */}
                    <div className="overflow-hidden rounded-2xl border border-border bg-[#1B0A2B]">
                      <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#250543] px-3.5 py-2.5 text-xs text-white/90 sm:gap-3 sm:px-4">
                        <span className="truncate font-semibold">
                          {item.client} · {item.roleLabel}
                        </span>
                        <Badge className="shrink-0 bg-fintegrita-bright text-white hover:bg-fintegrita-bright">
                          Produksi
                        </Badge>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setLightboxItem({
                            title: item.title,
                            subtitle: `${item.client} · ${item.roleLabel}`,
                            image: item.desktopImage,
                          })
                        }
                        className="group relative block w-full overflow-hidden bg-white text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        aria-label={`Perbesar tampilan desktop ${item.title}`}
                      >
                        <img
                          src={item.desktopImage}
                          alt={`Screenshot ${item.title}`}
                          width={1600}
                          height={1000}
                          loading="lazy"
                          className="aspect-[16/10] w-full object-cover object-top"
                        />
                        <span className="absolute bottom-3 left-3 inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[#250543]/90 px-3.5 py-1.5 text-xs font-semibold text-white shadow-md transition-colors group-hover:bg-fintegrita-bright">
                          <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                          Klik untuk zoom
                        </span>
                      </button>
                    </div>

                    {/* Overlapping Real Smartphone Screenshot on EVERY tab */}
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxItem({
                          title: `${item.title} (Tampilan HP)`,
                          subtitle: `${item.client} · Tampilan Smartphone`,
                          image: item.mobileImage,
                        })
                      }
                      className="mx-auto mt-5 block w-52 overflow-hidden rounded-[30px] border-[6px] border-[#250543] bg-white shadow-2xl ring-2 ring-fintegrita-bright/40 transition-transform hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:absolute sm:-bottom-5 sm:right-4 sm:mx-0 sm:mt-0 sm:w-52 md:w-56"
                      aria-label={`Perbesar tampilan HP ${item.title}`}
                    >
                      <div className="flex items-center justify-between bg-[#250543] px-3.5 py-1.5 text-[11px] font-semibold text-white/90">
                        <span>Mobile</span>
                        <span className="h-1.5 w-10 rounded-full bg-white/30" aria-hidden="true" />
                        <span>100%</span>
                      </div>
                      <img
                        src={item.mobileImage}
                        alt={`Tampilan mobile ${item.title}`}
                        width={540}
                        height={960}
                        loading="lazy"
                        className="aspect-[9/16] w-full object-cover object-top"
                      />
                    </button>
                  </div>
                </div>
              </TabsContent>
            ))}

            {/* Quick gallery strip for extra Koperasi Ar-Roudhoh screens + CTA */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-background/70 px-5 py-4">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-muted-foreground">
                <span>Layar Ar-Roudhoh lainnya:</span>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxItem({
                      title: 'E-Katalog Produk Koperasi Ar-Roudhoh',
                      subtitle: 'Koperasi Sekolah Ar-Roudhoh · Katalog Sembako & Keranjang',
                      image: '/images/clients/arroudhoh-anggota-katalog.webp',
                    })
                  }
                  className="min-h-10 rounded-full border border-border bg-card px-3.5 py-2 font-semibold text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  E-Katalog Anggota
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxItem({
                      title: 'Log Aktivitas Audit Trail Koperasi Ar-Roudhoh',
                      subtitle: 'Koperasi Sekolah Ar-Roudhoh · Immutable Activity Log',
                      image: '/images/clients/arroudhoh-admin-log.webp',
                    })
                  }
                  className="min-h-10 rounded-full border border-border bg-card px-3.5 py-2 font-semibold text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Audit Log Admin
                </button>
              </div>

              <Button asChild variant="brand" size="sm">
                <a href="#kontak">
                  Minta Demo Live {currentTab.client}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </Tabs>
      </div>

      <Dialog
        open={Boolean(lightboxItem)}
        onOpenChange={(open) => {
          if (!open) setLightboxItem(null)
        }}
      >
        <DialogContent className="max-w-5xl p-4 sm:p-6">
          {lightboxItem && (
            <>
              <DialogHeader>
                <DialogTitle>{lightboxItem.title}</DialogTitle>
                <DialogDescription>{lightboxItem.subtitle}</DialogDescription>
              </DialogHeader>
              <div className="overflow-hidden rounded-xl border border-border bg-muted">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  className="max-h-[78vh] w-full object-contain"
                />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
