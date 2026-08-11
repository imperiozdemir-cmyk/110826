import React from 'react';
import { PageHero } from '../components/PageHero';
import { veralaqFeatures } from '../data/features';
import { FeatureIcon } from '../components/FeatureIcon';

export const FeaturesPage: React.FC = () => {
  return (
    <div className="page-shell">
      <PageHero
        eyebrow="VERALAQ Premium Lake"
        title={<><span className="block text-[#9A794C]">TÜRKİYE’DE İLK</span><span className="mt-3 block">VERALAQ Premium Lake Üstün Yüzey Teknolojisi</span></>}
        description="Standart lake kapakların çok ötesinde bir yüzey gücü; günlük kullanım koşullarına karşı geliştirilmiş altı temel VERALAQ özelliği."
      />
      <section className="section-block">
        <div className="page-wrap">
          <div className="mb-10"><div className="section-kicker">6 Temel Özellik</div><h2 className="section-title">Yüzey performansını oluşturan altı temel güç.</h2></div>
          <div className="grid gap-px border border-[#D8D0C4] bg-[#D8D0C4] md:grid-cols-2 lg:grid-cols-3">
            {veralaqFeatures.map((feature) => (
              <article key={feature.id} className="bg-white p-8 sm:p-9">
                <FeatureIcon featureId={feature.id} className="h-16 w-16" />
                <h3 className="mt-7 font-display text-2xl leading-tight tracking-[-0.025em] text-[#2A2621]">{feature.title}</h3>
                <p className="mt-4 text-xs leading-6 text-[#71695F]">{feature.fullDesc}</p>
                <div className="mt-7 border-t border-[#E0D8CE] pt-4 text-[13px] font-bold uppercase tracking-[0.16em] text-[#8A6B40]">{feature.shortDesc}</div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
