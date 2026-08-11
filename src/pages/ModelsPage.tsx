import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Search } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { veralaqProducts } from '../data/products';
import { veralaqColors } from '../data/colors';
import { DoorRenderer } from '../components/DoorRenderer';

const COUNTRY_MODELS = new Set([
  'termessos', 'kemer', 'phaselis', 'yesemek',
  'adrasan', 'silyon', 'u-kulp', 'damlatas',
]);
const PREMIUM_MODELS = new Set(['demre', 'tarama', 'agora']);

export const ModelsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', label: 'Hepsi' },
    { id: 'flat', label: 'Düz Modeller' },
    { id: 'country', label: 'Country Modeller' },
    { id: 'premium', label: 'Premium Modeller' },
  ];

  const displayCategory = (slug: string) => {
    if (slug === 'duz') return 'flat';
    if (COUNTRY_MODELS.has(slug)) return 'country';
    if (PREMIUM_MODELS.has(slug)) return 'premium';
    return 'all';
  };

  const filteredProducts = veralaqProducts.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || displayCategory(product.slug) === selectedCategory;
    const matchesSearch = product.modelName.toLocaleLowerCase('tr-TR').includes(searchQuery.toLocaleLowerCase('tr-TR'));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="page-shell">
      <PageHero
        eyebrow="VERALAQ Premium Lake"
        title="Kapak Modelleri"
        description="Model formunu inceleyin; detay sayfasında 20 renk seçeneğini aynı kapak üzerinde görüntüleyin."
      />

      <section className="section-block models-page-section">
        <div className="page-wrap">
          <div className="surface-card mb-10 flex flex-col gap-4 p-4 md:flex-row md:items-center md:justify-between">
            <div className="flex w-full gap-2 overflow-x-auto md:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`whitespace-nowrap border px-4 py-3 text-[13px] font-bold uppercase tracking-[0.18em] transition ${
                    selectedCategory === cat.id
                      ? 'border-[#2A2621] bg-[#2A2621] text-white'
                      : 'border-[#D8D0C4] bg-[#F8F5EF] text-[#665F56] hover:bg-white'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8B8176]" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Model ara..."
                className="premium-input pl-11"
              />
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => {
                const defaultColor = veralaqColors.find((c) => c.displayName === product.heroColor) || veralaqColors[0];
                return (
                  <article key={product.id} className="group surface-card overflow-hidden transition hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(60,48,35,.08)]">
                    <div className="model-card-stage p-5">
                      <DoorRenderer modelSlug={product.slug} colorHex={defaultColor.colorHex} colorName={defaultColor.displayName} aspectRatio="standard" />
                    </div>
                    <div className="p-6">
                      <span className="text-[13px] font-bold uppercase tracking-[0.24em] text-[#9A794C]">Model</span>
                      <h2 className="mt-2 font-display text-4xl tracking-[-0.025em] text-[#29251F]">{product.modelName}</h2>
                      <Link to={`/modeller/${product.slug}`} className="mt-6 flex items-center justify-between border-t border-[#D8D0C4] pt-4 text-[13px] font-bold uppercase tracking-[0.17em] text-[#39332D]">
                        <span>Model Detayı ve Renk Değiştir</span>
                        <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="surface-card py-16 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#746C62]">Bu seçimde görüntülenecek model bulunmuyor.</p>
              <button onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }} className="premium-button mt-5">Filtreyi Temizle</button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
