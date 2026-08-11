import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Youtube, Globe2, MapPin } from 'lucide-react';
import { VeralaqLogo } from './VeralaqLogo';
import { siteSettings } from '../data/siteSettings';

const SocialButton = ({ children }: { children: React.ReactNode }) => (
  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#8A673F] text-[#D4A05E] transition hover:bg-[#B78549] hover:text-black">
    {children}
  </span>
);

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#6D5538] bg-[linear-gradient(110deg,#101212_0%,#151717_55%,#0D0F0F_100%)] text-white">
      <div className="mx-auto max-w-[1500px] px-5 py-11 sm:px-7 lg:px-8">
        <div className="grid gap-9 lg:grid-cols-[1.15fr_.8fr_1fr_1fr_1fr_.75fr]">
          <div className="lg:border-r lg:border-[#343333] lg:pr-8">
            <VeralaqLogo size="md" />
            <p className="mt-4 max-w-xs text-[15px] leading-7 text-[#D0C8BE]">Estetik. Teknoloji. Dayanıklılık.<br />Türkiye’de ilk, dünyaya örnek.</p>
            <div className="mt-6 flex gap-2">
              <SocialButton><Instagram className="h-4 w-4" /></SocialButton>
              <SocialButton><Linkedin className="h-4 w-4" /></SocialButton>
              <SocialButton><Youtube className="h-4 w-4" /></SocialButton>
              <SocialButton><Globe2 className="h-4 w-4" /></SocialButton>
            </div>
          </div>

          <div className="lg:border-r lg:border-[#343333] lg:pr-7">
            <h3 className="text-[16px] font-semibold uppercase tracking-[0.075em] text-[#F0E9E0]">Hızlı Erişim</h3>
            <ul className="mt-4 space-y-2.5 text-[15px] leading-7 text-[#C9C1B8]">
              <li><Link className="hover:text-[#D1A061]" to="/">Ana Sayfa</Link></li>
              <li><Link className="hover:text-[#D1A061]" to="/modeller">Kapak Modelleri</Link></li>
              <li><Link className="hover:text-[#D1A061]" to="/renkler">Renk Koleksiyonu</Link></li>
              <li><Link className="hover:text-[#D1A061]" to="/ozellikler">Özellikler</Link></li>
              <li><Link className="hover:text-[#D1A061]" to="/vizyon">Vizyon</Link></li>
              <li><Link className="hover:text-[#D1A061]" to="/hakkimizda">Hakkımızda</Link></li>
              <li><Link className="hover:text-[#D1A061]" to="/iletisim">İletişim</Link></li>
            </ul>
          </div>

          {[
            ['Antalya Showroom', <>Akdeniz Sanayi Sitesi<br />5024. Sokak No: 56<br />Kepez / ANTALYA</>],
            ['Isparta Showroom', <>Sanayi Mah. 153. Cadde<br />3229. Sokak No: 54/3<br />Merkez / ISPARTA</>],
            ['Fabrika / Üretim Tesisi', <>{siteSettings.addressSummary}</>],
          ].map(([title, content]) => (
            <div key={String(title)} className="lg:border-r lg:border-[#343333] lg:pr-7">
              <h3 className="text-[16px] font-semibold uppercase tracking-[0.075em] text-[#F0E9E0]">{title}</h3>
              <div className="mt-4 flex gap-2 text-[15px] leading-7 text-[#C9C1B8]">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#C38E50]" />
                <p>{content}</p>
              </div>
            </div>
          ))}

          <div>
            <h3 className="text-[16px] font-semibold uppercase tracking-[0.075em] text-[#F0E9E0]">Bizi Takip Edin</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              <SocialButton><Instagram className="h-4 w-4" /></SocialButton>
              <SocialButton><Linkedin className="h-4 w-4" /></SocialButton>
              <SocialButton><Youtube className="h-4 w-4" /></SocialButton>
              <SocialButton><Globe2 className="h-4 w-4" /></SocialButton>
            </div>
          </div>
        </div>

        <div className="mt-9 flex flex-col gap-4 border-t border-[#313232] pt-5 text-[14px] uppercase tracking-[0.07em] text-[#AAA59E] md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} VERALAQ Premium Lake. Tüm hakları saklıdır.</span>
          <span className="flex flex-wrap gap-5"><span>KVKK</span><span>Çerez Politikası</span><span>Kullanım Koşulları</span></span>
        </div>
      </div>
    </footer>
  );
};
