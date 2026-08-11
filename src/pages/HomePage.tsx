import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Building2,
  CalendarDays,
  Factory,
  Palette,
  Trophy,
} from 'lucide-react';
import { veralaqProducts } from '../data/products';
import { veralaqFeatures } from '../data/features';
import { FeatureIcon } from '../components/FeatureIcon';

const modelOrder = [
  'damlatas', 'silyon', 'kemer', 'phaselis', 'yesemek', 'agora',
  'duz', 'tarama', 'adrasan', 'demre', 'termessos', 'u-kulp',
];

const modelImageMap: Record<string, string> = {
  damlatas: '/assets/models/damlatas/DAMLATAS.png',
  silyon: '/assets/models/silyon/SILYON.png',
  kemer: '/assets/models/kemer/KEMER-IBIZA.png',
  phaselis: '/assets/models/phaselis/PHASELIS.png',
  yesemek: '/assets/models/yesemek/YESEMEK.png',
  agora: '/assets/models/agora/AGORA.png',
  duz: '/assets/models/duz/DUZ.png',
  tarama: '/assets/models/tarama/TARAMA.png',
  adrasan: '/assets/models/adrasan/ADRASAN.png',
  demre: '/assets/models/demre/DEMRE.png',
  termessos: '/assets/models/termessos/TERMESSOS.png',
  'u-kulp': '/assets/models/u-kulp/U-KULP.png',
};

const modelCopy: Record<string, string> = {
  damlatas: 'Katmanlı çerçeve detaylarıyla klasik çizgiyi güçlü ve dengeli bir yüzeyle buluşturur.',
  silyon: 'Geniş yüzey oranı ve güçlü merkez paneliyle zamansız ve dengeli bir kapak karakteri sunar.',
  kemer: 'Kemer formunun zarif geçişlerini premium lake yüzey algısıyla bir araya getirir.',
  phaselis: 'Klasik formu rafine detaylarla yorumlayan dengeli ve seçkin bir kapak modelidir.',
  yesemek: 'Temiz geometrisi ve sade çizgileriyle modern mobilya tasarımlarına uyum sağlar.',
  agora: 'Dikey ritmi ve çizgisel yapısıyla mekâna güçlü, mimari bir karakter kazandırır.',
  duz: 'Saf yüzey ve yalın çizgilerle çağdaş tasarımların temelini oluşturan sade model.',
  tarama: 'Ritmik yüzey yapısıyla ışığı ve gölgeyi kontrollü biçimde yüzeye taşır.',
  adrasan: 'Yumuşak kemer geçişi ve dengeli oranlarıyla rafine bir klasik yorum sunar.',
  demre: 'Tam boy dikey olukların ritmiyle güçlü, modern ve mimari bir yüzey etkisi oluşturur.',
  termessos: 'Kademeli çerçeve yapısıyla klasik detayları hacimli ve güçlü bir ifadeye taşır.',
  'u-kulp': 'Entegre kulp yaklaşımıyla sade kullanım ve modern görünümü aynı formda buluşturur.',
};

const featureOrder = [
  'darbe-direnci',
  'kimyasal-dayanim',
  'isi-dayanimi',
  'nem-dayanimi',
  'antibakteriyel',
  'uv-dayanimi',
];

