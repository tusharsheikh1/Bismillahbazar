import FrontendLayout from '@/Layouts/Frontend/Layout';
import { Head, useForm } from '@inertiajs/react';
import { useEffect } from 'react';

export default function Checkout({ cart, auth, shippingMethods, cartDetails }) {
    const { data, setData, post, processing, errors } = useForm({
        full_name: auth?.user ? auth.user.name : '',
        phone: '',
        address: '',
        shipping_method_id: shippingMethods.length > 0 ? shippingMethods[0].id : '',
        payment_method: 'cod',
        device_fingerprint: '', 
    });

    useEffect(() => {
        try {
            const { userAgent, language } = navigator;
            const { width, height, colorDepth } = screen;
            const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
            const fpString = `${userAgent}-${language}-${width}x${height}-${colorDepth}-${timeZone}`;
            setData('device_fingerprint', btoa(fpString).substring(0, 255)); 
        } catch (e) {
            console.error("Fingerprint generation failed");
        }
    }, []);

    // --- Dynamic Shipping Calculation ---
    const selectedMethod = shippingMethods.find(m => m.id == data.shipping_method_id);
    let shippingCharge = 0;

    if (selectedMethod) {
        if (cartDetails.hasFreeShipping || (selectedMethod.free_delivery_threshold && cartDetails.subtotal >= selectedMethod.free_delivery_threshold)) {
            shippingCharge = 0;
        } else {
            shippingCharge = parseFloat(selectedMethod.base_charge);
            if (cartDetails.totalWeight > selectedMethod.base_weight) {
                const extraWeight = Math.ceil(cartDetails.totalWeight - selectedMethod.base_weight);
                shippingCharge += extraWeight * parseFloat(selectedMethod.additional_charge_per_kg);
            }
        }
    }

    const grandTotal = cartDetails.subtotal + shippingCharge;

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('checkout.store'));
    };

    return (
        <FrontendLayout>
            <Head title="চেকআউট | SHOP.CO" />

            <div 
                className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16" 
                style={{ fontFamily: "'Hind Siliguri', sans-serif" }}
            >
                <h1 className="text-3xl lg:text-4xl font-black uppercase tracking-tighter mb-8 lg:mb-12 text-center lg:text-left">
                    চেকআউট
                </h1>

                <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                    
                    {/* Left Column: Form Sections */}
                    <div className="flex-1 space-y-8">
                        
                        {/* 1. Delivery Details */}
                        <div className="border border-gray-100 rounded-[20px] p-6 lg:p-8 bg-white shadow-sm">
                            <h2 className="text-xl font-bold mb-6">১. ডেলিভারি বিস্তারিত</h2>
                            <div className="space-y-5">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">পুরো নাম</label>
                                    <input 
                                        type="text" 
                                        value={data.full_name} 
                                        onChange={e => setData('full_name', e.target.value)} 
                                        className={`w-full bg-[#F0F0F0] border-none rounded-full py-3.5 px-6 text-sm focus:ring-1 focus:ring-[#2d5a27] transition-shadow ${errors.full_name ? 'ring-1 ring-red-500' : ''}`}
                                        placeholder="আপনার পুরো নাম লিখুন"
                                    />
                                    {errors.full_name && <p className="text-[#FF3333] text-xs mt-1 ml-4">{errors.full_name}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">মোবাইল নম্বর</label>
                                    <input 
                                        type="text" 
                                        value={data.phone} 
                                        onChange={e => setData('phone', e.target.value)} 
                                        className={`w-full bg-[#F0F0F0] border-none rounded-full py-3.5 px-6 text-sm focus:ring-1 focus:ring-[#2d5a27] transition-shadow ${errors.phone ? 'ring-1 ring-red-500' : ''}`}
                                        placeholder="01XXXXXXXXX"
                                    />
                                    {errors.phone && <p className="text-[#FF3333] text-xs mt-1 ml-4">{errors.phone}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">ডেলিভারি ঠিকানা</label>
                                    <textarea 
                                        value={data.address} 
                                        onChange={e => setData('address', e.target.value)} 
                                        rows="3" 
                                        className={`w-full bg-[#F0F0F0] border-none rounded-[20px] py-3.5 px-6 text-sm focus:ring-1 focus:ring-[#2d5a27] transition-shadow ${errors.address ? 'ring-1 ring-red-500' : ''}`}
                                        placeholder="বাসা নং, রাস্তা নং, এলাকা, থানা ও জেলা"
                                    ></textarea>
                                    {errors.address && <p className="text-[#FF3333] text-xs mt-1 ml-4">{errors.address}</p>}
                                </div>
                            </div>

                            <div className="mt-5">
                                <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">ডেলিভারি এলাকা</label>
                                <select 
                                    value={data.shipping_method_id} 
                                    onChange={e => setData('shipping_method_id', e.target.value)}
                                    className="w-full bg-[#F0F0F0] border-none rounded-full py-3.5 px-6 text-sm focus:ring-1 focus:ring-[#2d5a27] appearance-none transition-shadow cursor-pointer"
                                >
                                    {shippingMethods.map(method => (
                                        <option key={method.id} value={method.id}>
                                            {method.name} 
                                            {cartDetails.hasFreeShipping || (method.free_delivery_threshold && cartDetails.subtotal >= method.free_delivery_threshold)
                                                ? ' (ফ্রি ডেলিভারি)'
                                                : ` (৳${method.base_charge})`
                                            }
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Order Summary */}
                    <div className="lg:w-[400px]">
                        <div className="border border-gray-100 rounded-[20px] p-6 lg:p-8 bg-white shadow-sm sticky top-8">
                            <h2 className="text-xl font-bold mb-6">অর্ডার সারাংশ</h2>
                            
                            <div className="space-y-4 mb-6">
                                {Object.values(cart).map((item, index) => (
                                    <div key={index} className="flex gap-4 items-center">
                                        {/* Product Image */}
                                        <div className="w-12 h-12 bg-[#F0F0F0] rounded-[8px] overflow-hidden shrink-0 border border-gray-100">
                                            <img 
                                                src={`/storage/${item.thumbnail}`} 
                                                alt={item.name} 
                                                className="w-full h-full object-contain mix-blend-multiply" 
                                            />
                                        </div>
                                        
                                        {/* Name and Qty */}
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-gray-900 line-clamp-1">{item.name}</p>
                                            <p className="text-xs text-gray-500">পরিমাণ: {item.quantity}</p>
                                        </div>

                                        {/* Subtotal for this item */}
                                        <p className="text-sm font-bold shrink-0">৳{(item.price * item.quantity).toLocaleString()}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-3 py-6 border-y border-gray-100 mb-6">
                                <div className="flex justify-between text-gray-500">
                                    <span>সাবটোটাল</span>
                                    <span>৳{cartDetails.subtotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between items-center text-gray-500">
                                    <span>ডেলিভারি চার্জ {cartDetails.totalWeight > selectedMethod?.base_weight && shippingCharge > 0 && <span className="text-xs text-[#2d5a27]"> (অতিরিক্ত ওজনের চার্জ সহ)</span>}</span>
                                    <span>
                                        {shippingCharge === 0 ? <span className="text-green-600 font-bold">ফ্রি</span> : `৳${shippingCharge}`}
                                    </span>
                                </div>

                                {/* --- Free Delivery Progress Bar --- */}
                                {!cartDetails.hasFreeShipping && selectedMethod?.free_delivery_threshold > 0 && cartDetails.subtotal < selectedMethod.free_delivery_threshold && (
                                    <div className="bg-green-50/70 rounded-xl p-3 border border-green-100 mt-2">
                                        <p className="text-xs text-green-800 font-medium mb-2 text-center">
                                            আর মাত্র <span className="font-bold text-[#2d5a27]">৳{(selectedMethod.free_delivery_threshold - cartDetails.subtotal).toLocaleString()}</span> টাকার কেনাকাটা করলে পাচ্ছেন <span className="font-bold">ফ্রি ডেলিভারি!</span>
                                        </p>
                                        <div className="w-full bg-green-100 rounded-full h-1.5 overflow-hidden">
                                            <div 
                                                className="bg-[#2d5a27] h-1.5 rounded-full transition-all duration-500 ease-in-out" 
                                                style={{ width: `${Math.min((cartDetails.subtotal / selectedMethod.free_delivery_threshold) * 100, 100)}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                )}
                                
                                {/* Free Delivery Success Message */}
                                {(!cartDetails.hasFreeShipping && selectedMethod?.free_delivery_threshold > 0 && cartDetails.subtotal >= selectedMethod.free_delivery_threshold) && (
                                    <div className="bg-green-50 rounded-xl p-2 border border-green-100 mt-2 text-center">
                                        <p className="text-xs text-green-800 font-bold">
                                            🎉 অভিনন্দন! আপনি ফ্রি ডেলিভারি উপভোগ করছেন।
                                        </p>
                                    </div>
                                )}

                                <div className="border-t border-gray-100 pt-4 flex justify-between">
                                    <span className="text-lg font-medium">সর্বমোট</span>
                                    <span className="text-2xl font-black">৳{grandTotal.toLocaleString()}</span>
                                </div>
                                <div className="text-center text-xs text-gray-500 mt-2 bg-gray-50 p-2 rounded-md">
                                    পণ্য হাতে পেয়ে মূল্য পরিশোধ করুন (ক্যাশ অন ডেলিভারি)
                                </div>
                            </div>

                            <button 
                                type="submit" 
                                disabled={processing}
                                style={{ background: 'linear-gradient(90deg, #2d5a27, #3a7a30)' }}
                                className="w-full text-white rounded-full py-4 font-bold flex items-center justify-center gap-2 hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-lg shadow-green-900/20"
                            >
                                {processing ? 'প্রসেসিং হচ্ছে...' : 'অর্ডার কনফার্ম করুন'}
                                {!processing && (
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </FrontendLayout>
    );
}