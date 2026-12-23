import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl =
  typeof import.meta.env.PUBLIC_SUPABASE_URL === 'string'
    ? import.meta.env.PUBLIC_SUPABASE_URL.trim().replace(/^["']|["']$/g, '')
    : '';
const supabaseAnonKey =
  typeof import.meta.env.PUBLIC_SUPABASE_ANON_KEY === 'string'
    ? import.meta.env.PUBLIC_SUPABASE_ANON_KEY.trim().replace(/^["']|["']$/g, '')
    : '';

if (typeof window !== 'undefined') {
  console.log('[Sifasa Supabase Check]', {
    urlDefined: Boolean(supabaseUrl),
    urlPreview: supabaseUrl ? `${supabaseUrl.slice(0, 18)}...` : '(empty)',
    keyDefined: Boolean(supabaseAnonKey),
    keyPrefix: supabaseAnonKey ? `${supabaseAnonKey.slice(0, 6)}...` : '(empty)',
  });
}

export function isSupabaseConfigured(): boolean {
  return Boolean(supabaseUrl && supabaseAnonKey);
}

export const supabase: SupabaseClient | null = isSupabaseConfigured()
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export interface SupabaseProduct {
  id: string;
  name: string;
  category: string;
  price: string | null;
  description: string | null;
  image_url: string | null;
  created_at: string;
}

export const ADMIN_CATEGORIES = [
  'Bridal Couture',
  'The Gold Collection',
  'Kundan & Polki',
  'Diamond Heritage',
  'Silver Collection',
] as const;

export const CATEGORY_TO_SLUG: Record<string, string> = {
  'Bridal Couture': 'bridal',
  'The Bridal Couture': 'bridal',
  'The Gold Collection': 'gold',
  'Gold Collection': 'gold',
  'Kundan & Polki': 'kundan-polki',
  'Diamond Heritage': 'diamond',
  'Diamond Collection': 'diamond',
  'Silver Collection': 'silver',
};

export const SLUG_TO_CATEGORIES: Record<string, string[]> = {
  bridal: ['Bridal Couture', 'The Bridal Couture'],
  gold: ['The Gold Collection', 'Gold Collection'],
  'kundan-polki': ['Kundan & Polki'],
  diamond: ['Diamond Heritage', 'Diamond Collection'],
  silver: ['Silver Collection'],
};

export async function fetchLiveProducts(slug?: string): Promise<SupabaseProduct[]> {
  if (!supabase) return [];

  let query = supabase
    .from('products')
    .select('id, name, category, price, description, image_url, created_at')
    .order('created_at', { ascending: false });

  if (slug && SLUG_TO_CATEGORIES[slug]) {
    query = query.in('category', SLUG_TO_CATEGORIES[slug]);
  }

  const { data, error } = await query;
  if (error || !data) {
    console.warn('Supabase products fetch warning:', error?.message);
    return [];
  }

  return data as SupabaseProduct[];
}
