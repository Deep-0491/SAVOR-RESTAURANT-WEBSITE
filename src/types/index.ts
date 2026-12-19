export type Language = 'en' | 'hi' | 'mr';

export type MenuCategory =
  | 'All'
  | 'Starters'
  | 'Main Course'
  | 'Desserts'
  | 'Beverages';

export type DietaryType = 'veg' | 'non-veg';

export interface LocalizedText {
  en: string;
  hi: string;
  mr: string;
}

export interface MenuItem {
  id: string;
  name: LocalizedText;
  category: Exclude<MenuCategory, 'All'>;
  description: LocalizedText;
  priceInr: number;
  dietary: DietaryType;
  image: string;
  fallbackImage: string;
  tag?: LocalizedText;
}

export interface ChefSpecialItem {
  id: string;
  course: LocalizedText;
  name: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  story: LocalizedText;
  priceInr: number;
  dietary: DietaryType;
  image: string;
  fallbackImage: string;
  pairing: LocalizedText;
}

export interface GalleryItem {
  id: string;
  title: LocalizedText;
  categoryKey: 'Interior' | 'Signature Dish' | 'Ambience' | 'Table Setting' | 'Culinary Detail';
  category: LocalizedText;
  caption: LocalizedText;
  image: string;
  fallbackImage: string;
  aspect: 'tall' | 'wide' | 'square';
}

export interface ExperiencePillar {
  id: string;
  number: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  detail: LocalizedText;
  image: string;
  fallbackImage: string;
}
