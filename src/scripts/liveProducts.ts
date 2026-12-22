import { fetchLiveProducts, CATEGORY_TO_SLUG, type SupabaseProduct } from '../lib/supabase';

function escapeHtml(str: unknown): string {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildProductCardHtml(
  item: SupabaseProduct,
  theme: 'light' | 'dark' | 'emerald',
  waNumber: string
): string {
  const isDark = theme === 'dark' || theme === 'emerald';
  const cardClass = isDark
    ? 'bg-obsidian/90 border-gold-antique/35 text-crisp-white'
    : 'bg-crisp-white border-gold-antique/35 text-ink-dark shadow-xs';
  const mutedClass = isDark ? 'text-sand-muted' : 'text-ink-dark/70';

  const slug = CATEGORY_TO_SLUG[String(item.category ?? '')] || 'bridal';
  const safeName = escapeHtml(item.name);
  const safeCategory = escapeHtml(item.category);
  const safeDesc = escapeHtml(item.description);
  const rawPrice = String(item.price ?? '').trim();
  const safePrice = escapeHtml(rawPrice || 'Ask Price');
  const safeImg = item.image_url ? escapeHtml(item.image_url) : '';
  const placeholderLabel = escapeHtml(`[Image: ${String(item.name ?? '')} — Owner Photo Pending]`);

  const enquiryMsg = encodeURIComponent(
    `Namaste, mujhe Sifasa Jewells ke is design ke baare mein jaankari chahiye: ${item.name} (${item.category}). Kripya price aur uplabdhata batayein.`
  );
  const shareMsg = encodeURIComponent(
    `Dekhiye Sifasa Jewells ka yeh design: ${item.name} — ${item.category}`
  );

  const imageBlock = safeImg
    ? `<div class="aspect-[4/5] w-full overflow-hidden border-b border-gold-antique/25 bg-obsidian">
        <img src="${safeImg}" alt="${safeName}" loading="lazy" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>`
    : `<div class="relative w-full aspect-[4/5] ${isDark ? 'bg-obsidian text-sand-muted' : 'bg-ivory-silk text-ink-dark/75'} border-b border-gold-antique/25 flex flex-col items-center justify-center p-6 text-center luxury-corner-frame">
        <p class="text-xs sm:text-sm tracking-[0.14em] uppercase font-sans leading-relaxed max-w-[26ch]">${placeholderLabel}</p>
      </div>`;

  return `
    <div data-velvet-reveal data-hub-card-wrap data-collection="${slug}">
      <article
        class="product-card border rounded-sm overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-gold-champagne ${cardClass}"
        data-product-card
        data-id="${escapeHtml(item.id)}"
        data-code=""
        data-name="${safeName}"
        data-collection="${slug}"
        data-metal=""
        data-purity=""
        data-occasion=""
        data-weight=""
        data-price="${escapeHtml(item.price || '')}"
        data-description="${safeDesc}"
      >
        <div>
          <div class="relative group">
            <button
              type="button"
              class="w-full text-left cursor-pointer block"
              data-lightbox-trigger
              data-lb-title="${safeName}"
              data-lb-desc="${safeCategory}${safeDesc ? ` • ${safeDesc}` : ''}"
              data-lb-label="${placeholderLabel}"
              data-lb-image="${safeImg}"
              aria-label="Zoom ${safeName}"
            >
              ${imageBlock}
            </button>

            <button
              type="button"
              data-wishlist-btn
              data-product-id="${escapeHtml(item.id)}"
              class="absolute top-3 right-3 p-2 rounded-full bg-obsidian/75 text-crisp-white border border-gold-antique/40 hover:border-gold-champagne transition-colors cursor-pointer"
              aria-label="Save ${safeName} to wishlist"
            >
              <svg class="w-4 h-4 wishlist-heart-icon transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
            </button>

            <span class="absolute top-3 left-3 px-2.5 py-1 bg-obsidian/80 text-gold-champagne text-[10px] tracking-[0.16em] uppercase border border-gold-antique/35 rounded-sm">
              ${safeCategory}
            </span>
          </div>

          <div class="p-5 space-y-2.5">
            <h3 class="font-serif text-xl font-medium leading-snug">${safeName}</h3>
            ${safeDesc ? `<p class="text-sm leading-relaxed line-clamp-2 ${mutedClass}">${safeDesc}</p>` : ''}
            <div class="pt-1 flex items-center justify-between text-xs border-t border-gold-antique/20">
              <span class="${mutedClass}">${safeCategory}</span>
              <span class="font-semibold text-gold-antique tracking-wide uppercase">${safePrice}</span>
            </div>
          </div>
        </div>

        <div class="px-5 pb-5 pt-1 space-y-2.5">
          <div class="flex items-center gap-2">
            <a
              href="https://wa.me/${waNumber}?text=${enquiryMsg}"
              target="_blank"
              rel="noopener noreferrer"
              class="flex-1 inline-flex items-center justify-center gap-2 bg-gold-antique hover:bg-gold-champagne text-obsidian text-[11px] font-semibold uppercase tracking-[0.14em] px-3.5 py-2.5 rounded-sm transition-colors"
            >
              <span>Enquire on WhatsApp</span>
            </a>
            <a
              href="https://wa.me/${waNumber}?text=${shareMsg}"
              target="_blank"
              rel="noopener noreferrer"
              class="p-2.5 border border-gold-antique/40 rounded-sm hover:border-gold-champagne transition-colors ${isDark ? 'text-gold-champagne' : 'text-ink-dark'}"
              aria-label="Share ${safeName} on WhatsApp"
              title="Share on WhatsApp"
            >
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
            </a>
          </div>
        </div>
      </article>
    </div>
  `;
}

export async function mountLiveSupabaseProducts(options: {
  gridId: string;
  slug?: string;
  theme: 'light' | 'dark' | 'emerald';
  waNumber: string;
  onLoaded?: () => void;
}) {
  const grid = document.getElementById(options.gridId);
  if (!grid) return;

  const liveItems = await fetchLiveProducts(options.slug);
  if (liveItems.length === 0) return;

  const html = liveItems
    .map((item) => buildProductCardHtml(item, options.theme, options.waNumber))
    .join('');

  grid.insertAdjacentHTML('afterbegin', html);
  options.onLoaded?.();
}
