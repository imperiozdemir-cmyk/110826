import React from 'react';
import { Link } from 'react-router-dom';
import { Store, PhoneCall } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { siteSettings } from '../data/siteSettings';

export const DealersPage: React.FC = () => (
  <div className="page-shell">
    <PageHero eyebrow="Satış Ağı" title="Yetkili Bayiler" description="VERALAQ Premium Lake satış noktaları ve bayi ağı bu bölümde güncel olarak yayınlanacaktır." />
    <section className="section-block"><div className="page-wrap"><div className="surface-card grid min-h-[420px] place-items-center p-10 text-center"><div className="max-w-xl"><div className="mx-auto flex h-16 w-16 items-center justify-center border border-[#BFB4A5] bg-[#F3EEE7]"><Store className="h-7 w-7 text-[#8A6B40]" /></div><h2 className="mt-7 font-display text-3xl tracking-[-0.03em] text-[#2B2722]">Yetkili satış noktaları yakında yayınlanacaktır.</h2><p className="mt-4 text-sm leading-7 text-[#70685E]">Bayi ve satış noktası bilgileri tamamlandıkça bu sayfa üzerinden yayınlanacaktır.</p><a href={`tel:${siteSettings.phone}`} className="premium-button mt-8"><PhoneCall className="h-4 w-4" /> {siteSettings.formattedPhone}</a></div></div></div></section>
  </div>
);
