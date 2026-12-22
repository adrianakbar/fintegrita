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
import {
  CORE_FEATURES,
  ECOSYSTEM_MODULES,
  type FeatureCardItem,
} from '@/data/fintegrita'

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

export function FeaturesAndModules() {
  return (
    <>
      {/* 6 Core Features */}
      <section id="fitur" className="fintegrita-features-surface border-t border-border/60 py-16 sm:py-24">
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
      <section id="modul" className="fintegrita-modules-surface border-t border-border/60 py-16 sm:py-24">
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
    </>
  )
}
