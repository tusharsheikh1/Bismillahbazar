// resources/js/Pages/Frontend/Products/ShowBook.jsx
import FrontendLayout from '@/Layouts/Frontend/Layout';
import ProductCard from '@/Components/ProductCard';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { useState, useRef, useEffect } from 'react';

export default function ShowBook({ product, relatedProducts }) {
    const [quantity, setQuantity] = useState(1);
    const [toast, setToast] = useState(null);
    const [isSquareCover, setIsSquareCover] = useState(false);
    const [buyingNow, setBuyingNow] = useState(false);
    const [descExpanded, setDescExpanded] = useState(false);
    const [activeTab, setActiveTab] = useState('desc');

    // Combine thumbnail and extra images
    const galleryImages = [
        ...(product.thumbnail ? [{ url: `/storage/${product.thumbnail}`, id: 'thumb' }] : []),
        ...(product.images || []).map(img => ({ url: `/storage/${img.image_path}`, id: img.id }))
    ];

    // Gallery Slider State
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextImage = () => {
        setCurrentIndex((prev) => (prev + 1) % galleryImages.length);
    };

    const prevImage = () => {
        setCurrentIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
    };

    // Meta Slider State & Refs
    const sliderRef = useRef(null);
    const [isHovered, setIsHovered] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [hasDragged, setHasDragged] = useState(false);
    const [startX, setStartX] = useState(0);
    const [initialScrollLeft, setInitialScrollLeft] = useState(0);

    // Auto-scroll effect for Meta Slider
    useEffect(() => {
        const slider = sliderRef.current;
        if (!slider) return;
        let animationId;

        const scroll = () => {
            if (!isHovered && !isDragging && slider.scrollWidth > slider.clientWidth) {
                slider.scrollLeft += 0.2; 
                if (slider.scrollLeft >= slider.scrollWidth - slider.clientWidth - 1) {
                    slider.scrollLeft = 0;
                }
            }
            animationId = requestAnimationFrame(scroll);
        };
        
        animationId = requestAnimationFrame(scroll);
        return () => cancelAnimationFrame(animationId);
    }, [isHovered, isDragging]);

    // Drag to scroll handlers
    const handleMouseDown = (e) => {
        setIsDragging(true);
        setIsHovered(true);
        setHasDragged(false);
        setStartX(e.pageX - sliderRef.current.offsetLeft);
        setInitialScrollLeft(sliderRef.current.scrollLeft);
    };

    const handleMouseLeave = () => {
        setIsDragging(false);
        setIsHovered(false);
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    const handleMouseMove = (e) => {
        if (!isDragging) return;
        e.preventDefault();
        setHasDragged(true);
        const x = e.pageX - sliderRef.current.offsetLeft;
        const walk = (x - startX) * 1.5; 
        sliderRef.current.scrollLeft = initialScrollLeft - walk;
    };

    const handleLinkClick = (e) => {
        if (hasDragged) {
            e.preventDefault();
        }
    };

    const handleCoverLoad = (e) => {
        const { naturalWidth, naturalHeight } = e.target;
        const ratio = naturalWidth / naturalHeight;
        setIsSquareCover(ratio >= 0.95 && ratio <= 1.05);
    };

    const showToast = (message, type = 'success') => {
        setToast({ message, type, hiding: false });
        setTimeout(() => {
            setToast(prev => prev ? { ...prev, hiding: true } : null);
            setTimeout(() => setToast(null), 300);
        }, 3000);
    };

    const price = parseFloat(product.price);
    let finalPrice = price;
    if (product.discount_value > 0) {
        finalPrice = product.discount_type === 'percent'
            ? price - (price * (parseFloat(product.discount_value) / 100))
            : price - parseFloat(product.discount_value);
    }
    const discountPercent = product.discount_value > 0
        ? Math.round(((price - finalPrice) / price) * 100)
        : 0;
    const savings = price - finalPrice;

    const { post } = useForm({
        product_id: product.id,
        quantity: quantity,
    });

    const handleBuyNow = (e) => {
        e.preventDefault();
        setBuyingNow(true);
        post(route('cart.add'), {
            data: { product_id: product.id, quantity },
            preserveScroll: false,
            onSuccess: () => { router.visit(route('checkout.index')); },
            onError: () => {
                setBuyingNow(false);
                showToast('কিছু একটা ভুল হয়েছে। আবার চেষ্টা করুন।', 'error');
            },
        });
    };

    return (
        <FrontendLayout>
            <Head title={`${product.name} | বই`} />

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@300;400;500;600;700&display=swap');

                *, *::before, *::after { box-sizing: border-box; }

                .sp { font-family: 'Hind Siliguri', sans-serif; background: #f4f6f8; min-height: 100vh; color: #1a1a2e; }
                .sp-container { max-width: 1280px; margin: 0 auto; padding: 0 20px; }

                /* ── Breadcrumb ── */
                .sp-bc { display:flex; align-items:center; flex-wrap:wrap; gap:5px; padding: 16px 0; margin-bottom:24px; }
                .sp-bc a { font-size:0.8rem; color:#6b7280; text-decoration:none; font-family:'Hind Siliguri',sans-serif; transition:color .15s; }
                .sp-bc a:hover { color: #166534; }
                .sp-bc-sep { color:#d1d5db; font-size:0.85rem; }
                .sp-bc-cur { font-size:0.8rem; color:#374151; font-weight:600; font-family:'Hind Siliguri',sans-serif; max-width:240px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }

                /* ── Main layout ── */
                .sp-main { display:grid; grid-template-columns:1fr; gap:24px; margin-bottom:40px; }
                @media(min-width:768px){ .sp-main { grid-template-columns: 280px 1fr; gap:32px; align-items:start; } }
                @media(min-width:1100px){ .sp-main { grid-template-columns: 330px 1fr 270px; gap:36px; } }

                /* ── Cover column ── */
                .sp-cover-col { display:flex; flex-direction:column; align-items:center; gap:16px; width: 100%; min-width:0; }
                .sp-sticky { position:sticky; top:90px; width:100%; display:flex; flex-direction:column; align-items:center; gap:8px; }

                /* ── NEW GALLERY SYSTEM ── */
                .sp-product-gallery {
                    position: relative;
                    width: 100%;
                    max-width: 320px;
                    margin: 0 auto;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                
                .sp-gallery-viewport {
                    overflow: hidden;
                    width: 100%;
                    padding: 20px 0 35px; /* Extra padding to prevent 3D shadow cutoffs */
                    margin: -20px 0 -35px;
                }
                
                .sp-gallery-track {
                    display: flex;
                    width: 100%;
                    transition: transform 0.45s cubic-bezier(0.25, 1, 0.5, 1);
                }
                
                .sp-gallery-slide {
                    min-width: 100%;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }

                .sp-gallery-arrow {
                    position: absolute;
                    top: 50%;
                    transform: translateY(-50%);
                    width: 42px;
                    height: 42px;
                    background: rgba(255, 255, 255, 0.95);
                    border: 1px solid #e5e7eb;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #4b5563;
                    cursor: pointer;
                    z-index: 10;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.12);
                    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
                }
                .sp-gallery-arrow:hover {
                    background: #f0fdf4;
                    color: #166534;
                    border-color: #bbf7d0;
                    transform: translateY(-50%) scale(1.08);
                }
                .sp-gallery-arrow:active { transform: translateY(-50%) scale(0.95); }
                .sp-gallery-prev { left: -10px; }
                .sp-gallery-next { right: -10px; }

                /* 3D Book Styles for Slider */
                .sp-book-3d {
                    position: relative; 
                    width: 100%; 
                    max-width: 250px;
                    filter: drop-shadow(0 15px 25px rgba(0,0,0,0.18)) drop-shadow(0 4px 10px rgba(0,0,0,0.08));
                    transition: transform .4s cubic-bezier(.22,.68,0,1.15), filter .4s;
                }
                .sp-book-3d:hover { 
                    transform: translateY(-6px) rotate(-1deg) scale(1.02); 
                    filter: drop-shadow(0 20px 30px rgba(0,0,0,0.22)) drop-shadow(0 6px 14px rgba(0,0,0,0.12)); 
                }
                
                .sp-book-3d-sq { border-radius:12px; max-width:100%; filter: none; }
                .sp-book-3d-sq:hover { transform: translateY(-6px) scale(1.02); filter: none; }

                /* Image inside 3D container */
                .sp-cover-img { 
                    display:block; 
                    width:100%; 
                    height:auto; 
                    max-height: 400px; 
                    object-fit:contain; 
                    border-radius:3px 8px 8px 3px; 
                    background:transparent; 
                }
                .sp-cover-img-sq { display:block; width:100%; aspect-ratio:1/1; object-fit:contain; border-radius:12px; }
                
                .sp-spine {
                    position:absolute; left:0; top:0; bottom:0; width:18px;
                    background:linear-gradient(to right,rgba(0,0,0,0.36) 0%,rgba(0,0,0,0.08) 60%,transparent 100%);
                    border-radius:3px 0 0 3px; pointer-events:none; z-index:1;
                }
                .sp-gloss {
                    position:absolute; inset:0;
                    background:linear-gradient(140deg,rgba(255,255,255,0.22) 0%,transparent 48%);
                    border-radius:3px 10px 10px 3px; pointer-events:none; z-index:2;
                }
                .sp-discount-badge {
                    position:absolute; top:-12px; right:-12px; width:58px; height:58px; z-index:3;
                    background:linear-gradient(135deg,#dc2626,#991b1b);
                    border-radius:50%; display:flex; flex-direction:column;
                    align-items:center; justify-content:center; line-height:1;
                    box-shadow:0 4px 14px rgba(220,38,38,0.5); color:white;
                }

                /* ── Scrollable Thumbnails Strip ── */
                .sp-thumbnail-strip { 
                    display:flex; gap:10px; width:100%; max-width: 320px;
                    overflow-x:auto; padding: 4px 4px 12px 4px;
                    scrollbar-width: thin; scrollbar-color: #cbd5e1 transparent;
                }
                .sp-thumbnail-strip::-webkit-scrollbar { height: 6px; }
                .sp-thumbnail-strip::-webkit-scrollbar-track { background: transparent; }
                .sp-thumbnail-strip::-webkit-scrollbar-thumb { background-color: #cbd5e1; border-radius: 10px; }
                
                .sp-thumb-box { 
                    flex-shrink:0; width:56px; height:76px; 
                    background:#fff; border-radius:6px; cursor:pointer; 
                    border:2px solid transparent; transition:all 0.2s ease-out; 
                    box-shadow:0 2px 5px rgba(0,0,0,0.08); overflow: hidden;
                }
                .sp-thumb-box:hover { transform:translateY(-3px); box-shadow:0 5px 12px rgba(0,0,0,0.12); }
                .sp-thumb-box.active { 
                    border-color:#166534; 
                    box-shadow:0 0 0 1px rgba(22,101,52,0.4), 0 5px 12px rgba(22,101,52,0.15); 
                    transform:translateY(-2px); 
                }
                .sp-thumb-box img {
                    width: 100%; height: 100%; object-fit: contain; padding: 2px;
                }

                /* ── Info column ── */
                .sp-info { min-width:0; }
                .sp-info-card { background:white; border-radius:16px; border:1px solid #e5e7eb; padding:28px; margin-bottom:20px; }

                /* ── Meta Slider (Replacement for Categories) ── */
                .sp-meta-slider-wrap {
                    width: 100%; overflow: hidden; margin-bottom: 20px; position: relative;
                    padding-bottom: 12px; border-bottom: 1px solid #f0f0f0;
                }
                .sp-meta-slider-wrap::after {
                    content: ''; position: absolute; top: 0; right: 0; bottom: 0; width: 40px;
                    background: linear-gradient(to right, transparent, white); pointer-events: none;
                }
                .sp-meta-slider {
                    display: flex; align-items: center; overflow-x: auto; gap: 0;
                    scrollbar-width: none; -ms-overflow-style: none; padding-bottom: 5px; cursor: grab;
                }
                .sp-meta-slider:active { cursor: grabbing; }
                .sp-meta-slider::-webkit-scrollbar { display: none; }
                .sp-meta-item {
                    display: flex; flex-direction: column; align-items: center; justify-content: center;
                    flex-shrink: 0; padding: 0 18px; border-right: 1px solid #e5e7eb; min-width: 120px;
                }
                .sp-meta-item:last-child { border-right: none; }
                .sp-meta-lbl {
                    font-size: 0.65rem; text-transform: uppercase; letter-spacing: 0.05em;
                    color: #6b7280; font-weight: 700; margin-bottom: 6px; font-family: 'Hind Siliguri', sans-serif;
                }
                .sp-meta-mid {
                    font-size: 1.1rem; font-weight: 700; color: #111827; margin-bottom: 4px;
                    display: flex; align-items: center; justify-content: center; height: 24px;
                }
                .sp-meta-bot {
                    font-size: 0.85rem; color: #4b5563; font-family: 'Hind Siliguri', sans-serif;
                    text-align: center; max-width: 160px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
                }
                .sp-meta-link { color: #4b5563; text-decoration: none; transition: color 0.15s; }
                .sp-meta-link:hover { color: #166534; text-decoration: underline; }

                .sp-title {
                    font-family:'Hind Siliguri', sans-serif; font-size:clamp(1.4rem, 2.5vw, 1.8rem);
                    font-weight:700; color:#0f172a; line-height:1.2; margin-bottom:14px;
                    display: flex; align-items: baseline; flex-wrap: wrap; gap: 8px;
                }

                .sp-author-link { font-family:'Hind Siliguri', sans-serif; font-size:0.9rem; font-weight:600; color:#166534; text-decoration:none; border-bottom:1.5px solid #bbf7d0; transition:all .15s; line-height:1.5; }
                .sp-author-link:hover { color:#14532d; border-color:#14532d; }

                .sp-divider { height:1px; background:#f0f0f0; margin:20px 0; }

                .sp-price-block { margin-bottom:22px; }
                .sp-price-row { display:flex; align-items:baseline; gap:12px; flex-wrap:wrap; margin-bottom:6px; }
                .sp-price-final { font-family:'Hind Siliguri', sans-serif; font-size:clamp(2rem,4vw,2.8rem); font-weight:700; color:#0f172a; line-height:1; }
                .sp-price-orig { font-size:1.15rem; color:#9ca3af; text-decoration:line-through; font-weight:400; }
                .sp-price-save { font-size:0.82rem; color:#166534; font-weight:600; font-family:'Hind Siliguri',sans-serif; margin-top:4px; display:block; }
                .sp-disc-pill { display:inline-flex; align-items:center; padding:3px 10px; background:#fef2f2; border:1px solid #fecaca; border-radius:100px; font-size:0.72rem; font-weight:700; color:#dc2626; font-family:'Hind Siliguri',sans-serif; }

                .sp-action-wrap { background:white; border-radius:16px; border:1px solid #e5e7eb; padding:20px; margin-bottom:20px; }
                .sp-qty-row { display:flex; align-items:center; gap:12px; margin-bottom:16px; }
                .sp-qty-lbl { font-size:0.85rem; font-weight:600; color:#6b7280; font-family:'Hind Siliguri',sans-serif; min-width:56px; }
                .sp-qty-ctrl { display:flex; align-items:stretch; border:2px solid #e5e7eb; border-radius:10px; overflow:hidden; background:white; height:46px; }
                .sp-qty-btn { width:44px; display:flex; align-items:center; justify-content:center; font-size:1.4rem; font-weight:300; color:#6b7280; cursor:pointer; background:none; border:none; transition:background .12s, color .12s; user-select:none; }
                .sp-qty-btn:hover:not(:disabled) { background:#f3f4f6; color:#0f172a; }
                .sp-qty-btn:disabled { opacity:.4; cursor:not-allowed; }
                .sp-qty-num { min-width:44px; text-align:center; font-size:1rem; font-weight:700; color:#0f172a; border-left:1px solid #f3f4f6; border-right:1px solid #f3f4f6; display:flex; align-items:center; justify-content:center; font-family:'Hind Siliguri',sans-serif; }

                .sp-buy-btn {
                    width:100%; height:58px; background:linear-gradient(135deg, #166534 0%, #14532d 50%, #052e16 100%);
                    color:white; border:none; border-radius:12px; font-family:'Hind Siliguri',sans-serif; font-size:1.18rem; font-weight:700;
                    letter-spacing:0.025em; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:10px;
                    position:relative; overflow:hidden; box-shadow:0 4px 20px rgba(22,101,52,0.35); transition:transform .2s, box-shadow .2s, filter .2s;
                }
                .sp-buy-btn::before { content:''; position:absolute; inset:0; background:linear-gradient(135deg,rgba(255,255,255,0.12) 0%,transparent 55%); pointer-events:none; }
                .sp-buy-btn::after { content:''; position:absolute; inset:0; border-radius:12px; box-shadow:inset 0 1px 0 rgba(255,255,255,0.15); pointer-events:none; }
                .sp-buy-btn:hover:not(:disabled) { transform:translateY(-2px); box-shadow:0 8px 30px rgba(22,101,52,0.45); filter:brightness(1.07); }
                .sp-buy-btn:active:not(:disabled) { transform:translateY(0); }
                .sp-buy-btn:disabled { opacity:.72; cursor:not-allowed; }

                .sp-trust { display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:0; }
                .sp-trust-item { display:flex; align-items:center; gap:9px; padding:11px 13px; background:white; border:1px solid #e5e7eb; border-radius:10px; }
                .sp-trust-icon { flex-shrink:0; width:34px; height:34px; border-radius:9px; background:#f0fdf4; display:flex; align-items:center; justify-content:center; }
                .sp-trust-title { font-size:0.73rem; font-weight:700; color:#111827; font-family:'Hind Siliguri',sans-serif; display:block; }
                .sp-trust-sub { font-size:0.64rem; color:#9ca3af; font-family:'Hind Siliguri',sans-serif; display:block; margin-top:1px; }

                /* ── Sidebar ── */
                .sp-sidebar { display:none; }
                @media(min-width:1100px){ .sp-sidebar { display:flex; flex-direction:column; gap:16px; } }
                .sp-sidebar-sticky { position:sticky; top:90px; display:flex; flex-direction:column; gap:16px; }
                .sp-sidebar-card { background:white; border:1px solid #e5e7eb; border-radius:14px; padding:20px; }
                .sp-sidebar-head { font-size:0.68rem; font-weight:700; text-transform:uppercase; letter-spacing:0.13em; color:#9ca3af; font-family:'Hind Siliguri',sans-serif; margin-bottom:14px; display:flex; align-items:center; gap:8px; }
                .sp-sidebar-head::after { content:''; flex:1; height:1px; background:#f3f4f6; }

                .sp-spec-table { width:100%; border-collapse:collapse; }
                .sp-spec-table tr { border-bottom:1px solid #f9fafb; }
                .sp-spec-table tr:last-child { border-bottom:none; }
                .sp-spec-table td { padding:9px 4px; font-family:'Hind Siliguri',sans-serif; font-size:0.82rem; vertical-align:top; }
                .sp-spec-table td:first-child { color:#9ca3af; font-weight:600; width:45%; font-size:0.75rem; text-transform:uppercase; letter-spacing:0.07em; padding-right:8px; }
                .sp-spec-table td:last-child { color:#111827; font-weight:500; }

                .sp-delivery-item { display:flex; align-items:flex-start; gap:10px; padding:9px 0; border-bottom:1px solid #f9fafb; }
                .sp-delivery-item:last-child { border-bottom:none; padding-bottom:0; }
                .sp-delivery-icon { flex-shrink:0; width:32px; height:32px; border-radius:8px; background:#f0fdf4; display:flex; align-items:center; justify-content:center; margin-top:1px; }
                .sp-delivery-lbl { font-size:0.82rem; font-weight:600; color:#111827; font-family:'Hind Siliguri',sans-serif; display:block; }
                .sp-delivery-sub { font-size:0.72rem; color:#9ca3af; font-family:'Hind Siliguri',sans-serif; display:block; margin-top:1px; }

                /* ── Description section ── */
                .sp-content-section { margin-bottom:48px; }
                .sp-tabs-bar { display:flex; border-bottom:2px solid #e5e7eb; margin-bottom:28px; gap:0; overflow-x:auto; background:white; border-radius:12px 12px 0 0; border:1px solid #e5e7eb; border-bottom:none; padding:0 8px; }
                .sp-tab-btn {
                    padding:14px 22px; font-size:0.92rem; font-weight:600; font-family:'Hind Siliguri',sans-serif; color:#9ca3af;
                    border:none; border-bottom:2px solid transparent; margin-bottom:-1px; cursor:pointer; background:none; white-space:nowrap; transition:all .18s;
                }
                .sp-tab-btn.active { color:#166534; border-bottom-color:#166534; }
                .sp-tab-btn:hover:not(.active) { color:#374151; }

                .sp-tab-content { background:white; border:1px solid #e5e7eb; border-radius:0 0 12px 12px; padding:28px; }

                .sp-desc-body { font-family:'Hind Siliguri',sans-serif; font-size:1rem; line-height:2.05; color:#374151; max-width:720px; }
                .sp-desc-body p { margin-bottom:1.2em; }
                .sp-desc-body h2, .sp-desc-body h3 { font-weight:700; color:#0f172a; margin:1.6em 0 .4em; font-family:'Hind Siliguri', sans-serif; }
                .sp-desc-clamp { max-height:220px; overflow:hidden; position:relative; }
                .sp-desc-clamp::after { content:''; position:absolute; bottom:0; left:0; right:0; height:90px; background:linear-gradient(to bottom,transparent,white); pointer-events:none; }
                .sp-read-more { display:inline-flex; align-items:center; gap:5px; margin-top:18px; font-family:'Hind Siliguri',sans-serif; font-size:0.9rem; font-weight:700; color:#166534; background:none; border:none; cursor:pointer; padding:0; transition:opacity .15s; }
                .sp-read-more:hover { opacity:.75; }

                .sp-spec-full { width:100%; border-collapse:collapse; font-family:'Hind Siliguri',sans-serif; }
                .sp-spec-full tr { border-bottom:1px solid #f3f4f6; }
                .sp-spec-full tr:last-child { border-bottom:none; }
                .sp-spec-full td { padding:13px 16px; font-size:0.9rem; vertical-align:middle; }
                .sp-spec-full td:first-child { color:#9ca3af; font-weight:700; width:38%; font-size:0.78rem; text-transform:uppercase; letter-spacing:0.09em; }
                .sp-spec-full td:last-child { color:#111827; font-weight:500; }
                .sp-spec-full tr:nth-child(even) td { background:#fafafa; }

                .sp-related-hdr { display:flex; align-items:center; gap:14px; margin-bottom:24px; }
                .sp-related-title { font-family:'Hind Siliguri', sans-serif; font-size:1.4rem; font-weight:700; color:#0f172a; white-space:nowrap; }
                .sp-related-line { flex:1; height:2px; background:linear-gradient(to right,#bbf7d0,transparent); border-radius:2px; }

                @keyframes toastIn { from{opacity:0;transform:translateX(110%)} to{opacity:1;transform:translateX(0)} }
                @keyframes toastOut { from{opacity:1;transform:translateX(0)} to{opacity:0;transform:translateX(-110%)} }
                @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }

                .sp-toast { position:fixed; top:88px; right:24px; z-index:9999; display:flex; align-items:center; gap:10px; padding:14px 20px; border-radius:14px; font-family:'Hind Siliguri',sans-serif; font-size:0.92rem; font-weight:500; white-space:nowrap; pointer-events:none; box-shadow:0 8px 32px rgba(0,0,0,0.18); animation:toastIn .32s cubic-bezier(.22,.68,0,1.2) forwards; }
                .sp-toast.hiding { animation:toastOut .28s ease-in forwards; }
                .sp-toast-success { background:#0f172a; color:#fff; }
                .sp-toast-error   { background:#dc2626; color:#fff; }
            `}</style>

            <div className="sp">
                <div className="sp-container">

                    {/* ── Breadcrumb ── */}
                    <nav className="sp-bc">
                        <Link href={route('home')}>হোম</Link>
                        <span className="sp-bc-sep">›</span>
                        <Link href={route('shop')}>বই</Link>
                        {product.categories?.map((cat) => (
                            <span key={cat.id} style={{display:'contents'}}>
                                <span className="sp-bc-sep">›</span>
                                <Link href={route('shop', { category: cat.id })}>{cat.name}</Link>
                            </span>
                        ))}
                        <span className="sp-bc-sep">›</span>
                        <span className="sp-bc-cur">{product.name}</span>
                    </nav>

                    {/* ── Main 3-column grid ── */}
                    <div className="sp-main">

                        {/* ── Column 1: Cover Slider (sticky) ── */}
                        <div className="sp-cover-col">
                            <div className="sp-sticky">
                                
                                {/* ── Modern Sliding Gallery ── */}
                                <div className="sp-product-gallery">
                                    {/* Left Arrow */}
                                    {galleryImages.length > 1 && (
                                        <button className="sp-gallery-arrow sp-gallery-prev" onClick={prevImage} aria-label="Previous Image">
                                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
                                        </button>
                                    )}

                                    {/* Viewport & Track */}
                                    <div className="sp-gallery-viewport">
                                        <div className="sp-gallery-track" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
                                            {galleryImages.length > 0 ? galleryImages.map((img, idx) => (
                                                <div className="sp-gallery-slide" key={img.id}>
                                                    <div className={`sp-book-3d${isSquareCover ? ' sp-book-3d-sq' : ''}`}>
                                                        {!isSquareCover && <div className="sp-spine" />}
                                                        <img
                                                            src={img.url}
                                                            className={isSquareCover ? 'sp-cover-img-sq' : 'sp-cover-img'}
                                                            alt={`${product.name} - image ${idx + 1}`}
                                                            onLoad={handleCoverLoad}
                                                        />
                                                        {!isSquareCover && <div className="sp-gloss" />}
                                                        {discountPercent > 0 && idx === 0 && (
                                                            <div className="sp-discount-badge">
                                                                <span style={{fontSize:'0.55rem',fontWeight:700,opacity:.85,letterSpacing:'0.04em',fontFamily:"'Hind Siliguri',sans-serif"}}>সেভ</span>
                                                                <span style={{fontSize:'1.1rem',fontWeight:800}}>{discountPercent}%</span>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            )) : (
                                                <div className="sp-gallery-slide">
                                                    <div className={`sp-book-3d${isSquareCover ? ' sp-book-3d-sq' : ''}`}>
                                                        {!isSquareCover && <div className="sp-spine" />}
                                                        <div className="sp-cover-img" style={{background:'#e5e7eb',display:'flex',alignItems:'center',justifyContent:'center',color:'#9ca3af',fontSize:'0.9rem',fontFamily:"'Hind Siliguri',sans-serif", height: '350px'}}>
                                                            কভার নেই
                                                        </div>
                                                        {!isSquareCover && <div className="sp-gloss" />}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Right Arrow */}
                                    {galleryImages.length > 1 && (
                                        <button className="sp-gallery-arrow sp-gallery-next" onClick={nextImage} aria-label="Next Image">
                                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
                                        </button>
                                    )}
                                </div>

                                {/* ── Scrollable Thumbnails ── */}
                                {galleryImages.length > 1 && (
                                    <div className="sp-thumbnail-strip">
                                        {galleryImages.map((img, idx) => (
                                            <div
                                                key={`thumb-${img.id}`}
                                                className={`sp-thumb-box ${currentIndex === idx ? 'active' : ''}`}
                                                onClick={() => setCurrentIndex(idx)}
                                            >
                                                <img src={img.url} alt={`Thumbnail ${idx + 1}`} />
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* ── Column 2: Info ── */}
                        <div className="sp-info">

                            {/* White info card */}
                            <div className="sp-info-card">

                                {/* Meta Slider (Replacing Categories & Pages) */}
                                <div
                                    className="sp-meta-slider-wrap"
                                    onMouseEnter={() => setIsHovered(true)}
                                    onMouseLeave={() => setIsHovered(false)}
                                    onTouchStart={() => setIsHovered(true)}
                                    onTouchEnd={() => setIsHovered(false)}
                                >
                                    <div 
                                        className="sp-meta-slider" 
                                        ref={sliderRef}
                                        onMouseDown={handleMouseDown}
                                        onMouseLeave={handleMouseLeave}
                                        onMouseUp={handleMouseUp}
                                        onMouseMove={handleMouseMove}
                                    >
                                        {/* Language */}
                                        {product.language && (
                                            <div className="sp-meta-item">
                                                <span className="sp-meta-lbl">Language</span>
                                                <span className="sp-meta-mid">
                                                    {product.language === 'বাংলা' || product.language === 'Bangla' 
                                                        ? 'BN' 
                                                        : product.language.substring(0, 2).toUpperCase()}
                                                </span>
                                                <span className="sp-meta-bot">{product.language}</span>
                                            </div>
                                        )}
                                        {/* Publication */}
                                        {product.publications?.length > 0 && (
                                            <div className="sp-meta-item">
                                                <span className="sp-meta-lbl">Publication</span>
                                                <span className="sp-meta-mid">
                                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
                                                </span>
                                                <Link onClick={handleLinkClick} href={route('shop', { publication: product.publications[0].id })} className="sp-meta-bot sp-meta-link">
                                                    {product.publications[0].name}
                                                </Link>
                                            </div>
                                        )}
                                        {/* Author */}
                                        {product.authors?.length > 0 && (
                                            <div className="sp-meta-item">
                                                <span className="sp-meta-lbl">Author</span>
                                                <span className="sp-meta-mid">
                                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19 7-7 3 3-7 7-3-3z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="m2 2 7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>
                                                </span>
                                                <Link onClick={handleLinkClick} href={route('shop', { author: product.authors[0].id })} className="sp-meta-bot sp-meta-link">
                                                    {product.authors[0].name}
                                                </Link>
                                            </div>
                                        )}
                                        {/* Category / ISBN */}
                                        {product.isbn ? (
                                            <div className="sp-meta-item">
                                                <span className="sp-meta-lbl">ISBN</span>
                                                <span className="sp-meta-mid">
                                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><path d="M7 7h.01"/><path d="M11 7h.01"/><path d="M15 7h.01"/><path d="M7 11h.01"/><path d="M11 11h.01"/><path d="M15 11h.01"/><path d="M7 15h.01"/><path d="M11 15h.01"/><path d="M15 15h.01"/></svg>
                                                </span>
                                                <span className="sp-meta-bot">{product.isbn}</span>
                                            </div>
                                        ) : product.categories?.length > 0 && (
                                            <div className="sp-meta-item">
                                                <span className="sp-meta-lbl">Category</span>
                                                <span className="sp-meta-mid">
                                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
                                                </span>
                                                <Link onClick={handleLinkClick} href={route('shop', { category: product.categories[product.categories.length - 1].id })} className="sp-meta-bot sp-meta-link">
                                                    {product.categories[product.categories.length - 1].name}
                                                </Link>
                                            </div>
                                        )}
                                        {/* Edition */}
                                        {product.edition && (
                                            <div className="sp-meta-item">
                                                <span className="sp-meta-lbl">Edition</span>
                                                <span className="sp-meta-mid">{product.edition}</span>
                                                <span className="sp-meta-bot">সংস্করণ</span>
                                            </div>
                                        )}
                                        {/* Pages */}
                                        {product.pages && (
                                            <div className="sp-meta-item">
                                                <span className="sp-meta-lbl">Pages</span>
                                                <span className="sp-meta-mid">{product.pages}</span>
                                                <span className="sp-meta-bot">পৃষ্ঠা</span>
                                            </div>
                                        )}
                                        {/* Country */}
                                        {product.country && (
                                            <div className="sp-meta-item">
                                                <span className="sp-meta-lbl">Country</span>
                                                <span className="sp-meta-mid">
                                                    {product.country === 'বাংলাদেশ' || product.country === 'Bangladesh' 
                                                        ? 'BD' 
                                                        : product.country.substring(0, 2).toUpperCase()}
                                                </span>
                                                <span className="sp-meta-bot">{product.country}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Title with Author */}
                                <h1 className="sp-title">
                                    <span>{product.name}</span>
                                    {product.authors?.length > 0 && (
                                        <span style={{ fontSize: '0.9rem', fontWeight: 500, fontFamily: "'Hind Siliguri', sans-serif", color: '#4b5563' }}>
                                            by{' '}
                                            {product.authors.map((author, i) => (
                                                <span key={author.id}>
                                                    <Link href={route('shop', { author: author.id })} className="sp-author-link">{author.name}</Link>
                                                    {i < product.authors.length - 1 && ', '}
                                                </span>
                                            ))}
                                        </span>
                                    )}
                                </h1>

                                <div className="sp-divider" />

                                {/* Price */}
                                <div className="sp-price-block">
                                    <div className="sp-price-row">
                                        <span className="sp-price-final">৳{finalPrice.toLocaleString()}</span>
                                        {product.discount_value > 0 && (
                                            <>
                                                <span className="sp-price-orig">৳{price.toLocaleString()}</span>
                                                <span className="sp-disc-pill">{discountPercent}% ছাড়</span>
                                            </>
                                        )}
                                    </div>
                                    {savings > 0 && (
                                        <span className="sp-price-save">আপনি সাশ্রয় করছেন ৳{savings.toLocaleString()}</span>
                                    )}
                                </div>

                                {/* Short description */}
                                {product.short_description && (
                                    <p style={{fontSize:'0.9rem',color:'#6b7280',lineHeight:1.8,fontFamily:"'Hind Siliguri',sans-serif",fontWeight:400,margin:'0 0 4px'}}>
                                        {product.short_description}
                                    </p>
                                )}
                            </div>

                            {/* Qty + Buy Now */}
                            <div className="sp-action-wrap">
                                <div className="sp-qty-row">
                                    <span className="sp-qty-lbl">পরিমাণ</span>
                                    <div className="sp-qty-ctrl">
                                        <button className="sp-qty-btn" onClick={() => setQuantity(q => Math.max(1, q - 1))} disabled={buyingNow}>−</button>
                                        <span className="sp-qty-num">{quantity}</span>
                                        <button className="sp-qty-btn" onClick={() => setQuantity(q => q + 1)} disabled={buyingNow}>+</button>
                                    </div>
                                    <span style={{fontSize:'0.78rem',color:'#9ca3af',fontFamily:"'Hind Siliguri',sans-serif"}}>
                                        মোট: <strong style={{color:'#0f172a'}}>৳{(finalPrice * quantity).toLocaleString()}</strong>
                                    </span>
                                </div>

                                <button className="sp-buy-btn" onClick={handleBuyNow} disabled={buyingNow}>
                                    {buyingNow ? (
                                        <>
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{animation:'spin 1s linear infinite'}}>
                                                <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                                            </svg>
                                            অপেক্ষা করুন...
                                        </>
                                    ) : (
                                        <>
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                                                <line x1="3" y1="6" x2="21" y2="6"/>
                                                <path d="M16 10a4 4 0 0 1-8 0"/>
                                            </svg>
                                            এখনই কিনুন
                                        </>
                                    )}
                                </button>
                            </div>

                            {/* Trust badges */}
                            <div className="sp-trust">
                                <div className="sp-trust-item">
                                    <div className="sp-trust-icon">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#166534" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                                    </div>
                                    <div>
                                        <span className="sp-trust-title">দ্রুত ডেলিভারি</span>
                                        <span className="sp-trust-sub">৩–৫ কার্যদিবস</span>
                                    </div>
                                </div>
                                <div className="sp-trust-item">
                                    <div className="sp-trust-icon">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#166534" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
                                    </div>
                                    <div>
                                        <span className="sp-trust-title">৭ দিন রিটার্ন</span>
                                        <span className="sp-trust-sub">ঝামেলামুক্ত</span>
                                    </div>
                                </div>
                                <div className="sp-trust-item">
                                    <div className="sp-trust-icon">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#166534" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                                    </div>
                                    <div>
                                        <span className="sp-trust-title">১০০% আসল</span>
                                        <span className="sp-trust-sub">অরিজিনাল বই</span>
                                    </div>
                                </div>
                                <div className="sp-trust-item">
                                    <div className="sp-trust-icon">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#166534" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
                                    </div>
                                    <div>
                                        <span className="sp-trust-title">নিরাপদ পেমেন্ট</span>
                                        <span className="sp-trust-sub">বিকাশ / কার্ড / নগদ</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* ── Column 3: Sidebar (desktop only) ── */}
                        <div className="sp-sidebar">
                            <div className="sp-sidebar-sticky">

                                {/* Book specs */}
                                <div className="sp-sidebar-card">
                                    <p className="sp-sidebar-head">বইয়ের তথ্য</p>
                                    <table className="sp-spec-table">
                                        <tbody>
                                            {product.language && <tr><td>ভাষা</td><td>{product.language}</td></tr>}
                                            {product.pages && <tr><td>পৃষ্ঠা</td><td>{product.pages}</td></tr>}
                                            {product.edition && <tr><td>সংস্করণ</td><td>{product.edition}</td></tr>}
                                            {product.country && <tr><td>দেশ</td><td>{product.country}</td></tr>}
                                        </tbody>
                                    </table>
                                </div>

                                {/* Delivery */}
                                <div className="sp-sidebar-card">
                                    <p className="sp-sidebar-head">ডেলিভারি তথ্য</p>
                                    <div className="sp-delivery-item">
                                        <div className="sp-delivery-icon">
                                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#166534" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                                        </div>
                                        <div>
                                            <span className="sp-delivery-lbl">ঢাকার ভেতরে</span>
                                            <span className="sp-delivery-sub">৳৬০ · ১–২ কার্যদিবস</span>
                                        </div>
                                    </div>
                                    <div className="sp-delivery-item">
                                        <div className="sp-delivery-icon">
                                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#166534" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                                        </div>
                                        <div>
                                            <span className="sp-delivery-lbl">ঢাকার বাইরে</span>
                                            <span className="sp-delivery-sub">৳১০০ · ৩–৫ কার্যদিবস</span>
                                        </div>
                                    </div>
                                    <div className="sp-delivery-item">
                                        <div className="sp-delivery-icon" style={{background:'#f0fdf4'}}>
                                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                                        </div>
                                        <div>
                                            <span className="sp-delivery-lbl" style={{color:'#166534'}}>৳৫০০+ অর্ডারে ফ্রি</span>
                                            <span className="sp-delivery-sub">ঢাকার মধ্যে</span>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>

                    {/* ── Description / Specs Tabs ── */}
                    <div className="sp-content-section">
                        <div className="sp-tabs-bar">
                            <button className={`sp-tab-btn${activeTab === 'desc' ? ' active' : ''}`} onClick={() => setActiveTab('desc')}>বইয়ের বিবরণ</button>
                            <button className={`sp-tab-btn${activeTab === 'specs' ? ' active' : ''}`} onClick={() => setActiveTab('specs')}>বিস্তারিত তথ্য</button>
                        </div>

                        <div className="sp-tab-content">
                            {activeTab === 'desc' && (
                                <div>
                                    <div className={`sp-desc-body${descExpanded ? '' : ' sp-desc-clamp'}`}>
                                        {product.description ? (
                                            <div dangerouslySetInnerHTML={{ __html: product.description }} />
                                        ) : product.short_description ? (
                                            <p>{product.short_description}</p>
                                        ) : (
                                            <p style={{color:'#9ca3af',fontStyle:'italic'}}>এই বইয়ের জন্য কোনো বিবরণ পাওয়া যায়নি।</p>
                                        )}
                                    </div>
                                    {!descExpanded && (
                                        <button className="sp-read-more" onClick={() => setDescExpanded(true)}>
                                            আরও পড়ুন
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                                        </button>
                                    )}
                                </div>
                            )}

                            {activeTab === 'specs' && (
                                <table className="sp-spec-full">
                                    <tbody>
                                        <tr><td>বইয়ের নাম</td><td>{product.name}</td></tr>
                                        {product.authors?.length > 0 && <tr><td>লেখক</td><td>
                                            {product.authors.map((a, i) => (
                                                <span key={a.id}>
                                                    <Link href={route('shop', { author: a.id })} style={{color: '#166534', textDecoration: 'none', fontWeight: '600'}}>{a.name}</Link>
                                                    {i < product.authors.length - 1 && ', '}
                                                </span>
                                            ))}
                                        </td></tr>}
                                        {product.publications?.length > 0 && <tr><td>প্রকাশনী</td><td>
                                            {product.publications.map((p, i) => (
                                                <span key={p.id}>
                                                    <Link href={route('shop', { publication: p.id })} style={{color: '#166534', textDecoration: 'none', fontWeight: '600'}}>{p.name}</Link>
                                                    {i < product.publications.length - 1 && ', '}
                                                </span>
                                            ))}
                                        </td></tr>}
                                        {product.language && <tr><td>ভাষা</td><td>{product.language}</td></tr>}
                                        {product.pages && <tr><td>পৃষ্ঠা সংখ্যা</td><td>{product.pages}</td></tr>}
                                        {product.edition && <tr><td>সংস্করণ</td><td>{product.edition}</td></tr>}
                                        {product.country && <tr><td>দেশ</td><td>{product.country}</td></tr>}
                                        <tr><td>বিভাগ</td><td>{product.categories?.map(c => c.name).join(', ') || '—'}</td></tr>
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>

                    {/* ── Related Books ── */}
                    {relatedProducts.length > 0 && (
                        <section style={{marginBottom:64}}>
                            <div className="sp-related-hdr">
                                <h2 className="sp-related-title">আরও দেখুন</h2>
                                <div className="sp-related-line" />
                                <Link href={route('shop')} style={{fontSize:'0.82rem',fontWeight:700,color:'#166534',textDecoration:'none',whiteSpace:'nowrap',fontFamily:"'Hind Siliguri',sans-serif",letterSpacing:'0.01em'}}>সব বই দেখুন →</Link>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
                                {relatedProducts.map(rel => <ProductCard key={rel.id} product={rel} />)}
                            </div>
                        </section>
                    )}

                </div>
            </div>

            {/* Toast */}
            {toast && (
                <div className={`sp-toast sp-toast-${toast.type}${toast.hiding ? ' hiding' : ''}`} role="status" aria-live="polite">
                    <span style={{flexShrink:0}}>
                        {toast.type === 'success' ? (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                        ) : (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                        )}
                    </span>
                    {toast.message}
                </div>
            )}
        </FrontendLayout>
    );
}