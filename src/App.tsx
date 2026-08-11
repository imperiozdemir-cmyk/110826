import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';

import { HomePage } from './pages/HomePage';
import { ModelsPage } from './pages/ModelsPage';
import { ModelDetailPage } from './pages/ModelDetailPage';
import { ColorCollectionPage } from './pages/ColorCollectionPage';
import { FeaturesPage } from './pages/FeaturesPage';
import { ProductionTechPage } from './pages/ProductionTechPage';
import { GalleryPage } from './pages/GalleryPage';
import { DealersPage } from './pages/DealersPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { DownloadCatalogPage } from './pages/DownloadCatalogPage';

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col font-sans bg-[#F8F5EF] text-[#24211D]">
        <Navbar />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/modeller" element={<ModelsPage />} />
            <Route path="/modeller/:slug" element={<ModelDetailPage />} />
            <Route path="/renkler" element={<ColorCollectionPage />} />
            <Route path="/ozellikler" element={<FeaturesPage />} />
            <Route path="/uretim-teknolojisi" element={<ProductionTechPage />} />
            <Route path="/vizyon" element={<GalleryPage />} />
            <Route path="/galeri" element={<GalleryPage />} />
            <Route path="/bayiler" element={<DealersPage />} />
            <Route path="/hakkimizda" element={<AboutPage />} />
            <Route path="/iletisim" element={<ContactPage />} />
            <Route path="/katalog-indir" element={<DownloadCatalogPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
