import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { AccentPreset } from '../data/brandData';

interface HeaderProps {
  brandName: string;
  accent: AccentPreset;
  onOpenContact: () => void;
}

const NAV_LINKS = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#pelajaran-umum', label: 'Tugas Umum' },
  { href: '#pelajaran-produktif', label: 'Dasar Kompetensi' },
  { href: '#ipas', label: 'Proyek IPAS' },
  { href: '#galeri', label: 'Galeri Karya' },
  { href: '#animasi', label: 'Animasi' },
];

export function Header({ brandName, accent, onOpenContact }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#fafafa]/95 backdrop-blur-sm border-b border-zinc-200">
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-[#7E22CE] via-[#3B82F6] to-[#9333EA] opacity-85"
      />
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
        <a
          href="#beranda"
          className="inline-flex items-center gap-3 font-display text-base sm:text-lg font-semibold tracking-tight text-zinc-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900 rounded-sm"
        >
          <span className="inline-flex items-center justify-center h-9 w-11 rounded-lg border border-blue-200/80 bg-white overflow-hidden shrink-0">
            <img
              src="./assets/aistudio/Untitled487_20261129155114_0aa828af.png"
              alt={`Logo ${brandName}`}
              className="h-full w-full object-contain scale-[1.45]"
            />
          </span>
          <span>{brandName}</span>
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-blue-700 decoration-[#2563EB] decoration-2 underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenContact}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold text-white bg-gradient-to-b from-[#A855F7] via-[#7E22CE] to-[#581C87] hover:from-[#B66CF9] hover:via-[#8B2CE0] hover:to-[#6B21A8] border border-purple-300/40 shadow-[inset_0_2px_6px_rgba(243,232,255,0.55),0_4px_14px_-2px_rgba(126,34,206,0.35)] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700"
          >
            Diskusi Proyek
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-zinc-200 text-zinc-800 hover:bg-zinc-100 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-zinc-200 bg-white px-6 py-5 space-y-3">
          <nav aria-label="Navigasi seluler" className="flex flex-col space-y-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 text-sm font-medium text-zinc-700 hover:text-zinc-950 border-b border-zinc-100 last:border-b-0"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenContact();
            }}
            style={{ backgroundColor: accent.hex }}
            className="w-full py-3 px-5 text-sm font-medium text-white rounded-lg cursor-pointer"
          >
            Diskusi Proyek
          </button>
        </div>
      )}
    </header>
  );
}
