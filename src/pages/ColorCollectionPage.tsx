import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, Check } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { veralaqColors, colorDisclaimerText } from '../data/colors';
import { veralaqProducts } from '../data/products';
import { DoorRenderer } from '../components/DoorRenderer';
import { playSpraySound } from '../utils/spraySound';

export const ColorCollectionPage: React.FC = () => {
  const [activeColor, setActiveColor] = useState(veralaqColors[0]);
  const [displayedColor, setDisplayedColor] = useState(veralaqColors[0]);
  const [sprayColor, setSprayColor] = useState<(typeof veralaqColors)[number] | null>(null);
  const [selectedSampleModel, setSelectedSampleModel] = useState(veralaqProducts[0]);
  const selectedColorSectionRef = useRef<HTMLElement | null>(null);
  const [isSpraying, setIsSpraying] = useState(false);
  const sprayTimerRef = useRef<number | null>(null);
  const colorTimerRef = useRef<number | null>(null);
  const sprayRunRef = useRef(0);

  useEffect(() => () => {
    if (sprayTimerRef.current) window.clearTimeout(sprayTimerRef.current);
    if (colorTimerRef.current) window.clearTimeout(colorTimerRef.current);
  }, []);

  const handleColorSelect = (color: (typeof veralaqColors)[number]) => {
    if (sprayTimerRef.current) window.clearTimeout(sprayTimerRef.current);
    if (colorTimerRef.current) window.clearTimeout(colorTimerRef.current);

    const runId = ++sprayRunRef.current;
    setActiveColor(color);
    setSprayColor(color);
    setIsSpraying(true);
    playSpraySound();

    // The new color becomes the permanent base BEFORE the spray layer disappears.
    colorTimerRef.current = window.setTimeout(() => {
      if (sprayRunRef.current !== runId) return;
      setDisplayedColor(color);
    }, 880);

    sprayTimerRef.current = window.setTimeout(() => {
      if (sprayRunRef.current !== runId) return;
      setDisplayedColor(color);
      setIsSpraying(false);
      setSprayColor(null);
    }, 1020);

    window.requestAnimationFrame(() => {
      selectedColorSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleModelSelect = (model: (typeof veralaqProducts)[number]) => {
    if (sprayTimerRef.current) window.clearTimeout(sprayTimerRef.current);
    if (colorTimerRef.current) window.clearTimeout(colorTimerRef.current);
    ++sprayRunRef.current;
    setDisplayedColor(activeColor);
    setIsSpraying(false);
    setSprayColor(null);
    setSelectedSampleModel(model);
  };

  return (
    <div className="page-shell">
      <PageHero
        eyebrow="VERALAQ Premium Lake"
        title="VERALAQ Premium Lake Renk Koleksiyonu"
        description="20 özel VERALAQ rengini inceleyin. Renginizi seçtikten sonra tüm kapak modelleri üzerinde karşılaştırın."
      />

      {/* 1 — ÖNCE 20 RENK */}
      <section className="section-block bg-white">
        <div className="page-wrap">
          <div className="mb-10">
            <div className="section-kicker">Renk Tonları</div>
            <h2 className="section-title">VERALAQ Premium Lake Renk Koleksiyonu</h2>
            <p className="mt-4 max-w-3xl text-[15px] leading-7 text-[#655D54]">
              Önce renginizi seçin. Seçiminizin ardından sayfa otomatik olarak model üzerinde inceleme alanına geçer.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-5">
            {veralaqColors.map((color) => {
              const isActive = activeColor.id === color.id;
              return (
                <button
                  key={color.id}
                  type="button"
                  onClick={() => handleColorSelect(color)}
                  className={`group text-left border bg-[#FBF9F5] p-3 transition duration-200 ${
                    isActive
                      ? 'border-[#2B2722] shadow-[0_14px_30px_rgba(60,48,35,.09)]'
                      : 'border-[#D8D0C4] hover:-translate-y-0.5 hover:border-[#A99C8C]'
                  }`}
                  aria-pressed={isActive}
                  aria-label={`${color.displayName} rengini seç`}
                >
                  <div
                    className="relative aspect-[1.15/1] border border-black/10"
                    style={{ backgroundColor: color.colorHex }}
                  >
                    {isActive && (
                      <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center bg-white/90 shadow-sm">
                        <Check className="h-4 w-4 text-[#2B2722]" />
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-base font-bold uppercase tracking-[0.07em] text-[#2E2924] sm:text-[17px]">
                    {color.displayName}
                  </h3>
                  <div className="mt-1 text-[14px] font-bold uppercase tracking-[0.13em] text-[#857B70]">
                    VERALAQ Premium Lake
                  </div>
                  <div className="mt-4 border-t border-[#D8D0C4] pt-3 text-[14px] font-bold uppercase tracking-[0.17em] text-[#4D4640]">
                    Seç
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-10 flex items-start gap-4 border-l-4 border-[#A9824B] bg-[#FFFDF9] p-6 shadow-[0_10px_30px_rgba(70,55,35,.04)] md:p-7">
            <AlertCircle className="mt-0.5 h-6 w-6 shrink-0 text-[#8A6B40]" />
            <div>
              <div className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#8A6B40]">
                Önemli Renk Uyarısı
              </div>
              <p className="mt-2 text-[15px] font-semibold leading-7 text-[#403A34] md:text-base md:leading-8">
                {colorDisclaimerText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2 — SONRA SEÇİLEN RENK + 12 MODEL */}
      <section ref={selectedColorSectionRef} className="section-block scroll-mt-24 bg-[#F8F5EF]">
        <div className="page-wrap">
          <div className="mb-9">
            <div className="section-kicker">Model Üzerinde İncele</div>
            <h2 className="section-title">Seçilen Renk: {activeColor.displayName}</h2>
            <p className="mt-4 max-w-3xl text-[15px] leading-7 text-[#655D54]">
              Seçtiğiniz rengi aşağıdaki 12 VERALAQ kapak modelinden istediğiniz üzerinde inceleyebilirsiniz.
            </p>
          </div>

          <div className="grid overflow-hidden border border-[#D8D0C4] bg-white lg:grid-cols-[0.92fr_1.08fr]">
            <div className="bg-[#F2EDE5] p-7 sm:p-10">
              <div className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#6C645A]">
                Kapak Modeli Seç
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {veralaqProducts.map((model) => {
                  const isSelected = selectedSampleModel.id === model.id;
                  return (
                    <button
                      key={model.id}
                      type="button"
                      onClick={() => handleModelSelect(model)}
                      className={`border px-3 py-3 text-[14px] font-bold uppercase tracking-[0.12em] transition ${
                        isSelected
                          ? 'border-[#2B2722] bg-[#2B2722] text-white'
                          : 'border-[#CFC5B8] bg-white/70 text-[#625A50] hover:border-[#9E9284] hover:bg-white'
                      }`}
                      aria-pressed={isSelected}
                    >
                      {model.modelName}
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 border-t border-[#D3C9BC] pt-6">
                <div className="text-[14px] font-bold uppercase tracking-[0.18em] text-[#8A6B40]">
                  Seçilen Model
                </div>
                <div className="mt-2 font-display text-4xl tracking-[-0.03em] text-[#29251F]">
                  {selectedSampleModel.modelName}
                </div>
              </div>

              <Link
                to={`/modeller/${selectedSampleModel.slug}`}
                className="premium-button-outline mt-7"
              >
                {selectedSampleModel.modelName} Model Detayı
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="flex min-h-[580px] items-center justify-center bg-[#FBF9F5] p-5 sm:p-8">
              <div className="w-full max-w-md">
                <DoorRenderer
                  modelSlug={selectedSampleModel.slug}
                  colorHex={displayedColor.colorHex}
                  colorName={displayedColor.displayName}
                  aspectRatio="standard"
                  isSpraying={isSpraying}
                  sprayColorHex={sprayColor?.colorHex}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
