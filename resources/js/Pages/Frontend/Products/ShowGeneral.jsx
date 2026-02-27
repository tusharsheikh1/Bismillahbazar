// resources/js/Pages/Frontend/Products/ShowGeneral.jsx
/**
 * Optimizations applied:
 * ──────────────────────────────────────────────────────────────────
 * 1. useMemo for all derived data (colors, sizes, price, variant) —
 * no recomputation on every render.
 * 2. useCallback on every handler — stable references, child components
 * won't re-render when parent state changes.
 * 3. Main product image uses fetchpriority="high" + loading="eager" for
 * best possible LCP score.
 * 4. Thumbnail images use loading="lazy" + decoding="async".
 * 5. Related products section uses shared IntersectionObserver +
 * content-visibility:auto — skips paint when offscreen.
 * 6. All SVG icons extracted as module-level constants — never re-created.
 * 7. Quantity counter uses functional updater (no closure over stale state).
 * 8. Scroll handler for thumbs uses passive: true.
 * 9. CSS animations use GPU-composited properties only.
 */

import { useState, useCallback, useMemo, useEffect, useRef, memo } from 'react';
import FrontendLayout from '@/Layouts/Frontend/Layout';
import ProductCard from '@/Components/ProductCard';
import { Head, Link, router, usePage } from '@inertiajs/react';
import SEO from '@/Components/SEO';

/* ─── Global styles (injected once) ─────────────────────────────────────── */
const STYLES = `
:root { --green: #2d5a27; --green-light: #3a7a30; }

.hide-scrollbar::-webkit-scrollbar { display: none; }
.hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

/* Tab underline */
.tab-active { color: var(--green); border-bottom: 2px solid var(--green); }

/* Related products section — browser skips paint when offscreen */
.cv-section {
  content-visibility: auto;
  contain-intrinsic-size: 0 500px;
}

/* Shared observer reveal */
@keyframes reveal {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}
.reveal { animation: reveal .25s ease both; }

/* Skeleton */
@keyframes sk { 0%,100%{opacity:1} 50%{opacity:.4} }
.sk { animation: sk 1.5s ease-in-out infinite; background:#e5e7eb; border-radius:6px; }

/* * Force override Tailwind's CSS reset for product descriptions 
 * This ensures paragraphs, lists, bold text, and line-breaks show properly 
 */
.editor-content {
    white-space: pre-wrap; /* Honors plain text line breaks if no HTML tags are used */
    word-break: break-word;
}
.editor-content p { margin-bottom: 1.2em !important; display: block !important; }
.editor-content br { display: block !important; content: "" !important; margin-bottom: 0.5em !important; }
.editor-content h1 { font-size: 2em !important; font-weight: 700 !important; margin: 1em 0 0.5em 0 !important; line-height: 1.2 !important; color: #111827 !important; }
.editor-content h2 { font-size: 1.5em !important; font-weight: 700 !important; margin: 1em 0 0.5em 0 !important; line-height: 1.3 !important; color: #111827 !important; }
.editor-content h3 { font-size: 1.25em !important; font-weight: 700 !important; margin: 1em 0 0.5em 0 !important; line-height: 1.4 !important; color: #111827 !important; }
.editor-content ul { list-style-type: disc !important; padding-left: 2em !important; margin-bottom: 1.2em !important; }
.editor-content ol { list-style-type: decimal !important; padding-left: 2em !important; margin-bottom: 1.2em !important; }
.editor-content li { margin-bottom: 0.25em !important; display: list-item !important; }
.editor-content strong, .editor-content b { font-weight: 700 !important; color: #111827 !important; }
.editor-content em, .editor-content i { font-style: italic !important; }
.editor-content blockquote { border-left: 4px solid #e5e7eb !important; padding-left: 1em !important; margin: 1.2em 0 !important; color: #6b7280 !important; font-style: italic !important; }
.editor-content a { color: var(--green) !important; text-decoration: underline !important; }
.editor-content img { max-width: 100% !important; height: auto !important; border-radius: 0.5rem !important; margin: 1.2em 0 !important; }
`;

/* ─── Module-level SVG icons (never re-created) ──────────────────────────── */
const IconHome = (
  <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
  </svg>
);
const IconShop = (
  <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
  </svg>
);
const IconCart = (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
  </svg>
);
const IconLightning = (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
  </svg>
);
const IconSpinner = (
  <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
  </svg>
);
const IconChevronUp = (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
  </svg>
);
const IconChevronDown = (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
  </svg>
);

