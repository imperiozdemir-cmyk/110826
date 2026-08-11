import React, { useEffect, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { veralaqProducts } from '../data/products';
import { veralaqColors, colorDisclaimerText } from '../data/colors';
import { DoorRenderer } from '../components/DoorRenderer';
import { playSpraySound } from '../utils/spraySound';
import { veralaqFeatures } from '../data/features';
import { FeatureIcon } from '../components/FeatureIcon';

export const ModelDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = veralaqProducts.find((p) => p.slug === slug) || veralaqProducts[0];
  const defaultColorObj = veralaqColors.find((c) => c.displayName === product.heroColor) || veralaqColors[0];
  const [selectedColor, setSelectedColor] = useState(defaultColorObj);
  const [selectedVariation, setSelectedVariation] = useState(product.variations[0] || null);
  const [isSpraying, setIsSpraying] = useState(false);
  const [sprayColor, setSprayColor] = useState<(typeof veralaqColors)[number] | null>(null);
  const sprayTimerRef = useRef<number | null>(null);
  const colorTimerRef = useRef<number | null>(null);
  const sprayRunRef = useRef(0);

  useEffect(() => () => {
    if (sprayTimerRef.current) window.clearTimeout(sprayTimerRef.current);
    if (colorTimerRef.current) window.clearTimeout(colorTimerRef.current);
  }, []);

  // Route değiştiğinde önceki modelin renk/animasyon state'i yeni modele taşınmasın.
  useEffect(() => {
    if (sprayTimerRef.current) window.clearTimeout(sprayTimerRef.current);
    if (colorTimerRef.current) window.clearTimeout(colorTimerRef.current);
    sprayRunRef.current += 1;
    setSelectedColor(defaultColorObj);
    setSelectedVariation(product.variations[0] || null);
    setIsSpraying(false);
    setSprayColor(null);
  }, [product.id]);

  const handleColorChange = (color: (typeof veralaqColors)[number]) => {
    if (selectedColor.id === color.id && !isSpraying) return;
    if (sprayTimerRef.current) window.clearTimeout(sprayTimerRef.current);
    if (colorTimerRef.current) window.clearTimeout(colorTimerRef.current);

    const runId = ++sprayRunRef.current;
    setSprayColor(color);
    setIsSpraying(true);
    playSpraySound();

    colorTimerRef.current = window.setTimeout(() => {
      if (sprayRunRef.current !== runId) return;
      setSelectedColor(color);
    }, 880);

    sprayTimerRef.current = window.setTimeout(() => {
      if (sprayRunRef.current !== runId) return;
      setSelectedColor(color);
      setIsSpraying(false);
      setSprayColor(null);
    }, 1020);
  };

  return (
    <div className="page-shell">
      <section className="border-b border-[#D8D0C4] bg-[#FBF9F5] py-7">
        <div className="page-wrap flex flex-wrap items-center justify-between gap-4">
          <div className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#81776B]">Kapak Modelleri / <span className="text-[#2A2621]">{product.modelName}</span></div>
          <Link to="/modeller" className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.16em] text-[#4E4740]"><ArrowLeft className="h-4 w-4" /> Tüm Modellere Dön</Link>
        </div>
      </section>

      <section className="section-block">
        <div className="page-wrap grid gap-8 lg:grid-cols-12">
          <div className="surface-soft lg:col-span-6 p-5 sm:p-7">
            <div className="mb-4 flex items-center justify-between border-b border-[#D8D0C4] pb-4">
              <span className="text-[13px] font-bold uppercase tracking-[0.2em] text-[#9A794C]">Model Görünümü</span>
              <span className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#625A50]">{selectedColor.displayName}</span>
            </div>
            <DoorRenderer modelSlug={product.slug} colorHex={selectedColor.colorHex} colorName={selectedColor.displayName} aspectRatio="standard" isSpraying={isSpraying} sprayColorHex={sprayColor?.colorHex} />
          </div>

          <div className="lg:col-span-6 lg:pl-5">
            <div className="text-[14px] font-bold uppercase tracking-[0.22em] text-[#9A794C]">Model</div>
            <h1 className="mt-3 font-display text-5xl tracking-[-0.04em] text-[#29251F] sm:text-6xl">{product.modelName}</h1>
            <p className="mt-5 text-sm leading-7 text-[#6D655B]">{product.fullDescription}</p>

            <div className="mt-9 border-t border-[#D8D0C4] pt-7">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <div className="text-[14px] font-bold uppercase tracking-[0.18em] text-[#9A794C]">Renk Seçimi</div>
                  <div className="mt-1 font-display text-2xl text-[#2A2621]">{veralaqColors.length} Renk</div>
                </div>
                <div className="font-display text-2xl text-[#2A2621]">{selectedColor.displayName}</div>
              </div>
              <div className="mt-5 grid grid-cols-5 gap-2 sm:grid-cols-10">
                {veralaqColors.map((color) => (
                  <button key={color.id} onClick={() => handleColorChange(color)} title={color.displayName} className={`relative aspect-square border transition ${selectedColor.id === color.id ? 'scale-105 border-2 border-[#29251F]' : 'border-[#CFC6BA] hover:border-[#8F8375]'}`} style={{ backgroundColor: color.colorHex }}>
                    {selectedColor.id === color.id && <Check className="absolute inset-0 m-auto h-4 w-4 text-[#2B2722]" />}
                  </button>
                ))}
              </div>
              <div className="mt-5 border-l-2 border-[#A9824B] bg-white/75 px-4 py-3 text-[14px] font-medium leading-6 text-[#5F574E]">{colorDisclaimerText}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block bg-white">
        <div className="page-wrap grid gap-8 lg:grid-cols-2">
          <div>
            <div className="section-kicker">Model Çeşitleri</div>
            <h2 className="section-title">Varyasyonlar</h2>
            <div className="mt-6 space-y-2">
              {product.variations.map((v) => (
                <button key={v.id} onClick={() => setSelectedVariation(v)} className={`flex w-full items-center justify-between border p-4 text-left transition ${selectedVariation?.id === v.id ? 'border-[#2A2621] bg-[#F3EEE7]' : 'border-[#D8D0C4] bg-white hover:bg-[#FBF9F5]'}`}>
                  <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#342F29]">{v.name}</span>
                  <span className="text-[14px] text-[#766E64]">{v.thickness || '0'}</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="section-kicker">Teknik Bilgi</div>
            <h2 className="section-title">Teknik Ölçüler & Üretim Sınırları</h2>
            <div className="mt-6 grid grid-cols-2 gap-px border border-[#D8D0C4] bg-[#D8D0C4]">
              {[
                ['Genişlik Sınırları', '0'], ['Yükseklik Sınırları', '0'], ['Kapak Kalınlıkları', '0'], ['Yüzey Kaplama', 'VERALAQ Premium Lake']
              ].map(([label, value]) => (
                <div key={label} className="bg-[#F8F5EF] p-5"><div className="text-[13px] font-bold uppercase tracking-[0.15em] text-[#857A6E]">{label}</div><div className="mt-2 text-sm font-bold text-[#302B26]">{value}</div></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-block bg-[#F3EEE7]">
        <div className="page-wrap">
          <div className="mb-9 max-w-2xl"><div className="section-kicker">VERALAQ Premium Lake</div><h2 className="section-title">6 temel yüzey özelliği.</h2></div>
          <div className="grid gap-px border border-[#D8D0C4] bg-[#D8D0C4] md:grid-cols-2 lg:grid-cols-3">
            {veralaqFeatures.map((feature) => <div key={feature.id} className="bg-white p-6"><FeatureIcon featureId={feature.id} className="h-12 w-12" /><div className="mt-5 text-[14px] font-bold uppercase leading-5 tracking-[0.05em] text-[#302B26]">{feature.shortDesc}</div></div>)}
          </div>
        </div>
      </section>
    </div>
  );
};
