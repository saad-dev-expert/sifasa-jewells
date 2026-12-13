import siteConfig from '../data/siteConfig.json';
import rates from '../data/rates.json';
import products from '../data/products.json';
import translations from '../data/translations.json';

export { siteConfig, rates, products, translations };

export interface CollectionMeta {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  placeholderLabel: string;
  theme: 'light' | 'dark' | 'emerald';
}

export const COLLECTIONS: CollectionMeta[] = [
  {
    slug: 'bridal',
    name: 'The Bridal Couture',
    shortName: 'Bridal Couture',
    tagline: 'Heirloom Wedding Ensembles',
    description:
      'Regal multi-layered necklaces, structured chokers, and heritage bridal suites curated for grand wedding celebrations.',
    placeholderLabel: '[Image: Bridal Couture Set — Owner Photo Pending]',
    theme: 'emerald',
  },
  {
    slug: 'gold',
    name: 'Gold Collection',
    shortName: 'Gold',
    tagline: 'Timeless 22K Craftsmanship',
    description:
      'From sculpted kangan bangles and filigree rani haars to refined everyday gold chains crafted with enduring poise.',
    placeholderLabel: '[Image: Gold Collection Piece — Owner Photo Pending]',
    theme: 'light',
  },
  {
    slug: 'diamond',
    name: 'Diamond Collection',
    shortName: 'Diamond',
    tagline: 'Luminous Solitaires & Fine Pavé',
    description:
      'Precision-set diamond rings, articulated reception collars, and linear drops designed for milestone moments.',
    placeholderLabel: '[Image: Diamond Collection Piece — Owner Photo Pending]',
    theme: 'dark',
  },
  {
    slug: 'kundan-polki',
    name: 'Kundan & Polki',
    shortName: 'Kundan & Polki',
    tagline: 'Royal Courtly Artistry',
    description:
      'Uncut polki chokers, jadau kadas, and pearl-framed chandbalis celebrating classic heritage aesthetics.',
    placeholderLabel: '[Image: Kundan & Polki Set — Owner Photo Pending]',
    theme: 'light',
  },
  {
    slug: 'silver',
    name: 'Silver Collection',
    shortName: 'Silver',
    tagline: 'Ceremonial & Contemporary Silver',
    description:
      'Fine silver pooja ensembles, traditional payals, and minimalist sterling bracelets for auspicious gifting and daily wear.',
    placeholderLabel: '[Image: Silver Collection Piece — Owner Photo Pending]',
    theme: 'light',
  },
];

export function hasLiveRates(): boolean {
  if (!siteConfig.featureFlags.showRates) return false;
  return Boolean(rates.gold24k.trim() || rates.gold22k.trim() || rates.silver.trim());
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getDesignEnquiryUrl(designName: string, designCode: string): string {
  const msg = `Namaste, mujhe Sifasa Jewells ke is design ke baare mein jaankari chahiye: ${designName} (${designCode}). Kripya price aur uplabdhata batayein.`;
  return buildWhatsAppUrl(msg);
}

export function getCollectionEnquiryUrl(collectionName: string): string {
  const msg = `Namaste, mujhe ${collectionName} collection dekhna hai. Kripya designs bhejiye.`;
  return buildWhatsAppUrl(msg);
}

export function getAppointmentUrl(name: string, date: string): string {
  const msg = `Namaste, main Sifasa Jewells mein private appointment book karna chahta/chahti hoon. Mera naam ${name} hai, tareekh ${date} rahegi.`;
  return buildWhatsAppUrl(msg);
}

export function getRateEnquiryUrl(): string {
  return buildWhatsAppUrl('Namaste, aaj ka gold/silver rate batayein.');
}