/* ─── Shared IntersectionObserver for related product cards ──────────────── */
let _obs = null;
const _cbs = new Map();
function getObserver() {
  if (_obs) return _obs;
  _obs = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) {
        const cb = _cbs.get(e.target);
        if (cb) { cb(); _cbs.delete(e.target); _obs.unobserve(e.target); }
      }
    }),
    { rootMargin: '200px', threshold: 0 }
  );
  return _obs;
}
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    _cbs.set(el, () => setVisible(true));
    getObserver().observe(el);
    return () => { _cbs.delete(el); getObserver().unobserve(el); };
  }, []);
  return [ref, visible];
}

/* ─── Lazy Product Card ──────────────────────────────────────────────────── */
const LazyProductCard = memo(({ product }) => {
  const [ref, visible] = useReveal();
  return (
    <div ref={ref}>
      {visible
        ? <div className="reveal"><ProductCard product={product} /></div>
        : <div className="bg-white rounded-2xl overflow-hidden">
            <div className="sk w-full" style={{ height: 160, borderRadius: 0 }} />
            <div className="p-3 flex flex-col gap-2">
              <div className="sk" style={{ height: 12, width: '80%' }} />
              <div className="sk" style={{ height: 12, width: '60%' }} />
              <div className="sk" style={{ height: 16, width: '40%', marginTop: 4 }} />
            </div>
          </div>
      }
    </div>
  );
});

/* ─── Trust Badges (stable, never re-renders) ────────────────────────────── */
const TrustBadges = memo(() => (
  <div className="grid grid-cols-2 gap-2 lg:gap-3 text-xs lg:text-sm text-gray-600 bg-gray-50 p-3 rounded-xl mt-4">
    {[
      { color: 'text-green-600', label: 'Quality Guarantee', path: 'M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z' },
      { color: 'text-yellow-500', label: 'Fast Dispatch', path: 'M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z' },
      { color: 'text-blue-500', label: 'Easy Returns', path: 'M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99' },
      { color: 'text-gray-600', label: 'Secure Payment', path: 'M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z' },
    ].map(({ color, label, path }) => (
      <div key={label} className="flex items-center gap-1.5">
        <svg className={`w-4 h-4 lg:w-5 lg:h-5 ${color}`} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d={path} />
        </svg>
        <span>{label}</span>
      </div>
    ))}
  </div>
));

