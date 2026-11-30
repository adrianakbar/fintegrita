import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Menu, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { FINCODE_URL, buildWhatsAppUrl } from '@/data/fintegrita'

interface NavLinkItem {
  label: string
  href: string
  external?: boolean
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Klien & Demo', href: '#demo' },
  { label: 'SAK ETAP', href: '#sak-etap' },
  { label: 'Fitur', href: '#fitur' },
  { label: 'Modul', href: '#modul' },
  { label: 'Lisensi', href: '#lisensi' },
  { label: 'Tim', href: '#tim' },
  { label: 'FAQ', href: '#faq' },
  { label: 'FINCODE', href: FINCODE_URL, external: true },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-4 sm:h-[74px] sm:px-6">
        <a
          href="#atas"
          className="flex items-center gap-2.5 rounded-xl py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="Beranda FINTEGRITA"
        >
          <img
            src="/images/logo-mark.png"
            alt=""
            width={40}
            height={40}
            className="h-9 w-9 object-contain sm:h-10 sm:w-10"
          />
          <div className="flex flex-col">
            <span className="font-display text-xl font-bold tracking-wide text-[#250543] dark:text-white leading-none">
              FINTEGRITA
            </span>
            <span className="hidden text-[11px] font-medium text-muted-foreground sm:block">
              Financial &amp; Institutional Systems
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Navigasi utama">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              {...(link.external
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring xl:px-3.5"
            >
              <span>{link.label}</span>
              {link.external && (
                <ArrowUpRight className="h-3.5 w-3.5 text-[#BD1874] dark:text-[#DF2C8B]" aria-hidden="true" />
              )}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="hidden sm:inline-flex"
          >
            <a href="#klien">Lihat Klien</a>
          </Button>

          <Button asChild variant="brand" size="sm" className="hidden md:inline-flex">
            <a href="#kontak">
              Jadwalkan Demo
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </Button>

          <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="lg:hidden"
                aria-label="Buka menu navigasi"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-sm p-6">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 font-display text-xl tracking-wide">
                  <img
                    src="/images/logo-mark.png"
                    alt=""
                    width={28}
                    height={28}
                    className="h-7 w-7 object-contain"
                  />
                  FINTEGRITA
                </DialogTitle>
              </DialogHeader>
              <nav className="mt-2 flex flex-col gap-1.5" aria-label="Navigasi mobile">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    {...(link.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    {link.label}
                    {link.external ? (
                      <ArrowUpRight className="h-4 w-4 text-[#BD1874] dark:text-[#DF2C8B]" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                    )}
                  </a>
                ))}
              </nav>
              <div className="mt-4 flex flex-col gap-2.5 border-t border-border pt-4">
                <Button
                  asChild
                  variant="brand"
                  onClick={() => setMobileOpen(false)}
                >
                  <a href="#kontak">Jadwalkan Demo</a>
                </Button>
                <Button asChild variant="whatsapp">
                  <a
                    href={buildWhatsAppUrl(
                      'Halo FINTEGRITA, saya ingin konsultasi pembuatan software / website lembaga.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Tanya via WhatsApp
                  </a>
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  )
}
