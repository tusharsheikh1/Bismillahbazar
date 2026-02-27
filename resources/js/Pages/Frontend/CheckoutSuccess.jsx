import FrontendLayout from '@/Layouts/Frontend/Layout';
import { Head, Link } from '@inertiajs/react';

export default function CheckoutSuccess({ order }) {
    const formatBDT = (amount) => {
        return new Intl.NumberFormat('en-IN', {
            maximumFractionDigits: 0,
        }).format(amount);
    };

    const paymentMethodTranslate = (method) => {
        if (method === 'cod') return 'ক্যাশ অন ডেলিভারি (COD)';
        if (method === 'online') return 'অনলাইন পেমেন্ট';
        return method;
    };

    return (
        <FrontendLayout>
            <Head title="অর্ডার সফল হয়েছে | SHOP.CO" />

            {/* Main Container: Removed min-h-screen so it flows perfectly between Navbar and Footer */}
            <div 
                className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20"
                style={{ fontFamily: "'Hind Siliguri', sans-serif" }}
            >
                <div className="bg-white shadow-sm border border-gray-200 rounded-2xl overflow-hidden">
                    
                    {/* Success Header (Clean & Minimal to match theme) */}
                    <div className="p-8 md:p-12 text-center border-b border-gray-100">
                        <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            ধন্যবাদ! আপনার অর্ডারটি সফল হয়েছে
                        </h1>
                        <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                            আমরা আপনার অর্ডারটি পেয়েছি এবং খুব শীঘ্রই ডেলিভারির ব্যবস্থা করছি। আপনার পণ্যটি <span className="font-semibold text-gray-700">৩ থেকে ৫ কর্মদিবসের</span> মধ্যে আপনার ঠিকানায় পৌঁছে যাবে।
                        </p>
                    </div>

                    {/* Order Details & Address Section */}
                    <div className="p-8 md:p-12 bg-gray-50/50">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                            
                            {/* Order Summary */}
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-6 pb-3 border-b border-gray-200">
                                    অর্ডারের সারসংক্ষেপ
                                </h3>
                                <div className="space-y-4 text-base md:text-lg">
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-500 font-medium">অর্ডার নম্বর:</span>
                                        <span className="font-bold text-gray-900 bg-white px-3 py-1 border border-gray-200 rounded-md tracking-wider shadow-sm">
                                            {order.order_number}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-500 font-medium">পেমেন্ট মেথড:</span>
                                        <span className="font-semibold text-gray-800">
                                            {paymentMethodTranslate(order.payment_method)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center pt-4 border-t border-gray-200 mt-2">
                                        <span className="text-gray-700 font-bold">সর্বমোট:</span>
                                        <span className="font-bold text-xl md:text-2xl text-green-600">
                                            ৳ {formatBDT(order.total_amount)}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Delivery Address */}
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-6 pb-3 border-b border-gray-200">
                                    ডেলিভারি ঠিকানা
                                </h3>
                                <div className="space-y-3 bg-white p-5 rounded-xl border border-gray-200 shadow-sm text-base">
                                    <p className="text-gray-900 font-bold flex items-center gap-3">
                                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                                        {order.customer_name}
                                    </p>
                                    <p className="text-gray-600 flex items-center gap-3">
                                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                        {order.customer_phone}
                                    </p>
                                    <p className="text-gray-600 flex items-start gap-3 mt-1">
                                        <svg className="w-5 h-5 text-gray-400 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                        <span>
                                            {order.shipping_address}<br/>
                                            <span className="font-semibold text-gray-800">{order.shipping_area}</span>
                                        </span>
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="p-8 md:p-10 bg-white border-t border-gray-100">
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            {/* Invoice Button */}
                            <a 
                                href={route('checkout.invoice', order.id)} 
                                target="_blank"
                                rel="noreferrer"
                                className="w-full sm:w-auto flex justify-center items-center gap-2 bg-white border-2 border-gray-900 text-gray-900 px-8 py-3.5 rounded-full font-bold text-lg hover:bg-gray-50 transition"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                                ইনভয়েস দেখুন
                            </a>

                            {/* Continue Shopping Button */}
                            <Link 
                                href={route('shop')} 
                                className="w-full sm:w-auto text-center bg-black text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-800 transition shadow-md"
                            >
                                আরও কেনাকাটা করুন
                            </Link>

                            {/* View Orders (if logged in) */}
                            {order.user_id && (
                                <Link 
                                    href={route('user.orders')} 
                                    className="w-full sm:w-auto text-center bg-gray-100 text-gray-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-200 transition"
                                >
                                    আমার অর্ডারগুলো
                                </Link>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </FrontendLayout>
    );
}