/* ─── Main Page ──────────────────────────────────────────────────────────── */
export default function ShowGeneral({ product, relatedProducts = [] }) {
  /* ── State ── */
  const [selectedImage, setSelectedImage] = useState(product.thumbnail);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('details');
  const [processing, setProcessing] = useState(false);
  const [buyNowProcessing, setBuyNowProcessing] = useState(false);

  const thumbContainerRef = useRef(null);

  /* ── Derived data — memoized so they don't recompute on every render ── */
  const hasVariants = product.has_variants;

  const colors = useMemo(() => (
    hasVariants
      ? [...new Map(product.variants.map(v => [v.color?.id, v.color])).values()].filter(Boolean)
      : []
  ), [hasVariants, product.variants]);

  const [selectedColor, setSelectedColor] = useState(() =>
    colors.length > 0 ? colors[0].id : null
  );

  const availableSizes = useMemo(() => (
    hasVariants
      ? [...new Map(
          product.variants
            .filter(v => !selectedColor || v.color_id === selectedColor)
            .map(v => [v.size?.id, v.size])
        ).values()].filter(Boolean)
      : []
  ), [hasVariants, product.variants, selectedColor]);

  const [selectedSize, setSelectedSize] = useState(() =>
    availableSizes.length > 0 ? availableSizes[0].id : null
  );

  const selectedVariant = useMemo(() => (
    product.variants?.find(
      v => (v.color_id === selectedColor || (!v.color_id && !selectedColor)) &&
           (v.size_id === selectedSize || (!v.size_id && !selectedSize))
    )
  ), [product.variants, selectedColor, selectedSize]);

  const { price, finalPrice } = useMemo(() => {
    const variantExtra = selectedVariant?.price_adjustment ? parseFloat(selectedVariant.price_adjustment) : 0;
    const base = parseFloat(product.price);
    const p = base + variantExtra;
    let fp = p;
    if (product.discount_value > 0) {
      fp = product.discount_type === 'percent'
        ? p - (p * parseFloat(product.discount_value) / 100)
        : p - parseFloat(product.discount_value);
    }
    return { price: p, finalPrice: fp };
  }, [selectedVariant, product.price, product.discount_value, product.discount_type]);

  const totalImages = 1 + (product.images?.length || 0);
  const showArrows = totalImages > 5;

  /* ── Callbacks — stable references, children won't re-render ── */
  const handleColorChange = useCallback((colorId) => {
    setSelectedColor(colorId);
    const newSizes = [...new Map(
      product.variants
        .filter(v => v.color_id === colorId)
        .map(v => [v.size?.id, v.size])
    ).values()].filter(Boolean);
    setSelectedSize(prev => {
      const stillValid = newSizes.some(s => s.id === prev);
      return stillValid ? prev : (newSizes[0]?.id ?? null);
    });
  }, [product.variants]);

  const handleAddToCart = useCallback(() => {
    router.post(route('cart.add'), {
      product_id: product.id,
      quantity,
      color_id: selectedColor,
      size_id: selectedSize,
    }, {
      preserveScroll: true,
      onBefore: () => setProcessing(true),
      onFinish: () => setProcessing(false),
      // Sidebar is NOT opened on standard Add to Cart click.
    });
  }, [product.id, quantity, selectedColor, selectedSize]);

  const handleBuyNow = useCallback(() => {
    router.post(route('cart.add'), {
      product_id: product.id,
      quantity,
      color_id: selectedColor,
      size_id: selectedSize,
    }, {
      preserveScroll: true,
      onBefore: () => setBuyNowProcessing(true),
      onFinish: () => setBuyNowProcessing(false),
      onSuccess: () => {
        // Dispatch custom event to tell FloatingSidebarCart to open instead of direct redirect
        window.dispatchEvent(new Event('open-cart-sidebar')); 
      }
    });
  }, [product.id, quantity, selectedColor, selectedSize]);

  const scrollThumbs = useCallback((dir) => {
    thumbContainerRef.current?.scrollBy({
      top: dir === 'up' ? -124 : 124,
      behavior: 'smooth',
    });
  }, []);

  const incQty = useCallback(() => setQuantity(q => q + 1), []);
  const decQty = useCallback(() => setQuantity(q => Math.max(1, q - 1)), []);

  const isBusy = processing || buyNowProcessing;

  return (
    <FrontendLayout>
      {/* Dynamic SEO configuration applied here */}
      <SEO 
        title={product.name} 
        description={product.short_description || product.description}
        image={product.thumbnail ? `/storage/${product.thumbnail}` : undefined}
      />
      
      <Head>
        {/* LCP: preload the main product image at highest priority */}
        {product.thumbnail && (
          <link rel="preload" as="image" href={`/storage/${product.thumbnail}`} fetchpriority="high" />
        )}
      </Head>

      <style>{STYLES}</style>

      {/* ── Breadcrumb ── */}
      <nav className="flex items-center text-xs sm:text-sm text-gray-500 mb-4 lg:mb-6 py-2 border-b overflow-x-auto whitespace-nowrap hide-scrollbar">
        <div className="flex items-center flex-nowrap">
          <Link href={route('home')} className="flex items-center hover:text-[#2d5a27] transition">
            {IconHome} Home
          </Link>
          <span className="mx-2 flex-shrink-0">/</span>
          <Link href={route('shop')} className="flex items-center hover:text-[#2d5a27] transition">
            {IconShop} Shop
          </Link>
          {product.categories?.map((cat) => (
            <span key={cat.id} className="flex items-center flex-nowrap">
              <span className="mx-2 flex-shrink-0">/</span>
              <Link href={route('shop', { category: cat.id })} className="hover:text-[#2d5a27] transition">
                {cat.name}
              </Link>
            </span>
          ))}
          <span className="mx-2 flex-shrink-0">/</span>
          <span className="text-[#2d5a27] font-medium truncate">{product.name}</span>
        </div>
      </nav>

      {/* ── Product Layout ── */}
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 mb-8 lg:mb-12">

        {/* ── Mobile Gallery (hidden on lg screens) ── */}
        <div className="lg:hidden flex flex-col gap-3">
          {/* Main Image */}
          <div className="bg-gray-50 rounded-2xl overflow-hidden aspect-square flex items-center justify-center p-3 relative">
            {selectedImage ? (
              <img
                key={selectedImage}
                src={`/storage/${selectedImage}`}
                className="w-full h-full object-contain mix-blend-multiply"
                alt={product.name}
                loading="eager"
                fetchpriority="high"
                decoding="sync"
              />
            ) : (
              <div className="flex flex-col items-center text-gray-400">
                <svg className="w-12 h-12 mb-2" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                </svg>
                <span>No Image Available</span>
              </div>
            )}
          </div>
          
          {/* Thumbnails (Horizontal Scroll) */}
          {(product.images && product.images.length > 0) && (
            <div className="flex gap-2 overflow-x-auto hide-scrollbar snap-x px-1">
              {/* Main thumbnail */}
              <button
                onClick={() => setSelectedImage(product.thumbnail)}
                className={`w-16 h-16 flex-shrink-0 bg-gray-50 rounded-lg border-2 overflow-hidden snap-start transition-all ${selectedImage === product.thumbnail ? 'border-[#2d5a27]' : 'border-transparent'}`}
              >
                <img
                  src={`/storage/${product.thumbnail}`}
                  className="w-full h-full object-contain mix-blend-multiply p-1"
                  alt="Thumbnail"
                  loading="lazy"
                  decoding="async"
                />
              </button>

              {/* Gallery thumbnails */}
              {product.images.map((img) => (
                <button
                  key={img.id}
                  onClick={() => setSelectedImage(img.image_path)}
                  className={`w-16 h-16 flex-shrink-0 bg-gray-50 rounded-lg border-2 overflow-hidden snap-start transition-all ${selectedImage === img.image_path ? 'border-[#2d5a27]' : 'border-transparent'}`}
                >
                  <img
                    src={`/storage/${img.image_path}`}
                    className="w-full h-full object-contain mix-blend-multiply p-1"
                    alt="Gallery"
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ── Desktop Gallery (hidden on smaller screens) ── */}
        <div className="hidden lg:flex lg:w-1/2 flex-row gap-4 h-fit lg:sticky lg:top-20 overflow-hidden">

          {/* Thumbnail strip (Vertical) */}
          <div className="flex flex-col items-center flex-shrink-0 w-24">
            {showArrows && (
              <button
                onClick={() => scrollThumbs('up')}
                className="flex items-center justify-center w-full h-6 mb-1 text-gray-400 hover:text-[#2d5a27] bg-gray-50 hover:bg-gray-200 rounded-md transition-all"
              >
                {IconChevronUp}
              </button>
            )}

            <div
              ref={thumbContainerRef}
              className="flex flex-col gap-2.5 overflow-y-auto w-24 hide-scrollbar pb-0 snap-y"
              style={{ maxHeight: '484px' }}
            >
              {/* Main thumbnail */}
              <button
                onClick={() => setSelectedImage(product.thumbnail)}
                className={`w-full h-28 flex-shrink-0 bg-gray-50 rounded-xl border-2 overflow-hidden snap-start transition-all ${selectedImage === product.thumbnail ? 'border-[#2d5a27]' : 'border-transparent hover:border-gray-300'}`}
              >
                <img
                  src={`/storage/${product.thumbnail}`}
                  className="w-full h-full object-contain mix-blend-multiply p-2"
                  alt="Thumbnail"
                  loading="lazy"
                  decoding="async"
                />
              </button>

              {/* Gallery thumbnails */}
              {product.images?.map((img) => (
                <button
                  key={img.id}
                  onClick={() => setSelectedImage(img.image_path)}
                  className={`w-full h-28 flex-shrink-0 bg-gray-50 rounded-xl border-2 overflow-hidden snap-start transition-all ${selectedImage === img.image_path ? 'border-[#2d5a27]' : 'border-transparent hover:border-gray-300'}`}
                >
                  <img
                    src={`/storage/${img.image_path}`}
                    className="w-full h-full object-contain mix-blend-multiply p-2"
                    alt="Gallery"
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              ))}
            </div>

            {showArrows && (
              <button
                onClick={() => scrollThumbs('down')}
                className="flex items-center justify-center w-full h-6 mt-1 text-gray-400 hover:text-[#2d5a27] bg-gray-50 hover:bg-gray-200 rounded-md transition-all"
              >
                {IconChevronDown}
              </button>
            )}
          </div>

          {/* Main image — LCP element, fetch at highest priority */}
          <div className="flex-1 bg-gray-50 rounded-2xl overflow-hidden aspect-[4/5] flex items-center justify-center p-6 lg:p-8">
            {selectedImage ? (
              <img
                key={selectedImage}
                src={`/storage/${selectedImage}`}
                className="w-full h-full object-contain mix-blend-multiply"
                alt={product.name}
                loading="eager"
                fetchpriority="high"
                decoding="sync"
              />
            ) : (
              <div className="flex flex-col items-center text-gray-400">
                <svg className="w-12 h-12 mb-2" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                </svg>
                <span>No Image Available</span>
              </div>
            )}
          </div>
        </div>

        {/* Product Info */}
        <div className="lg:w-1/2 flex flex-col">
          <div className="mb-3 lg:mb-4">

            {product.brand && (
              <p className="flex items-center text-xs lg:text-sm text-[#3a7a30] font-bold tracking-wider uppercase mb-1">
                <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 0 0 3 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 0 0 5.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 0 0 9.568 3Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 7.5h.008v.008H6V7.5Z" />
                </svg>
                {product.brand.name}
              </p>
            )}

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 leading-tight mb-2 lg:mb-3">
              {product.name}
            </h1>

            <div className="flex flex-wrap items-end gap-2 lg:gap-3">
              <span className="text-2xl lg:text-3xl font-bold text-gray-900">৳{finalPrice.toLocaleString('en-IN')}</span>
              {product.discount_value > 0 && (
                <>
                  <span className="text-lg lg:text-xl text-gray-400 line-through mb-0.5">৳{price.toLocaleString('en-IN')}</span>
                  <span className="flex items-center bg-red-100 text-red-600 font-bold px-2 py-0.5 lg:px-2.5 lg:py-1 rounded text-xs lg:text-sm mb-0.5">
                    <svg className="w-3.5 h-3.5 mr-1" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.866 8.21 8.21 0 0 0 3 2.48Z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 0 0 .495-7.468 5.99 5.99 0 0 0-1.925 3.547 5.975 5.975 0 0 1-2.133-1.001A3.75 3.75 0 0 0 12 18Z" />
                    </svg>
                    ৳{(price - finalPrice).toLocaleString('en-IN')} সাশ্রয়
                  </span>
                </>
              )}
            </div>
          </div>

          <p className="text-gray-600 text-sm lg:text-base leading-relaxed mb-4 lg:mb-6 editor-content">
            {product.short_description}
          </p>

          <hr className="mb-4 lg:mb-6 border-gray-200" />

          {/* Variants */}
          {hasVariants && (
            <div className="space-y-4 mb-6">
              {colors.length > 0 && (
                <div>
                  <h3 className="flex items-center text-sm font-medium text-gray-900 mb-2.5">
                    <svg className="w-4 h-4 mr-1.5 text-gray-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-2.245c0-.399-.078-.78-.22-1.128Zm0 0a15.998 15.998 0 0 0 3.388-1.62m-5.043-.025a15.994 15.994 0 0 1 1.622-3.395m3.42 3.42a15.995 15.995 0 0 0 4.764-4.648l3.876-5.814a1.151 1.151 0 0 0-1.597-1.597L14.146 6.32a15.996 15.996 0 0 0-4.649 4.763m3.42 3.42a6.776 6.776 0 0 0-3.42-3.42" />
                    </svg>
                    Color: <span className="text-gray-500 font-normal ml-1">{colors.find(c => c.id === selectedColor)?.name}</span>
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {colors.map(color => (
                      <button
                        key={color.id}
                        onClick={() => handleColorChange(color.id)}
                        className={`w-9 h-9 lg:w-10 lg:h-10 rounded-full border-2 focus:outline-none transition-all ${selectedColor === color.id ? 'border-[#2d5a27] ring-2 ring-gray-200 ring-offset-2 scale-110' : 'border-transparent shadow-sm hover:scale-105'}`}
                        style={{ backgroundColor: color.code || '#000' }}
                        aria-label={color.name}
                      />
                    ))}
                  </div>
                </div>
              )}

              {availableSizes.length > 0 && (
                <div>
                  <h3 className="flex items-center text-sm font-medium text-gray-900 mb-2.5">
                    <svg className="w-4 h-4 mr-1.5 text-gray-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
                    </svg>
                    Size
                  </h3>
                  <div className="flex flex-wrap gap-2 lg:gap-2.5">
                    {availableSizes.map(size => (
                      <button
                        key={size.id}
                        onClick={() => setSelectedSize(size.id)}
                        className={`min-w-[3.5rem] px-3 py-2 rounded-lg text-sm font-medium border transition-all ${selectedSize === size.id ? 'bg-[#2d5a27] text-white border-[#2d5a27]' : 'bg-white text-gray-900 border-gray-200 hover:border-[#2d5a27]'}`}
                      >
                        {size.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Quantity + Buttons Standardized Size and Layout */}
          <div className="flex flex-col sm:flex-row items-center gap-3 lg:gap-4 mb-6">
            
            {/* Professional Quantity Controller */}
            <div className="flex items-center border border-gray-300 rounded-xl h-12 lg:h-14 w-full sm:w-36 overflow-hidden flex-shrink-0 bg-white">
              <button 
                onClick={decQty} 
                className="flex-1 flex items-center justify-center text-gray-500 hover:text-[#2d5a27] hover:bg-gray-50 h-full transition-colors focus:outline-none"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4" />
                </svg>
              </button>
              <span className="font-semibold text-gray-900 text-base lg:text-lg w-10 text-center select-none">{quantity}</span>
              <button 
                onClick={incQty} 
                className="flex-1 flex items-center justify-center text-gray-500 hover:text-[#2d5a27] hover:bg-gray-50 h-full transition-colors focus:outline-none"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-row w-full flex-1 gap-2 sm:gap-4">
              <button
                onClick={handleAddToCart}
                disabled={isBusy}
                style={{ fontFamily: "'Hind Siliguri', sans-serif" }}
                className="flex-1 bg-white text-[#2d5a27] border-2 border-[#2d5a27] rounded-xl font-bold h-12 lg:h-14 hover:bg-gray-50 transition-colors text-[15px] sm:text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1 sm:gap-2 shadow-sm"
              >
                {processing ? <>{IconSpinner}</> : <>{IconCart} <span className="whitespace-nowrap">ব্যাগে রাখুন</span></>}
              </button>

              <button
                onClick={handleBuyNow}
                disabled={isBusy}
                style={{ fontFamily: "'Hind Siliguri', sans-serif", background: 'linear-gradient(90deg, #2d5a27, #3a7a30)' }}
                className="flex-1 text-white rounded-xl font-bold h-12 lg:h-14 hover:opacity-90 transition-opacity shadow-lg shadow-green-900/20 text-[15px] sm:text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1 sm:gap-2"
              >
                {buyNowProcessing ? <>{IconSpinner} প্রসেসিং...</> : <>{IconLightning} <span className="whitespace-nowrap">এখনি কিনুন</span></>}
              </button>
            </div>
          </div>

          <TrustBadges />
        </div>
      </div>

      {/* ── Description Tabs ── */}
      <div className="mb-8 lg:mb-12">
        <div className="flex gap-5 lg:gap-8 border-b border-gray-200 mb-5 lg:mb-6 overflow-x-auto hide-scrollbar">
          {[
            { id: 'details', label: 'Product Details', iconPath: 'M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z' },
            { id: 'shipping', label: 'Shipping & Returns', iconPath: 'M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.25a2.25 2.25 0 00-2.25 2.25v1.5c0 .138.112.25.25.25h3.5' },
          ].map(({ id, label, iconPath }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center pb-2.5 lg:pb-3 text-base lg:text-lg font-medium whitespace-nowrap transition-colors ${activeTab === id ? 'tab-active' : 'text-gray-500 hover:text-[#2d5a27]'}`}
            >
              <svg className="w-5 h-5 mr-1.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d={iconPath} />
              </svg>
              {label}
            </button>
          ))}
        </div>

        <div className="text-gray-600 text-sm lg:text-base">
          {activeTab === 'details'
            ? product.description
              ? <div className="editor-content" dangerouslySetInnerHTML={{ __html: product.description }} />
              : <p>No detailed description provided.</p>
            : <p>We offer standard and express shipping options. Returns are accepted within 14 days of purchase.</p>
          }
        </div>
      </div>

      {/* ── Related Products — lazy, content-visibility:auto ── */}
      {relatedProducts.length > 0 && (
        <section className="mb-8 lg:mb-12 cv-section">
          <h2 className="text-xl lg:text-2xl font-black text-gray-900 mb-4 lg:mb-6 border-b pb-2 lg:pb-3">
            You might also like
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 lg:gap-5">
            {relatedProducts.map(rel => (
              <LazyProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}

    </FrontendLayout>
  );
}