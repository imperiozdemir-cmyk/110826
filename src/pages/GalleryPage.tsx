import React from 'react';
import { Factory, Bot, Gauge } from 'lucide-react';
import { PageHero } from '../components/PageHero';

export const GalleryPage: React.FC = () => (
  <div className="page-shell">
    <PageHero
      eyebrow="VERALAQ Premium Lake"
      title="VERALAQ Vizyon"
      description="Üretim gücümüzü, teknolojimizi ve kalite anlayışımızı yakından keşfedin."
    />

    <section className="section-block pt-4 md:pt-6">
      <div className="page-wrap">
        <div className="mx-auto max-w-5xl">
          <div className="overflow-hidden border border-[#D8D0C4] bg-[#F2EDE5] shadow-[0_28px_70px_rgba(61,51,39,0.12)]">
            <div className="relative bg-black">
              <div className="relative mx-auto aspect-[9/16] max-h-[82vh] w-full max-w-[470px] bg-black">
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src="https://www.youtube.com/embed/oprf1t9yHoU?rel=0&playsinline=1"
                  title="VERALAQ Premium Lake fabrika tanıtım filmi"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>

            <div className="grid gap-6 border-t border-[#D8D0C4] bg-[#FBF9F5] px-6 py-7 md:grid-cols-[1.35fr_1fr] md:px-9 md:py-9">
              <div>
                <div className="text-[14px] font-bold uppercase tracking-[0.2em] text-[#9A7443]">
                  Fabrika Tanıtım Filmi
                </div>
                <h2 className="mt-3 font-display text-3xl leading-tight tracking-[-0.035em] text-[#2B2722] md:text-4xl">
                  VERALAQ üretim gücünü yakından görün.
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-[#6A6259]">
                  Premium Lake üretim sürecimizi, otomasyon altyapımızı ve yüzey kalitesine verdiğimiz önemi tek filmde keşfedin.
                </p>
              </div>

              <div className="grid gap-3 self-center">
                <div className="flex items-center gap-4 border border-[#DDD4C8] bg-white px-4 py-3">
                  <Factory className="h-5 w-5 shrink-0 text-[#9A7443]" />
                  <div>
                    <div className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#8A8177]">Üretim Alanı</div>
                    <div className="mt-0.5 text-sm font-semibold text-[#332E29]">4.000 m² Kapalı Tesis</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 border border-[#DDD4C8] bg-white px-4 py-3">
                  <Bot className="h-5 w-5 shrink-0 text-[#9A7443]" />
                  <div>
                    <div className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#8A8177]">Otomasyon</div>
                    <div className="mt-0.5 text-sm font-semibold text-[#332E29]">5 Eksenli Otomatik Boya Robotu</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 border border-[#DDD4C8] bg-white px-4 py-3">
                  <Gauge className="h-5 w-5 shrink-0 text-[#9A7443]" />
                  <div>
                    <div className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#8A8177]">Lake Kapasitesi</div>
                    <div className="mt-0.5 text-sm font-semibold text-[#332E29]">12.000 m² / Ay</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-6 text-[#81776D]">
            Tanıtım filmi YouTube üzerinden doğrudan VERALAQ Vizyon sayfasında oynatılır.
          </p>
        </div>
      </div>
    </section>
  </div>
);
