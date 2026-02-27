import { Link, router } from '@inertiajs/react';
import { useState } from 'react';

export default function TopSellingCard({ product, rank }) {
    const [isAdded, setIsAdded] = useState(false);
    
    const price = parseFloat(product.price);
    let finalPrice = price;
    let hasDiscount = false;
    let discountAmount = 0;

    if (product.discount_value > 0) {
        hasDiscount = true;
        if (product.discount_type === 'percent') {
            const discountPercent = parseFloat(product.discount_value);
            discountAmount = price * (discountPercent / 100);
            finalPrice = price - discountAmount;
        } else if (product.discount_type === 'fixed') {
            discountAmount = parseFloat(product.discount_value);
            finalPrice = price - discountAmount;
        }
    }

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        router.post(route('cart.add'), {
            product_id: product.id,
            quantity: 1,
            color_id: null,
            size_id: null
        }, {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                setIsAdded(true);
                setTimeout(() => {
                    setIsAdded(false);
                }, 2000);
            }
        });
    };

    const handleBuyNow = (e) => {
        e.preventDefault();
        e.stopPropagation();
        router.post(route('cart.add'), {
            product_id: product.id,
            quantity: 1,
            color_id: null,
            size_id: null
        }, {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                router.get(route('checkout.index'));
            }
        });
    };

    const badgeLabel = product.is_offered ? 'Offered Items' : 'Best Selling';
    const badgeBg = product.is_offered ? '#f97316' : '#ef4444';

    const BadgeIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2c0 0-5 4.5-5 9a5 5 0 0010 0c0-4.5-5-9-5-9zm0 14a3 3 0 01-3-3c0-2.5 3-6 3-6s3 3.5 3 6a3 3 0 01-3 3z"/>
        </svg>
    );

    const CartIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
    );

    const BagIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
    );

    return (
        <>
            {/* ── MOBILE CARD ── */}
            <Link
                href={route('product.show', product.slug)}
                className="md:hidden group flex flex-col h-full w-full cursor-pointer relative bg-white pb-1"
                style={{ fontFamily: "'DM Sans', 'Hind Siliguri', sans-serif" }}
            >
                <div
                    className="relative rounded-2xl overflow-hidden aspect-[4/5] mb-3 shrink-0"
                    style={{
                        backgroundColor: '#F8F8F8', 
                        boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                    }}
                >
                    <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none rounded-2xl"
                        style={{
                            background: 'linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 60%)',
                        }}
                    />

                    {product.thumbnail ? (
                        <img
                            src={`/storage/${product.thumbnail}`}
                            alt={product.name}
                            loading="lazy"
                            className="w-full h-full object-contain transition-all duration-700 ease-out group-hover:scale-[1.06]"
                            style={{ mixBlendMode: 'multiply' }}
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-300 text-sm font-medium tracking-widest uppercase">
                            No Image
                        </div>
                    )}

                    <div
                        className="absolute top-2 right-2 z-10 flex items-center gap-1 text-white text-[10px] font-semibold px-2.5 py-1 rounded-md shadow"
                        style={{ backgroundColor: badgeBg }}
                    >
                        <BadgeIcon />
                        <span>{badgeLabel}</span>
                    </div>

                    <div
                        className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 whitespace-nowrap text-xs font-semibold px-4 py-1.5 rounded-full pointer-events-none"
                        style={{
                            background: 'rgba(255,255,255,0.92)',
                            color: '#2d5a27',
                            backdropFilter: 'blur(6px)',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
                            letterSpacing: '0.04em',
                        }}
                    >
                        View Product →
                    </div>
                </div>

                <div className="px-1 flex-1 flex flex-col">
                    {/* STRICT HEIGHT TITLE: Locks height to exactly 2 lines worth of space */}
                    <h3
                        className="font-semibold text-sm leading-snug line-clamp-2 h-[44px] group-hover:opacity-60 transition-opacity duration-200 overflow-hidden"
                        style={{ color: '#1a3a1a', letterSpacing: '-0.01em' }}
                    >
                        {product.name}
                    </h3>

                    {/* STRICT HEIGHT PRICING: Locks height to prevent shifting when discounts exist */}
                    <div className="mt-1 h-[48px] flex flex-col justify-end">
                        <div className="flex items-end gap-1.5 flex-wrap">
                            <span
                                className="font-bold text-lg leading-none"
                                style={{ color: '#1a3a1a', letterSpacing: '-0.02em' }}
                            >
                                ৳{finalPrice.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}
                            </span>
                            {hasDiscount && (
                                <span
                                    className="text-xs font-medium line-through leading-none pb-[1px]"
                                    style={{ color: '#888', textDecorationColor: '#ccc' }}
                                >
                                    ৳{price.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}
                                </span>
                            )}
                            {hasDiscount && (
                                <span className="text-[10px] font-bold ml-auto leading-none pb-[2px]" style={{ color: '#56ab2f' }}>
                                    Save ৳{discountAmount.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* BUTTON WRAPPER: mt-auto guarantees bottom alignment perfectly */}
                    <div className="mt-auto pt-3 z-20">
                        <button
                            onClick={handleAddToCart}
                            className={`w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg border font-bold text-xs transition-all duration-200 cursor-pointer ${
                                isAdded 
                                ? 'bg-green-50 border-green-500 text-green-700' 
                                : 'bg-white border-gray-300 text-[#1a3a1a] hover:bg-[#f4faf0] hover:border-[#c8e6c0] hover:text-[#2d5a27]'
                            }`}
                        >
                            {isAdded ? (
                                <>
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path></svg>
                                    Added!
                                </>
                            ) : (
                                <>
                                    <CartIcon />
                                    Add To Cart
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </Link>

            {/* ── DESKTOP CARD ── */}
            <div
                className="hidden md:flex group relative flex-row bg-white rounded-2xl overflow-hidden w-full h-full border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                style={{ fontFamily: "'DM Sans', 'Hind Siliguri', sans-serif" }}
            >
                <div
                    className="absolute top-3 right-3 z-10 flex items-center gap-1 text-white text-[11px] font-semibold px-3 py-1 rounded-md shadow"
                    style={{ backgroundColor: badgeBg }}
                >
                    <BadgeIcon />
                    <span>{badgeLabel}</span>
                </div>

                <Link
                    href={route('product.show', product.slug)}
                    className="flex-shrink-0 flex items-end justify-center rounded-l-2xl overflow-hidden"
                    style={{ width: '280px', minHeight: '260px' }} 
                >
                    {product.thumbnail ? (
                        <img
                            src={`/storage/${product.thumbnail}`}
                            alt={product.name}
                            loading="lazy"
                            className="object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500 ease-out w-full h-full"
                        />
                    ) : (
                        <span className="text-gray-300 text-xs font-medium uppercase tracking-widest mb-10">No Image</span>
                    )}
                </Link>

                <div className="flex flex-col flex-1 py-5 pr-5 min-w-0">
                    <Link href={route('product.show', product.slug)}>
                        <h3
                            className="font-semibold leading-snug line-clamp-2 h-[56px] transition-colors duration-200 overflow-hidden"
                            style={{ color: '#1a1a1a', fontSize: '1.15rem' }}
                            onMouseEnter={e => e.target.style.color='#f97316'}
                            onMouseLeave={e => e.target.style.color='#1a1a1a'}
                        >
                            {product.name}
                        </h3>
                    </Link>

                    {/* STRICT HEIGHT PRICING Desktop */}
                    <div className="mt-2 h-[64px] flex flex-col justify-center">
                        <div className="flex items-baseline gap-3">
                            <span className="font-bold text-2xl leading-none" style={{ color: '#f97316' }}> 
                                ৳{finalPrice.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}
                            </span>
                            {hasDiscount && (
                                <span className="text-sm font-normal line-through leading-none" style={{ color: '#aaa' }}>
                                    ৳{price.toLocaleString('en-IN')}
                                </span>
                            )}
                        </div>
                        <div className="h-[24px] mt-2 flex items-center">
                            {hasDiscount && (
                                <span
                                    className="inline-block text-xs font-semibold px-3 py-1 rounded-full leading-none"
                                    style={{ backgroundColor: '#bbf7d0', color: '#15803d' }}
                                >
                                    Save ৳{discountAmount.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* BUTTON WRAPPER: mt-auto guarantees bottom alignment */}
                    <div className="mt-auto pt-4 flex items-center gap-3 z-20">
                        <button
                            onClick={handleAddToCart}
                            className={`flex items-center justify-center gap-2 px-5 py-3 rounded-lg border font-medium text-sm transition-all duration-200 cursor-pointer whitespace-nowrap ${
                                isAdded 
                                ? 'bg-green-50 border-green-500 text-green-700' 
                                : 'bg-white border-gray-300 text-[#1a3a1a] hover:bg-[#f4faf0] hover:border-[#c8e6c0] hover:text-[#2d5a27]'
                            }`}
                        >
                            {isAdded ? (
                                <>
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                    Added!
                                </>
                            ) : (
                                <>
                                    <CartIcon />
                                    Add To Cart
                                </>
                            )}
                        </button>

                        <button
                            onClick={handleBuyNow}
                            className="flex items-center justify-center gap-2 px-5 py-3 rounded-lg font-medium text-sm text-white transition-all duration-200 hover:opacity-90 hover:shadow-md cursor-pointer whitespace-nowrap"
                            style={{ background: 'linear-gradient(90deg, #2d5a27, #3a7a30)' }}
                        >
                            <BagIcon />
                            Buy now
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}