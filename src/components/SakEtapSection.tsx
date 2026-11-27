import { useState } from 'react'
import { Check, FileSpreadsheet, ShieldCheck, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

type LedgerTab = 'buku-besar' | 'rekap-rat' | 'impor-excel'

const LEDGER_ROWS: Record<
  LedgerTab,
  {
    caption: string
    columns: [string, string, string, string]
    rows: [string, string, string, string][]
    footerNote: string
  }
> = {
  'buku-besar': {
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
  const [activeSheet, setActiveSheet] = useState<LedgerTab>('buku-besar')
  const sheet = LEDGER_ROWS[activeSheet]

  return (
    <section id="sak-etap" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="fintegrita-shadow overflow-hidden rounded-[28px] border border-[#BD1874]/20 bg-gradient-to-br from-[#FBF5FE] via-[#FDFBFE] to-[#FCEAF4] p-6 dark:border-[#DF2C8B]/25 dark:from-[#1D0930] dark:via-[#170726] dark:to-[#290B31] sm:p-10 lg:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Content */}
            <div className="min-w-0 lg:col-span-5">
              <Badge variant="soft" className="mb-4">
                <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
                Untuk Koperasi, UMKM &amp; Bendahara Sekolah
              </Badge>

              <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Pembukuan SAK ETAP &amp; laporan RAT tanpa ketik ulang
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Transaksi simpan pinjam, kasir POS QRIS, dan penerimaan SPP
                langsung membentuk jurnal serta buku besar yang rapi. Data Excel
                lama Anda tetap dapat dimigrasi secara bertahap dan tervalidasi.
              </p>

              <ul className="mt-6 space-y-3 text-sm font-medium text-foreground">
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#BD1874] dark:text-[#DF2C8B]"
                    aria-hidden="true"
                  />
                  <span>
                    Neraca, Laba Rugi, dan Rekap SHU mengikuti standar{' '}
                    <strong>SAK ETAP &amp; SAK EMKM</strong>
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#BD1874] dark:text-[#DF2C8B]"
                    aria-hidden="true"
                  />
                  <span>
                    Impor saldo simpanan, pinjaman, dan daftar anggota dari
                    spreadsheet Excel lama
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#BD1874] dark:text-[#DF2C8B]"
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

            {/* Right Interactive Spreadsheet / Ledger Card */}
            <div className="min-w-0 lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
                {/* Interactive Sheet Tabs */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/60 px-4 py-3">
                  <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Pilih contoh laporan akuntansi">
                    {(
                      [
                        { id: 'buku-besar', label: 'Buku Besar' },
                        { id: 'rekap-rat', label: 'Rekap RAT' },
                        { id: 'impor-excel', label: 'Impor Excel' },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={activeSheet === tab.id}
                        onClick={() => setActiveSheet(tab.id)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                          activeSheet === tab.id
                            ? 'bg-[#630C66] text-white shadow-sm dark:bg-[#BD1874]'
                            : 'bg-card text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-muted-foreground">
                    Simulasi Format
                  </span>
                </div>

                <div className="p-4 sm:p-5">
                  <p className="mb-3 text-xs font-medium text-muted-foreground">
                    {sheet.caption}
                  </p>

                  <div className="overflow-x-auto rounded-xl border border-border">
                    <table className="w-full min-w-[480px] border-collapse text-left text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-border bg-muted/50 text-xs font-bold text-foreground">
                          {sheet.columns.map((col, i) => (
                            <th
                              key={col}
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
                            <td className="px-3.5 py-3 font-mono text-xs font-semibold text-[#630C66] dark:text-[#F48BC1]">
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
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-emerald-600/20 bg-emerald-600/10 px-4 py-2.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    {sheet.footerNote}
                  </span>
                  <span>Standar SAK ETAP &amp; EMKM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
