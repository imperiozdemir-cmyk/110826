import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { siteSettings } from '../data/siteSettings';
import { veralaqProducts } from '../data/products';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({ fullName: '', phone: '', email: '', selectedModel: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); };
  const addresses = [
    { title: 'Fabrika Adresi', address: siteSettings.addressSummary },
    { title: 'Antalya Showroom', address: 'Akdeniz Sanayi Sitesi 5024. Sokak No: 56, Kepez / ANTALYA' },
    { title: 'Isparta Showroom', address: 'Sanayi Mah. 153. Cadde 3229. Sokak No: 54/3, Merkez / ISPARTA' },
  ];

  return (
    <div className="page-shell">
      <PageHero eyebrow="Bize Ulaşın" title="İletişim & Danışma" description="Ürün, model, renk, proje ve bayi talepleriniz için VERALAQ ekibiyle doğrudan iletişime geçebilirsiniz." />
      <section className="section-block">
        <div className="page-wrap grid gap-8 lg:grid-cols-12">
          <div className="surface-card p-7 sm:p-9 lg:col-span-7">
            <div className="section-kicker">İletişim Formu</div>
            <h2 className="mt-3 font-display text-4xl tracking-[-0.035em] text-[#29251F]">Talebinizi bize iletin.</h2>
            {submitted ? (
              <div className="mt-8 border border-[#D8D0C4] bg-[#F3EEE7] p-8 text-center"><CheckCircle2 className="mx-auto h-9 w-9 text-[#8A6B40]" /><h3 className="mt-4 font-display text-2xl text-[#2B2722]">Mesajınız alındı.</h3><p className="mt-2 text-xs leading-6 text-[#70685E]">Talebiniz ekibimize iletilmiştir.</p><button onClick={() => { setSubmitted(false); setFormData({ fullName: '', phone: '', email: '', selectedModel: '', message: '' }); }} className="premium-button mt-6">Yeni Mesaj</button></div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div><label className="mb-2 block text-[13px] font-bold uppercase tracking-[0.16em] text-[#675F56]">Ad Soyad *</label><input required value={formData.fullName} onChange={(e) => setFormData({...formData, fullName:e.target.value})} className="premium-input" placeholder="Adınız ve Soyadınız" /></div>
                  <div><label className="mb-2 block text-[13px] font-bold uppercase tracking-[0.16em] text-[#675F56]">Telefon *</label><input required type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone:e.target.value})} className="premium-input" placeholder="05XX XXX XX XX" /></div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div><label className="mb-2 block text-[13px] font-bold uppercase tracking-[0.16em] text-[#675F56]">E-Posta</label><input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email:e.target.value})} className="premium-input" placeholder="eposta@ornek.com" /></div>
                  <div><label className="mb-2 block text-[13px] font-bold uppercase tracking-[0.16em] text-[#675F56]">İlgilendiğiniz Model</label><select value={formData.selectedModel} onChange={(e) => setFormData({...formData, selectedModel:e.target.value})} className="premium-input"><option value="">Seçiniz...</option>{veralaqProducts.map((p) => <option key={p.id} value={p.modelName}>{p.modelName}</option>)}</select></div>
                </div>
                <div><label className="mb-2 block text-[13px] font-bold uppercase tracking-[0.16em] text-[#675F56]">Mesajınız *</label><textarea required rows={5} value={formData.message} onChange={(e) => setFormData({...formData, message:e.target.value})} className="premium-input" placeholder="Talebinizi veya proje detaylarını yazınız..." /></div>
                <button type="submit" className="premium-button w-full"><Send className="h-4 w-4" /> Mesajı Gönder</button>
              </form>
            )}
          </div>

          <div className="space-y-5 lg:col-span-5">
            <div className="surface-card p-7"><div className="section-kicker">Doğrudan İletişim</div><div className="mt-6 space-y-3"><a href={`tel:${siteSettings.phone}`} className="flex items-center gap-4 border border-[#D8D0C4] bg-[#FBF9F5] p-4"><Phone className="h-5 w-5 text-[#8A6B40]" /><div><div className="text-[13px] font-bold uppercase tracking-[0.15em] text-[#81776C]">Telefon</div><div className="mt-1 text-sm font-bold text-[#302B26]">{siteSettings.formattedPhone}</div></div></a><a href={`mailto:${siteSettings.email}`} className="flex items-center gap-4 border border-[#D8D0C4] bg-[#FBF9F5] p-4"><Mail className="h-5 w-5 text-[#8A6B40]" /><div><div className="text-[13px] font-bold uppercase tracking-[0.15em] text-[#81776C]">E-Posta</div><div className="mt-1 text-sm font-bold text-[#302B26]">{siteSettings.email}</div></div></a></div></div>
            <div className="surface-card p-7"><div className="section-kicker">Fabrika & Showroom</div><div className="mt-6 divide-y divide-[#D8D0C4]">{addresses.map((item) => <div key={item.title} className="py-4 first:pt-0 last:pb-0"><div className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8A6B40]" /><div><div className="text-[14px] font-bold uppercase tracking-[0.13em] text-[#302B26]">{item.title}</div><p className="mt-1 text-xs leading-6 text-[#70685E]">{item.address}</p></div></div></div>)}</div></div>
          </div>
        </div>
      </section>
    </div>
  );
};