export const HomePage: React.FC = () => {
  const showcaseModels = useMemo(
    () => modelOrder
      .map((slug) => veralaqProducts.find((product) => product.slug === slug))
      .filter((product): product is (typeof veralaqProducts)[number] => Boolean(product)),
    [],
  );
  const orderedFeatures = featureOrder
    .map((id) => veralaqFeatures.find((feature) => feature.id === id))
    .filter((feature): feature is (typeof veralaqFeatures)[number] => Boolean(feature));

  const [selectedModelIndex, setSelectedModelIndex] = useState(0);
  const selectedModel = showcaseModels[selectedModelIndex] ?? showcaseModels[0];
  const nextModel = () => setSelectedModelIndex((current) => (current + 1) % showcaseModels.length);
  const previousModel = () => setSelectedModelIndex((current) => (current - 1 + showcaseModels.length) % showcaseModels.length);

  return (
    <div className="bg-[#EFEAE2] text-[#181716]">
      {/* HERO */}
      <section className="grid min-h-[590px] overflow-hidden border-b border-[#9B7A55] bg-[#181919] lg:grid-cols-[44%_56%]">
        <div className="relative flex items-center overflow-hidden bg-[radial-gradient(circle_at_22%_20%,#373532_0%,#242423_46%,#171818_100%)] px-7 py-14 sm:px-12 lg:px-14 xl:px-16">
          <div className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-[#C6C5C0]/45 to-transparent" />
          <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(118deg,transparent_0%,rgba(210,210,205,.07)_44%,transparent_45%),radial-gradient(circle_at_16%_18%,rgba(255,255,255,.08),transparent_35%)]" />
          <div className="relative z-10 max-w-[690px] text-white">
            <div className="mb-5 flex items-center gap-4 text-[15px] font-semibold uppercase tracking-[0.25em] text-[#C8A06D]">
              <span className="h-px w-10 bg-[#B9B8B2]" /> VERALAQ Premium Lake
            </div>
            <h1 className="font-display leading-[0.88] tracking-[-0.055em] text-[#F4F1EC]">
              <span className="block text-[clamp(4.8rem,8.2vw,8.4rem)]">TÜRKİYE’DE</span>
              <span className="block text-[clamp(4.8rem,8.2vw,8.4rem)]">İLK</span>
              <span className="mt-5 block max-w-[650px] text-[clamp(2.55rem,4.2vw,4.7rem)] leading-[0.98] tracking-[-0.04em] text-[#D8D1C8]">Lakenin ötesinde bir yüzey deneyimi.</span>
            </h1>
            <p className="mt-7 max-w-xl text-[18px] leading-8 text-[#E7E0D7]">
              Estetik ve mühendisliği buluşturan ileri teknoloji lake kapak sistemleriyle yaşam alanlarınıza değer katar. Üstün yüzey kalitesi, zamansız tasarım anlayışı, yüksek yüzey dayanımı ve üstün özellikleri ile yaşam alanlarınıza değer, projelere ise güçlü bir prestij kazandırır.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                to="/renkler"
                className="inline-flex items-center gap-5 border border-[#C8B598] bg-[#C59A68] px-7 py-4 text-[14px] font-bold uppercase tracking-[0.075em] text-[#171513] shadow-[0_12px_30px_rgba(0,0,0,.14)] transition hover:bg-[#D5AF7F]"
              >
                Koleksiyonu Keşfet <ArrowRight className="h-4 w-4" />
              </Link>

              <div className="italian-paint-badge">
                <span className="italian-flag" aria-hidden="true"><i /><i /><i /></span>
                <span className="italian-paint-title">İthal İtalyan Boya</span>
                <span className="italian-paint-sub">Premium yüzey teknolojisi</span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative min-h-[510px] overflow-hidden bg-[#26231F] lg:min-h-[590px]">
          <img
            src="/assets/hero/veralaq-hero-master.jpeg"
            alt="VERALAQ Premium Lake kapak yüzey detayı"
            className="absolute inset-0 h-full w-full object-cover object-[50%_54%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#181919]/45 via-transparent to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#171818]/35 to-transparent" />
        </div>
      </section>

      {/* PERFORMANS / ÜRETİM ŞERİDİ */}
      <section className="border-b border-[#8F693E] bg-[linear-gradient(95deg,#121414_0%,#1D1C19_50%,#111313_100%)] text-white">
        <div className="mx-auto grid max-w-[1500px] grid-cols-1 divide-y divide-[#4A4034] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-5">
          {[
            { icon: Factory, value: '12.000 m² / AY', label: 'Lake Üretim Kapasitesi' },
            { icon: Building2, value: '4.000 m²', label: 'Üretim Tesisi Alanı' },
            { icon: CalendarDays, value: '20 İŞ GÜNÜ', label: 'Lake Teslim Süresi' },
            { icon: Bot, value: '5 EKSENLİ', label: 'Otomatik Boya Robotu' },
            { icon: Trophy, value: 'PRESTİJ & ZAMANSIZLIK', label: 'Kalıcı Değer, Güçlü Tasarım' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.value} className="flex min-h-[108px] items-center gap-4 px-6 py-5">
                <Icon className="h-9 w-9 shrink-0 stroke-[1.35] text-[#C58D4D]" />
                <div>
                  <div className="text-[14px] font-semibold uppercase tracking-[0.05em] text-[#F1EAE2]">{item.value}</div>
                  <div className="mt-1 text-[14px] leading-5 text-[#C9C1B8]">{item.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ÜSTÜN ÖZELLİKLER */}
      <section className="super-features-section border-b text-white">
        <div className="relative z-10 mx-auto grid max-w-[1500px] lg:grid-cols-[1.2fr_repeat(6,1fr)]">
          <div className="border-b border-[#3F3931] px-8 py-9 lg:border-b-0 lg:border-r lg:px-10">
            <h2 className="metallic-heading font-display text-4xl uppercase tracking-[0.01em]">Üstün Özellikler</h2>
            <p className="mt-3 max-w-md text-[14px] leading-6 text-[#D2CBC2]">
              VERALAQ Premium Lake; güçlü yüzey performansı ve kontrollü üretim yaklaşımıyla yoğun kullanıma uygun premium bir yüzey deneyimi sunar.
            </p>
          </div>
          {orderedFeatures.map((feature) => (
            <div key={feature.id} className="super-feature-card flex min-h-[190px] flex-col items-center justify-center border-b border-r px-4 py-7 text-center lg:border-b-0">
              <FeatureIcon featureId={feature.id} tone="silver" className="h-12 w-12 object-contain" />
              <div className="mt-5 max-w-[165px] text-[14px] font-medium leading-6 text-[#ECE6DE]">{feature.shortDesc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* KAPAK MODELLERİ */}
      <section className="bg-[linear-gradient(110deg,#E9E1D6_0%,#F5F0E9_50%,#E5DACE_100%)] py-0">
        <div className="mx-auto grid max-w-[1500px] lg:grid-cols-[49%_51%]">
          <div className="model-stage relative flex min-h-[610px] items-center justify-center overflow-hidden border-r border-[#CDBFAF] p-8 sm:p-12">
            <div className="model-stage-marble" />
            <img
              key={selectedModel.slug}
              src={modelImageMap[selectedModel.slug]}
              alt={`VERALAQ ${selectedModel.modelName} kapak modeli`}
              className="relative z-10 max-h-[500px] w-full max-w-[420px] object-contain drop-shadow-[0_26px_34px_rgba(63,49,38,.24)]"
              style={{ filter: 'sepia(.10) saturate(.78) brightness(.93) contrast(1.06)' }}
            />
            <div className="absolute bottom-8 left-8 z-20 flex gap-2">
              <button type="button" onClick={previousModel} aria-label="Önceki model" className="flex h-12 w-12 items-center justify-center border border-[#7D6F5F] bg-[#F5F0E9]/90 text-[#1D1A17] transition hover:bg-[#171717] hover:text-white"><ArrowLeft className="h-5 w-5" /></button>
              <button type="button" onClick={nextModel} aria-label="Sonraki model" className="flex h-12 w-12 items-center justify-center border border-[#7D6F5F] bg-[#F5F0E9]/90 text-[#1D1A17] transition hover:bg-[#171717] hover:text-white"><ArrowRight className="h-5 w-5" /></button>
            </div>
          </div>

          <div className="flex min-h-[610px] flex-col justify-center bg-[linear-gradient(135deg,#F4EEE6_0%,#ECE2D7_100%)] px-7 py-10 sm:px-10 lg:px-12 xl:px-16">
            <div className="text-[14px] font-bold uppercase tracking-[0.2em] text-[#A87237]">Model</div>
            <h2 className="mt-2 font-display text-[clamp(3.1rem,5vw,5.3rem)] leading-none tracking-[-0.04em] text-[#181613]">{selectedModel.modelName}</h2>
            <p className="mt-5 max-w-xl text-[16px] leading-7 text-[#625B53]">{modelCopy[selectedModel.slug] ?? selectedModel.shortDescription}</p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link to={`/modeller/${selectedModel.slug}`} className="inline-flex items-center gap-4 bg-[#171717] px-5 py-3.5 text-[14px] font-bold uppercase tracking-[0.08em] text-white">Model Detayı <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/renkler" className="inline-flex items-center gap-4 border border-[#A69A8B] bg-[#F7F2EB]/70 px-5 py-3.5 text-[14px] font-bold uppercase tracking-[0.08em] text-[#302A24]">Renk Koleksiyonu <Palette className="h-4 w-4" /></Link>
            </div>

            <div className="mt-8 border-t border-[#CDBEAC] pt-5">
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 xl:grid-cols-6">
                {showcaseModels.map((model, index) => (
                  <button
                    key={model.slug}
                    type="button"
                    onClick={() => setSelectedModelIndex(index)}
                    className={`border p-2 transition ${
                      selectedModelIndex === index
                        ? 'border-[#B17B3E] bg-[#E5DACD] shadow-[0_8px_18px_rgba(132,94,54,.15)]'
                        : 'border-[#CFC1B0] bg-[#EDE5DA] hover:border-[#A99074] hover:bg-[#E4D7C8]'
                    }`}
                  >
                    <div className="flex h-[90px] items-center justify-center bg-[radial-gradient(circle_at_50%_35%,#F2ECE4_0%,#DDD1C2_100%)] p-1.5">
                      <img src={modelImageMap[model.slug]} alt="" className="h-full w-full object-contain drop-shadow-[0_8px_10px_rgba(60,45,34,.13)]" style={{ filter: 'grayscale(.7) brightness(1.06) contrast(.94)' }} />
                    </div>
                    <div className="mt-2 truncate text-[13px] font-bold uppercase tracking-[0.07em] text-[#433C35]">{model.modelName}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
