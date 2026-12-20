import {
  Check,
  FileSpreadsheet,
  Globe,
  GraduationCap,
  Landmark,
  Receipt,
  ScanLine,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  CORE_FEATURES,
  ECOSYSTEM_MODULES,
  IMPLEMENTATION_STEPS,
  SERVICE_OPTIONS,
  type FeatureCardItem,
} from '@/data/fintegrita'

interface FeaturesAndModulesProps {
  onSelectService: (service: string) => void
}

function FeatureIcon({
  name,
  accent,
}: {
  name: FeatureCardItem['iconName']
  accent: FeatureCardItem['accent']
}) {
  const accentClasses: Record<FeatureCardItem['accent'], string> = {
    magenta: 'from-fintegrita-bright to-fintegrita-light',
    plum: 'from-fintegrita-dark to-fintegrita-mid',
    violet: 'from-fintegrita-mid to-fintegrita-violet',
    emerald: 'from-emerald-600 to-teal-500',
    amber: 'from-amber-500 to-orange-500',
    teal: 'from-teal-600 to-cyan-500',
  }

  const icons = {
    landmark: Landmark,
    'scan-line': ScanLine,
    globe: Globe,
    receipt: Receipt,
    'file-spreadsheet': FileSpreadsheet,
    'graduation-cap': GraduationCap,
  }
  const Icon = icons[name]

  return (
    <div
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${accentClasses[accent]} text-white shadow-sm`}
    >
      <Icon className="h-5 w-5" aria-hidden="true" />
    </div>
  )
}

export function FeaturesAndModules({
  onSelectService,
}: FeaturesAndModulesProps) {
  return (
    <>
      {/* 6 Core Features */}
      <section id="fitur" className="border-t border-border/60 bg-card py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Semua yang dibutuhkan koperasi dan lembaga dalam satu ekosistem
            </h2>
            <p className="text-pretty mt-3 text-base text-muted-foreground sm:text-lg">
              Mulai dari core transaksi simpan pinjam, portal informasi
              lembaga, hingga bimbingan teknis pembukuan.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_FEATURES.map((feature) => (
              <Card
                key={feature.title}
                className="transition-colors hover:border-fintegrita-bright/40"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <FeatureIcon name={feature.iconName} accent={feature.accent} />
                    <CardTitle className="text-balance text-lg leading-snug">
                      {feature.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Modules Directory */}
      <section id="modul" className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Satu arsitektur, {ECOSYSTEM_MODULES.length} modul siap pakai
            </h2>
            <p className="text-pretty mt-3 text-base text-muted-foreground sm:text-lg">
              Pilih modul sesuai kebutuhan awal lembaga, lalu kembangkan
              bertahap seiring pertumbuhan unit usaha.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ECOSYSTEM_MODULES.map((mod) => (
              <div
                key={mod}
                className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3.5 text-sm font-semibold text-foreground shadow-sm transition-colors hover:border-fintegrita-bright/40"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-fintegrita-bright/10 text-fintegrita-bright dark:bg-fintegrita-light/15 dark:text-fintegrita-soft">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>{mod}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Implementation Steps (edusaka.id #bergabung) */}
      <section id="bergabung" className="border-y border-border/60 bg-card py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Mulai implementasi dalam 4 langkah terukur
            </h2>
            <p className="text-pretty mt-3 text-base text-muted-foreground sm:text-lg">
              Dari pemetaan SOP pembukuan hingga seluruh pengurus dan operator
              siap mengoperasikan sistem bersama konsultan pendamping.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {IMPLEMENTATION_STEPS.map((item) => (
              <Card key={item.step} className="relative overflow-hidden p-6">
                <span className="inline-flex items-center rounded-full bg-fintegrita-bright/10 px-2.5 py-1 font-display text-sm font-bold tracking-wider text-fintegrita-bright dark:bg-fintegrita-light/15 dark:text-fintegrita-soft">
                  Langkah {item.step}
                </span>
                <h3 className="text-balance mt-3 text-lg font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="text-pretty mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Licensing Models */}
      <section id="lisensi" className="py-16 sm:py-24">
        <div className="mx-auto max-w-[980px] px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Pilih model implementasi yang sesuai untuk lembaga Anda
            </h2>
            <p className="text-pretty mt-3 text-base text-muted-foreground">
              Penyesuaian ruang lingkup mengikuti jumlah unit usaha, modul yang
              diaktifkan, dan kebutuhan kustomisasi SOP.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Card className="fintegrita-shadow relative flex min-w-0 flex-col justify-between border-2 border-fintegrita-bright p-6 sm:p-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="default">Paling Cepat Go-Live</Badge>
                  <span className="text-xs font-bold text-fintegrita-bright dark:text-fintegrita-soft">
                    3–7 Hari Kerja
                  </span>
                </div>
                <h3 className="mt-4 text-2xl font-extrabold text-foreground">
                  Paket Implementasi Standar
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Cocok untuk koperasi atau sekolah yang membutuhkan website
                  lembaga, portal wali murid, atau core simpan pinjam siap pakai
                  dengan domain resmi lembaga.
                </p>

                <ul className="mt-6 space-y-3 text-sm font-medium text-foreground">
                  {[
                    'Database terisolasi khusus untuk lembaga Anda',
                    'Konfigurasi domain resmi & sertifikat SSL',
                    'Migrasi data anggota atau siswa dari Excel',
                    'Sesi bimtek pengurus, bendahara & operator',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-fintegrita-bright dark:text-fintegrita-soft"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button asChild variant="brand" className="mt-8 w-full">
                <a
                  href="#kontak"
                  onClick={() => onSelectService(SERVICE_OPTIONS[3])}
                >
                  Konsultasi Paket Standar
                </a>
              </Button>
            </Card>

            <Card className="flex min-w-0 flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="secondary">Kepemilikan Penuh</Badge>
                  <span className="text-xs font-bold text-muted-foreground">
                    2–4 Minggu
                  </span>
                </div>
                <h3 className="mt-4 text-2xl font-extrabold text-foreground">
                  Custom Enterprise &amp; Multi-Unit
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Untuk lembaga dengan alur AD/ART khusus, integrasi kasir POS
                  multi-outlet, pembayaran QRIS dinamis, atau penggabungan portal
                  dan akuntansi kustom.
                </p>

                <ul className="mt-6 space-y-3 text-sm font-medium text-foreground">
                  {[
                    'Source & database 100% di infrastruktur klien',
                    'Rekayasa alur approval & skema bunga kustom',
                    'Integrasi payment gateway / QRIS dinamis & POS',
                    'Pendampingan tutup buku & kesiapan audit RAT',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-fintegrita-mid dark:text-fintegrita-soft"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button asChild variant="outline" className="mt-8 w-full">
                <a
                  href="#kontak"
                  onClick={() => onSelectService(SERVICE_OPTIONS[8])}
                >
                  Diskusikan Kebutuhan Kustom
                </a>
              </Button>
            </Card>
          </div>
        </div>
      </section>
    </>
  )
}
