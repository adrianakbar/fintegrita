import { Check, ShieldCheck, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

type LedgerTab = 'buku-besar' | 'rekap-rat' | 'impor-excel'

const LEDGER_ROWS: Record<
  LedgerTab,
  {
    label: string
    caption: string
    columns: [string, string, string, string]
    rows: [string, string, string, string][]
    footerNote: string
  }
> = {
  'buku-besar': {
    label: 'Buku Besar',
    caption: 'Contoh format ikhtisar buku besar koperasi standar SAK ETAP',
    columns: ['Kode Akun', 'Pos Akun', 'Keterangan', 'Saldo (Rp)'],
    rows: [
      ['3-1001', 'Simpanan Pokok & Wajib', 'Rekap anggota aktif', '420.000.000'],
      ['1-1301', 'Piutang Pinjaman', 'Anuitas & flat berjalan', '315.000.000'],
      ['1-1102', 'Kas Kasir POS & QRIS', 'Rekonsiliasi shift harian', '48.500.000'],
      ['3-3001', 'SHU Tahun Berjalan', 'Siap lapor tutup buku', '64.200.000'],
    ],
    footerNote: 'Siap ekspor Neraca & Laba Rugi · TLS 1.3 / AES-256',
  },
  'rekap-rat': {
    label: 'Rekap RAT',
    caption: 'Format rekapitulasi Rapat Anggota Tahunan (RAT) otomatis',
    columns: ['Komponen RAT', 'Basis Hitung', 'Status', 'Nilai (Rp)'],
    rows: [
      ['Jasa Modal Anggota', 'Proporsional simpanan', 'Siap Audit', '25.680.000'],
      ['Jasa Usaha Anggota', 'Transaksi belanja & pinjam', 'Siap Audit', '19.260.000'],
      ['Dana Cadangan Koperasi', 'Alokasi AD/ART', 'Terkunci', '12.840.000'],
      ['Dana Pengurus & Sosial', 'Sesuai porsi RAT', 'Terjadwal', '6.420.000'],
    ],
    footerNote: 'Format laporan sesuai AD/ART lembaga & SAK ETAP',
  },
  'impor-excel': {
    label: 'Impor Excel',
    caption: 'Validasi migrasi spreadsheet Excel sebelum masuk ke sistem',
    columns: ['Sheet Excel', 'Validasi Data', 'Format', 'Kesiapan'],
    rows: [
      ['Daftar Anggota.xlsx', 'NIK, no. anggota & unit', 'XLSX / CSV', 'Tervalidasi'],
      ['Saldo Simpanan.xlsx', 'Pokok, wajib & sukarela', 'XLSX / CSV', 'Seimbang'],
      ['Baki Pinjaman.xlsx', 'Pokok, tenor & skema bunga', 'XLSX / CSV', 'Tervalidasi'],
      ['Master Tagihan SPP.xlsx', 'Siswa, kelas & rekening', 'XLSX / CSV', 'Siap Impor'],
    ],
    footerNote: 'Didampingi tim FINTEGRITA hingga data awal akurat',
  },
}

export function SakEtapSection() {
  return (
    <section
      id="sak-etap"
      className="fintegrita-section-tint border-y border-border/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Content */}
          <div className="min-w-0 lg:col-span-5">
            <h2 className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Pembukuan SAK ETAP &amp; laporan RAT tanpa ketik ulang
            </h2>

            <p className="text-pretty mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Dirancang khusus untuk koperasi, UMKM, dan bendahara sekolah:
              transaksi simpan pinjam, kasir POS QRIS, serta penerimaan SPP
              langsung membentuk jurnal dan buku besar rapi, termasuk migrasi
              bertahap dari file Excel lama Anda.
            </p>

            <ul className="mt-6 space-y-3 text-sm font-medium text-foreground">
              <li className="flex items-start gap-2.5">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-fintegrita-bright dark:text-fintegrita-soft"
                  aria-hidden="true"
                />
                <span>
                  Neraca, Laba Rugi, dan Rekap SHU mengikuti standar{' '}
                  <strong>SAK ETAP &amp; SAK EMKM</strong>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-fintegrita-bright dark:text-fintegrita-soft"
                  aria-hidden="true"
                />
                <span>
                  Impor saldo simpanan, pinjaman, dan daftar anggota dari
                  spreadsheet Excel lama
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-fintegrita-bright dark:text-fintegrita-soft"
                  aria-hidden="true"
                />
                <span>
                  Jejak audit permanen (<em>immutable audit trail</em>) untuk
                  mempermudah pemeriksaan pengawas
                </span>
              </li>
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild variant="brand">
                <a href="#kontak">
                  Konsultasi Format RAT &amp; Excel
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href="#demo">Lihat Contoh Sistem</a>
              </Button>
            </div>
          </div>

          {/* Right Interactive Spreadsheet / Ledger Surface (single elevated card) */}
          <div className="min-w-0 lg:col-span-7">
            <Tabs
              defaultValue="buku-besar"
              className="fintegrita-shadow overflow-hidden rounded-2xl border border-border bg-card"
            >
              <div className="flex flex-col gap-2 border-b border-border bg-muted/60 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                <TabsList
                  className="grid h-auto w-full grid-cols-3 gap-1 bg-transparent p-0 sm:flex sm:w-auto sm:flex-wrap sm:gap-1.5"
                  aria-label="Pilih contoh laporan akuntansi"
                >
                  {(Object.keys(LEDGER_ROWS) as LedgerTab[]).map((tabKey) => (
                    <TabsTrigger
                      key={tabKey}
                      value={tabKey}
                      className="min-h-11 whitespace-nowrap rounded-lg px-2 py-2 text-xs font-bold data-[state=active]:bg-fintegrita-mid data-[state=active]:text-white dark:data-[state=active]:bg-fintegrita-bright sm:min-h-9 sm:px-3.5 sm:py-1.5"
                    >
                      {LEDGER_ROWS[tabKey].label}
                    </TabsTrigger>
                  ))}
                </TabsList>
                <span className="hidden text-xs font-semibold text-muted-foreground sm:inline">
                  Simulasi Format
                </span>
              </div>

              {(Object.keys(LEDGER_ROWS) as LedgerTab[]).map((tabKey) => {
                const sheet = LEDGER_ROWS[tabKey]
                return (
                  <TabsContent key={tabKey} value={tabKey} className="mt-0">
                    <div className="p-4 sm:p-5">
                      <div className="relative overflow-x-auto border-y border-border">
                        <table className="w-full min-w-[480px] border-collapse text-left text-xs sm:text-sm">
                          <caption className="caption-top pb-3 text-left text-xs font-medium text-muted-foreground">
                            {sheet.caption}
                          </caption>
                          <thead>
                            <tr className="border-b border-border bg-muted/50 text-xs font-bold text-foreground">
                              {sheet.columns.map((col, i) => (
                                <th
                                  key={col}
                                  scope="col"
                                  className={`px-3.5 py-2.5 ${
                                    i === 3 ? 'text-right' : ''
                                  }`}
                                >
                                  {col}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-border/70">
                            {sheet.rows.map((row) => (
                              <tr
                                key={row[0]}
                                className="transition-colors hover:bg-accent/40"
                              >
                                <td className="px-3.5 py-3 font-mono text-xs font-semibold text-fintegrita-mid dark:text-fintegrita-soft">
                                  {row[0]}
                                </td>
                                <td className="px-3.5 py-3 font-semibold text-foreground">
                                  {row[1]}
                                </td>
                                <td className="px-3.5 py-3 text-muted-foreground">
                                  {row[2]}
                                </td>
                                <td className="px-3.5 py-3 text-right font-mono text-xs font-bold tabular-nums text-foreground">
                                  {row[3]}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <p className="mt-2 text-right text-xs font-medium text-muted-foreground sm:hidden">
                        Geser tabel ke samping untuk melihat semua kolom →
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-emerald-600/20 bg-emerald-600/10 px-4 py-2.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                      <span className="inline-flex items-center gap-1.5">
                        <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                        {sheet.footerNote}
                      </span>
                      <span>Standar SAK ETAP &amp; EMKM</span>
                    </div>
                  </TabsContent>
                )
              })}
            </Tabs>
          </div>
        </div>
      </div>
    </section>
  )
}
