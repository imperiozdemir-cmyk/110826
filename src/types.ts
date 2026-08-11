export interface ColorItem {
  id: string;
  displayName: string;
  technicalCode: string; // Internal technical data ONLY - NEVER shown to users in UI
  colorHex: string;
  previewHex?: string;
  officialSource?: string;
  sourceStatus: 'verified' | 'verification-required';
}

export interface FeatureItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
}

export interface ProductVariation {
  id: string;
  name: string;
  code: string;
  minWidth: string | null;
  maxWidth: string | null;
  minHeight: string | null;
  maxHeight: string | null;
  thickness: string | null;
  notes?: string | null;
  imagePlaceholderNote?: string;
}

export interface ProductModel {
  id: string;
  slug: string;
  modelName: string;
  seriesName: string;
  category: 'standard' | 'grooved' | 'classic' | 'modern' | 'glass' | 'accessory';
  shortDescription: string;
  fullDescription: string;
  heroColor: string; // Default color name
  variations: ProductVariation[];
  defaultProductCode: string;
  minWidth: string | null;
  maxWidth: string | null;
  minHeight: string | null;
  maxHeight: string | null;
  thickness: string | null;
  notes?: string | null;
  galleryImages?: string[];
  isFeatured?: boolean;
}

export interface DealerItem {
  id: string;
  title: string;
  type: 'factory' | 'showroom';
  city: string;
  district: string;
  address: string;
  phone: string;
  googleMapsUrl?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  modelName: string;
  colorName: string;
  category: 'kitchen' | 'bathroom' | 'wardrobe' | 'living';
  imageNote?: string;
}
