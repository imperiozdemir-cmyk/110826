import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Factory, ShieldCheck, Sparkles } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { veralaqFeatures } from '../data/features';
import { FeatureIcon } from '../components/FeatureIcon';

export const AboutPage: React.FC = () => {
  return (
    <div className="page-shell">
      <PageHero
        eyebrow="VERALAQ Premium Lake"
        title="Hakkımızda"
        description="VERALAQ; yüzey dayanımı, kontrollü üretim ve tasarım odaklı kapak koleksiyonunu tek bir premium lake yaklaşımında buluşturur."
      />

      <section className="section-block">
        <div className="page-wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <div className="section-kicker">Marka Yaklaşımı</div>
            <h2 className="section-title">Lakenin ötesinde, yüzeye odaklanan bir marka.</h2>
            <Link to="/modeller" className="premium-button mt-8">Kapak Modelleri <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="surface-card p-7 sm:p-10">
            <div className="space-y-5 text-sm leading-7 text-[#6B6359]">
              <p><strong className="text-[#29251F]">VERALAQ Premium Lake</strong>; mat yüzey dokusu, güçlü boya tutunması, yüksek yüzey dayanımı ve 20 özel renk seçeneğiyle standart lake kapaklardan ayrılır.</p>
              <p>Darbe, kimyasal, nem, ısı ve UV etkilerine karşı geliştirilmiş yüzey yaklaşımı; mutfak ve mobilya kapaklarında estetik ile dayanımı aynı noktada buluşturur.</p>
              <p>4.000 m² kapalı üretim alanı, 5 eksenli otomatik boya robotu ve planlı üretim altyapısıyla VERALAQ koleksiyonu kontrollü bir üretim sistemi içinde hazırlanır.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block bg-white">
        <div className="page-wrap">
          <div className="mb-10 max-w-2xl">
            <div className="section-kicker">Üstün Yüzey Teknolojisi</div>
            <h2 className="section-title">6 temel VERALAQ özelliği.</h2>
          </div>
          <div className="grid gap-px border border-[#D8D0C4] bg-[#D8D0C4] md:grid-cols-2 lg:grid-cols-3">
            {veralaqFeatures.map((feature) => (
              <article key={feature.id} className="bg-[#FBF9F5] p-7 sm:p-8">
                <FeatureIcon featureId={feature.id} className="h-14 w-14" />
                <h3 className="mt-6 text-[15px] font-bold uppercase leading-6 tracking-[0.04em] text-[#2B2722]">{feature.title}</h3>
                <p className="mt-3 text-xs leading-6 text-[#746C62]">{feature.fullDesc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="page-wrap grid gap-5 md:grid-cols-3">
          {[
            { icon: ShieldCheck, title: 'Yüzey Gücü', text: 'Premium lake yüzey yaklaşımı ve kontrollü performans.' },
            { icon: Factory, title: '4.000 m²', text: 'Kapalı üretim alanı ve yüksek kapasiteli üretim altyapısı.' },
            { icon: Sparkles, title: '20 Renk', text: 'VERALAQ Premium Lake renk koleksiyonu.' },
          ].map((item) => (
            <div key={item.title} className="surface-card p-7">
              <item.icon className="h-6 w-6 text-[#8D7049]" />
              <div className="mt-8 font-display text-3xl text-[#2B2722]">{item.title}</div>
              <p className="mt-2 text-xs leading-6 text-[#746C62]">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
