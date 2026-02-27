// resources/js/Pages/Frontend/Cart.jsx
import FrontendLayout from '@/Layouts/Frontend/Layout';
import { Head, Link, useForm } from '@inertiajs/react';
// ConfirmModal থেকে ফাংশনগুলো ইম্পোর্ট করা হলো
import { confirmAction, closeConfirm, setConfirmProcessing } from '@/Components/ConfirmModal';
// ProductCard ইম্পোর্ট করা হলো
import ProductCard from '@/Components/ProductCard'; 

export default function Cart({ cart, shippingMethods, cartDetails, suggestedProducts = [] }) {
    const { patch, delete: destroy } = useForm();

    const updateQuantity = (cartKey, newQty) => {
        if (newQty < 1) return;
        patch(route('cart.update', { cart_key: cartKey, quantity: newQty }), {
            preserveScroll: true
        });
    };

    // গ্লোবাল কনফার্মেশন মডাল ব্যবহার করে আইটেম রিমুভ করার ফাংশন
    const removeItem = (cartKey) => {
        confirmAction({
            title: 'আইটেমটি মুছে ফেলবেন?',
            message: 'আপনি কি নিশ্চিত যে আপনি এই আইটেমটি কার্ট থেকে মুছে ফেলতে চান?',
            confirmText: 'হ্যাঁ, মুছে ফেলুন',
            cancelText: 'বাতিল করুন',
            isDanger: true, // লাল রঙের ডিলিট বাটনের জন্য
            onConfirm: () => {
                setConfirmProcessing(true); // বাটনে লোডিং স্পিনার শুরু
                
                destroy(route('cart.remove', { cart_key: cartKey }), {
                    preserveScroll: true,
                    onSuccess: () => {
                        closeConfirm(); // সফলভাবে রিমুভ হলে মডাল বন্ধ হবে
                    },
                    onFinish: () => {
                        setConfirmProcessing(false); // কাজ শেষে লোডিং বন্ধ হবে
                    }
                });
            }
        });
    };

    // --- Dynamic Calculations ---
    const subtotal = Object.values(cart).reduce((acc, item) => {
        const base = parseFloat(item.base_price || item.price);
        return acc + (base * item.quantity);
    }, 0);

    const totalFinalItems = Object.values(cart).reduce((acc, item) => {
        return acc + (parseFloat(item.price) * item.quantity);
    }, 0);

    const totalDiscount = subtotal - totalFinalItems;
    const grandTotal = totalFinalItems;

    // --- Free Shipping Threshold Logic (For Progress Bar) ---
    // কার্ট পেজে সাধারণত প্রথম শিপিং মেথডটিকে (যেমন: ইনসাইড ঢাকা) ডিফল্ট হিসেবে ধরা হয়
    const defaultShipping = shippingMethods?.length > 0 ? shippingMethods[0] : null;
    const threshold = defaultShipping ? parseFloat(defaultShipping.free_delivery_threshold) : 0;
    const isFreeByThreshold = threshold > 0 && totalFinalItems >= threshold;
    const isFreeByCoupon = cartDetails?.hasFreeShipping;

    return (
        <FrontendLayout>
            <Head title="আপনার কার্ট | BismillahBazar" />

            <div 
                className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16"
                style={{ fontFamily: "'Hind Siliguri', 'DM Sans', sans-serif" }}
            >
                {Object.keys(cart).length > 0 ? (
                    <>
                        <h1 className="text-3xl lg:text-4xl font-black uppercase tracking-tighter mb-8 lg:mb-12">আপনার কার্ট</h1>
                        <div className="flex flex-col lg:flex-row gap-8">
                            
                            {/* 1. Item List */}
                            <div className="flex-1 space-y-4 border border-gray-100 rounded-[20px] p-4 lg:p-6 h-fit bg-white">
                                {Object.entries(cart).map(([key, item]) => (
                                    <div key={key} className="flex gap-4 border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                                        <div className="w-24 h-24 sm:w-32 sm:h-32 bg-[#F0F0F0] rounded-[10px] overflow-hidden shrink-0">
                                            <img 
                                                src={`/storage/${item.thumbnail}`} 
                                                alt={item.name} 
                                                className="w-full h-full object-contain mix-blend-multiply" 
                                            />
                                        </div>

                                        <div className="flex-1 flex flex-col justify-between py-1">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h3 className="font-bold text-lg leading-tight mb-1">{item.name}</h3>
                                                    {item.options?.size && <p className="text-sm text-gray-500">সাইজ: <span className="text-gray-900">{item.options.size}</span></p>}
                                                    {item.options?.color && <p className="text-sm text-gray-500">রঙ: <span className="text-gray-900">{item.options.color}</span></p>}
                                                </div>
                                                <button type="button" onClick={() => removeItem(key)} className="text-[#FF3333] hover:text-red-700 transition" title="মুছে ফেলুন">
                                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                                </button>
                                            </div>

                                            <div className="flex justify-between items-end mt-2">
                                                <div className="flex flex-col">
                                                    <span className="font-bold text-xl leading-none">৳{parseFloat(item.price).toLocaleString('en-IN')}</span>
                                                    {item.base_price && parseFloat(item.base_price) > parseFloat(item.price) && (
                                                        <span className="text-sm text-gray-400 line-through mt-1">
                                                            ৳{parseFloat(item.base_price).toLocaleString('en-IN')}
                                                        </span>
                                                    )}
                                                </div>
                                                
                                                <div className="flex items-center bg-[#F0F0F0] rounded-full px-4 py-2 gap-4">
                                                    <button type="button" onClick={() => updateQuantity(key, item.quantity - 1)} className="text-xl font-medium">-</button>
                                                    <span className="font-semibold text-sm w-4 text-center">{item.quantity}</span>
                                                    <button type="button" onClick={() => updateQuantity(key, item.quantity + 1)} className="text-xl font-medium">+</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* 2. Order Summary */}
                            <div className="lg:w-[400px]">
                                <div className="border border-gray-100 rounded-[20px] p-6 sticky top-24 bg-white shadow-sm">
                                    <h2 className="text-xl font-bold mb-6">অর্ডারের সারসংক্ষেপ</h2>
                                    
                                    <div className="space-y-4 mb-6">
                                        <div className="flex justify-between text-gray-500">
                                            <span>সাবটোটাল</span>
                                            <span className="text-black font-bold">৳{subtotal.toLocaleString('en-IN')}</span>
                                        </div>
                                        
                                        {totalDiscount > 0 && (
                                            <div className="flex justify-between text-gray-500">
                                                <span>ডিসকাউন্ট</span>
                                                <span className="text-[#FF3333] font-bold">-৳{totalDiscount.toLocaleString('en-IN')}</span>
                                            </div>
                                        )}

                                        {/* --- Dynamic Free Shipping Progress Bar --- */}
                                        {threshold > 0 && (
                                            <div className="py-2">
                                                {!isFreeByThreshold && !isFreeByCoupon ? (
                                                    <div className="bg-green-50/70 rounded-xl p-4 border border-green-100">
                                                        <p className="text-xs text-green-800 font-medium mb-2.5 text-center">
                                                            আর মাত্র <span className="font-bold text-[#2d5a27]">৳{(threshold - totalFinalItems).toLocaleString('en-IN')}</span> টাকার কেনাকাটা করলে পাচ্ছেন <span className="font-bold">ফ্রি ডেলিভারি!</span>
                                                        </p>
                                                        <div className="w-full bg-green-100 rounded-full h-2 overflow-hidden">
                                                            <div 
                                                                className="bg-[#2d5a27] h-2 rounded-full transition-all duration-700 ease-out" 
                                                                style={{ width: `${Math.min((totalFinalItems / threshold) * 100, 100)}%` }}
                                                            ></div>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <div className="bg-green-50 rounded-xl p-3 border border-green-100 text-center">
                                                        <p className="text-xs text-green-800 font-bold">
                                                            🎉 অভিনন্দন! আপনি ফ্রি ডেলিভারি উপভোগ করছেন।
                                                        </p>
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        <div className="border-t border-gray-100 pt-4 flex justify-between">
                                            <span className="text-lg font-medium">সর্বমোট</span>
                                            <span className="text-xl font-bold">৳{grandTotal.toLocaleString('en-IN')}</span>
                                        </div>
                                    </div>

                                    {/* Primary Checkout Button */}
                                    <Link 
                                        href={route('checkout.index')} 
                                        className="w-full text-white rounded-full py-4 font-bold flex items-center justify-center gap-2 hover:opacity-90 transition shadow-lg shadow-green-900/20"
                                        style={{ background: 'linear-gradient(90deg, #2d5a27, #3a7a30)' }}
                                    >
                                        চেকআউট করুন
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                                    </Link>

                                    {/* Secondary Continue Shopping Button */}
                                    <Link 
                                        href={route('shop')} 
                                        className="w-full mt-3 text-[#2d5a27] bg-white border-2 border-[#2d5a27] rounded-full py-3.5 font-bold flex items-center justify-center gap-2 hover:bg-[#f4faf0] transition"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                                        আরও কেনাকাটা করুন
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* 3. Product Suggestions Section using ProductCard */}
                        {suggestedProducts && suggestedProducts.length > 0 && (
                            <div className="mt-16 border-t border-gray-100 pt-12">
                                <h2 className="text-2xl font-bold mb-6 text-[#1a3a1a]">আপনার জন্য আরও কিছু সাজেশন</h2>
                                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                                    {suggestedProducts.map((product) => (
                                        <ProductCard key={product.id} product={product} />
                                    ))}
                                </div>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="text-center py-20 border border-dashed border-gray-200 rounded-[20px] bg-white">
                        <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 11-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                        <h2 className="text-xl font-bold mb-2">আপনার কার্ট সম্পূর্ণ খালি</h2>
                        <p className="text-gray-500 mb-8">কার্টে কিছু যোগ করুন!</p>
                        <Link 
                            href={route('shop')} 
                            className="inline-block text-white px-10 py-3 rounded-full font-medium hover:opacity-90 transition shadow-lg shadow-green-900/20"
                            style={{ background: 'linear-gradient(90deg, #2d5a27, #3a7a30)' }}
                        >
                            শপে ফিরে যান
                        </Link>
                    </div>
                )}
            </div>
        </FrontendLayout>
    );
}