import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Download } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { siteSettings } from '../data/siteSettings';

export const DownloadCatalogPage: React.FC = () => {
  const [downloadStarted, setDownloadStarted] = useState(false);
  const handleDownload = () => { setDownloadStarted(true); const link = document.createElement('a'); link.href = siteSettings.catalogPdfUrl; link.download = 'VERALAQ_Premium_Lake_Katalog.pdf'; document.body.appendChild(link); link.click(); document.body.removeChild(link); };
  return (
    <div className="page-shell">
      <PageHero eyebrow="Dijital Ürün Kataloğu" title="VERALAQ Katalog" description="Kapak modelleri, renk koleksiyonu ve teknik içerikleri tek bir dijital katalogda inceleyin." />
      <section className="section-block"><div className="page-wrap"><div className="surface-card mx-auto max-w-3xl p-8 text-center sm:p-12"><div className="mx-auto flex h-16 w-16 items-center justify-center border border-[#BFB4A5] bg-[#F3EEE7]"><BookOpen className="h-7 w-7 text-[#8A6B40]" /></div><h2 className="mt-7 font-display text-4xl tracking-[-0.035em] text-[#29251F]">VERALAQ Premium Lake Ürün Kataloğu</h2><p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#70685E]">Model, renk ve teknik bilgileri yüksek çözünürlüklü PDF katalog içinde görüntüleyebilirsiniz.</p>{downloadStarted && <div className="mx-auto mt-6 flex max-w-xl items-center justify-center gap-2 border border-[#D8D0C4] bg-[#F3EEE7] p-4 text-[14px] font-bold uppercase tracking-[0.13em]"><CheckCircle2 className="h-4 w-4" /> İndirme başlatıldı.</div>}<button onClick={handleDownload} className="premium-button mt-8"><Download className="h-4 w-4" /> PDF Kataloğunu İndir</button></div></div></section>
    </div>
  );
};
