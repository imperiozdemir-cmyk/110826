import React from 'react';
import { Link } from 'react-router-dom';
import { Factory, Cpu, Layers, Clock, Download, ShieldCheck } from 'lucide-react';
import { PageHero } from '../components/PageHero';

export const ProductionTechPage: React.FC = () => {
  const items = [
    { icon: Factory, eyebrow: 'Tesis', title: '4.000 m² Kapalı Üretim Alanı', text: 'Üretim süreçlerinin kontrollü ve planlı biçimde yürütüldüğü entegre kapalı üretim alanı.' },
    { icon: Cpu, eyebrow: 'Robotik', title: '5 Eksenli Otomatik Boya Robotu', text: 'Kapak yüzeyi ve profil detaylarında kontrollü boya uygulamasını destekleyen robotik sistem.' },
    { icon: Layers, eyebrow: 'Otomasyon', title: 'Tam Otomatik Boya ve Zımpara Sistemleri', text: 'Yüzey hazırlığı ve boya süreçlerini aynı üretim standardında tutmaya yardımcı olan otomasyon altyapısı.' },
    { icon: ShieldCheck, eyebrow: 'Kapasite', title: '12.000 m²/ay Lake Üretim Kapasitesi', text: 'Yüksek hacimli projeler ve düzenli tedarik ihtiyaçları için planlı üretim kapasitesi.' },
    { icon: Clock, eyebrow: 'Teslimat', title: '20 İş Günü Teslim Süresi', text: 'Lake kapak siparişlerinde planlanan üretim ve teslim süresi.' },
  ];
  return (
    <div className="page-shell">
      <PageHero eyebrow="Tesis & Otomasyon" title="VERALAQ Üretim Gücü ve Teknolojisi" description="Premium Lake yüzey kalitesini destekleyen üretim alanı, otomasyon, robotik boya sistemi ve kapasite altyapısı." />
      <section className="section-block">
        <div className="page-wrap grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <article key={item.title} className={`surface-card p-8 ${index === 4 ? 'lg:col-span-2' : ''}`}>
              <item.icon className="h-7 w-7 text-[#8D7049]" />
              <div className="mt-9 text-[13px] font-bold uppercase tracking-[0.2em] text-[#9A794C]">{item.eyebrow}</div>
              <h2 className="mt-3 font-display text-3xl leading-tight tracking-[-0.03em] text-[#2B2722]">{item.title}</h2>
              <p className="mt-4 text-xs leading-6 text-[#71695F]">{item.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section-block bg-white"><div className="page-wrap flex flex-col justify-between gap-6 md:flex-row md:items-center"><div><div className="section-kicker">Dijital Katalog</div><h2 className="section-title">Tüm modeller ve teknik detaylar tek yerde.</h2></div><Link to="/katalog-indir" className="premium-button">Katalog İndir <Download className="h-4 w-4" /></Link></div></section>
    </div>
  );
};
