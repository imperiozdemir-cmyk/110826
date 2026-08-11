import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Building2,
  Menu,
  X,
  Store,
  MapPin,
  Palette,
  MessageCircle,
  ArrowRight,
} from 'lucide-react';
import { VeralaqLogo } from './VeralaqLogo';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Ana Sayfa' },
    { path: '/modeller', label: 'Kapak Modelleri' },
    { path: '/renkler', label: 'Renk Koleksiyonu' },
    { path: '/ozellikler', label: 'Özellikler' },
    { path: '/vizyon', label: 'Vizyon' },
    { path: '/hakkimizda', label: 'Hakkımızda' },
    { path: '/iletisim', label: 'İletişim' },
  ];

  const quickLinks = [
    { icon: Building2, title: 'Fabrika', sub: 'Üretim Tesisimiz', to: '/uretim-teknolojisi' },
    { icon: Store, title: 'Antalya Showroom', sub: 'Deneyim Noktamız', to: '/iletisim' },
    { icon: MapPin, title: 'Isparta Showroom', sub: 'Deneyim Noktamız', to: '/iletisim' },
    { icon: Palette, title: 'Kartela Talep Et', sub: 'Fiziksel Renk Kartelası', to: '/iletisim' },
    { icon: MessageCircle, title: 'Bize Ulaşın', sub: 'İletişime Geçin', to: '/iletisim' },
  ];

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <header className="sticky top-0 z-50 bg-[#0D0F0F] text-white shadow-[0_8px_28px_rgba(0,0,0,.20)]">
      <div className="border-b border-[#4D5154] bg-[#0C0E0E]">
        <div className="mx-auto flex h-[84px] max-w-[1500px] items-center justify-between gap-5 px-4 sm:px-6 lg:px-8">
          <Link to="/" className="shrink-0" aria-label="VERALAQ ana sayfa">
            <VeralaqLogo size="md" />
          </Link>

          <nav className="hidden flex-1 items-center justify-center gap-7 xl:flex">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative whitespace-nowrap py-3 text-[13px] font-semibold uppercase tracking-[0.075em] transition-colors ${
                  isActive(link.path) ? 'text-[#D3D6D8]' : 'text-[#F2EEE8] hover:text-[#D3D6D8]'
                }`}
              >
                {link.label}
                {isActive(link.path) && <span className="absolute inset-x-0 bottom-0 h-px bg-[#C7CBCD]" />}
              </Link>
            ))}
          </nav>

          <div className="hidden shrink-0 items-center gap-5 xl:flex">
            <Link
              to="/renkler"
              className="inline-flex items-center gap-4 border border-[#8E959A] px-5 py-3.5 text-[14px] font-semibold uppercase tracking-[0.09em] text-[#D6D9DB] transition hover:bg-[#C7CBCD] hover:text-black"
            >
              Konfigüratör <ArrowRight className="h-4 w-4" />
            </Link>
            <span className="text-[14px] font-semibold tracking-[0.13em] text-[#D7D1CA]">TR / EN</span>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="border border-[#6E7478] p-2.5 text-[#D8DCDE] xl:hidden"
            aria-label="Menü"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div className="border-b border-[#4E5356] bg-[linear-gradient(90deg,#171818_0%,#25282A_50%,#171818_100%)]">
        <div className="mx-auto grid max-w-[1500px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
          {quickLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                to={item.to}
                className="group flex min-h-[98px] items-center gap-5 border-b border-r border-[#454A4D] px-6 py-5 last:border-r-0 hover:bg-white/[0.04] lg:border-b-0 xl:px-8"
              >
                <Icon className="h-9 w-9 shrink-0 stroke-[1.45] text-[#C8CDD0]" />
                <span>
                  <span className="block text-[18px] font-semibold uppercase tracking-[0.045em] text-[#F5F0E9]">{item.title}</span>
                  <span className="mt-1.5 block text-[16px] leading-6 text-[#D2CAC0]">{item.sub}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#3F4447] bg-[#121414] px-5 pb-6 pt-3 xl:hidden">
          <div className="grid sm:grid-cols-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`border-b border-[#2C2D2D] py-3.5 text-[13px] font-semibold uppercase tracking-[0.09em] ${
                  isActive(link.path) ? 'text-[#D3D7DA]' : 'text-[#E7E1D9]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <Link
            to="/renkler"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-5 flex items-center justify-between border border-[#737A7F] px-4 py-3.5 text-[14px] font-semibold uppercase tracking-[0.09em] text-[#D7DBDD]"
          >
            Konfigüratör <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </header>
  );
};
