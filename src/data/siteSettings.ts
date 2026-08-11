export interface SiteSettings {
  brandName: string;
  parentBrand: string;
  tagline: string;
  phone: string;
  formattedPhone: string;
  email: string;
  whatsappMessageTemplate: string;
  catalogPdfUrl: string;
  addressSummary: string;
}

export const siteSettings: SiteSettings = {
  brandName: "VERALAQ",
  parentBrand: "",
  tagline: "Yaşam alanınıza renk katıyoruz!",
  phone: "+905367417070",
  formattedPhone: "+90 536 741 70 70",
  email: "info@veralaq.com.tr",
  whatsappMessageTemplate: "Merhaba, VERALAQ {model} modeli ve {color} rengi hakkında bilgi almak istiyorum.",
  catalogPdfUrl: "#",
  addressSummary: "Bahtılı Mah. 3300 Sok. No: 70/A Konyaaltı / ANTALYA",
};
