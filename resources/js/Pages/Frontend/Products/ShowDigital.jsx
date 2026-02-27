// resources/js/Pages/Frontend/Products/ShowDigital.jsx
import FrontendLayout from '@/Layouts/Frontend/Layout';
import ProductCard from '@/Components/ProductCard';
import { Head, Link, useForm } from '@inertiajs/react';

export default function ShowDigital({ product, relatedProducts }) {
    // Cart logic using Inertia useForm hook
    const { post, processing } = useForm({
        product_id: product.id,
        quantity: 1,
        color_id: null,
        size_id: null,
        color_name: null,
        size_name: null,
    });

    const handleAddToCart = () => {
        post(route('cart.add'), {
            preserveScroll: true,
            onSuccess: () => {
                // You can add a toast notification here if you have one
            },
        });
    };

    const price = parseFloat(product.price);
    let finalPrice = price;
    if (product.discount_value > 0) {
        finalPrice = product.discount_type === 'percent' 
            ? price - (price * (parseFloat(product.discount_value) / 100))
            : price - parseFloat(product.discount_value);
    }

    return (
        <FrontendLayout>
            <Head title={`${product.name} | Digital`} />
            
            {/* Dynamic Multi-Category Breadcrumb */}
            <nav className="flex items-center text-xs sm:text-sm text-gray-500 mb-6 lg:mb-8 py-3 border-b overflow-x-auto whitespace-nowrap hide-scrollbar">
                <div className="flex items-center flex-nowrap">
                    <Link href={route('home')} className="hover:text-black transition">Home</Link>
                    <span className="mx-2 flex-shrink-0">/</span>
                    <Link href={route('shop')} className="hover:text-black transition">Store</Link>
                    
                    {product.categories?.map((cat) => (
                        <span key={cat.id} className="flex items-center flex-nowrap">
                            <span className="mx-2 flex-shrink-0">/</span>
                            <Link 
                                href={route('shop', { category: cat.id })} 
                                className="hover:text-black transition"
                            >
                                {cat.name}
                            </Link>
                        </span>
                    ))}
                    
                    <span className="mx-2 flex-shrink-0">/</span>
                    <span className="text-black font-medium truncate">{product.name}</span>
                </div>
            </nav>

            <div className="bg-white rounded-2xl lg:rounded-3xl border border-gray-100 shadow-sm overflow-hidden mb-12">
                <div className="flex flex-col lg:flex-row">
                    <div className="lg:w-1/2 bg-gradient-to-br from-blue-50 to-indigo-50 p-6 lg:p-10 flex items-center justify-center relative overflow-hidden">
                        <div className="relative z-10 w-full max-w-[280px] lg:max-w-md">
                            {product.thumbnail ? (
                                <img src={`/storage/${product.thumbnail}`} className="w-full rounded-xl shadow-2xl ring-1 ring-gray-900/5" alt={product.name} />
                            ) : (
                                <div className="w-full aspect-video bg-white rounded-xl shadow-xl flex items-center justify-center text-gray-400">Digital Product</div>
                            )}
                        </div>
                    </div>

                    <div className="lg:w-1/2 p-5 sm:p-8 lg:p-12 flex flex-col justify-center">
                        <div className="mb-4">
                            <span className="bg-indigo-100 text-indigo-700 text-[10px] lg:text-xs font-bold px-3 py-1.5 rounded-full uppercase">
                                Instant Download
                            </span>
                        </div>
                        
                        <h1 className="text-2xl sm:text-3xl lg:text-5xl font-black text-gray-900 leading-tight mb-4">{product.name}</h1>
                        
                        <p className="text-gray-600 text-sm lg:text-lg mb-8">
                            {product.short_description || "Get instant access to this digital product immediately after purchase."}
                        </p>

                        <div className="bg-gray-50 rounded-xl p-4 lg:p-6 mb-8 border border-gray-100">
                            <div className="flex items-center gap-4 mb-1">
                                <span className="text-3xl lg:text-4xl font-black text-gray-900">৳{finalPrice.toLocaleString()}</span>
                                {product.discount_value > 0 && (
                                    <span className="text-lg lg:text-xl text-gray-400 line-through">৳{price.toLocaleString()}</span>
                                )}
                            </div>
                            <p className="text-xs text-green-600 font-medium">Lifetime access included</p>
                        </div>

                        <button 
                            onClick={handleAddToCart}
                            disabled={processing}
                            className="w-full bg-indigo-600 text-white rounded-xl font-bold py-4 text-lg hover:bg-indigo-700 shadow-lg shadow-indigo-600/30 flex justify-center items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
                            {processing ? 'Processing...' : 'Add to Cart'}
                        </button>
                    </div>
                </div>
            </div>

            <div className="mb-12 lg:mb-20 grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                    <h3 className="text-xl font-bold text-gray-900 mb-6 border-b pb-3">Product Overview</h3>
                    <div className="prose prose-sm lg:prose-base max-w-none text-gray-600">
                        {product.description ? <div dangerouslySetInnerHTML={{ __html: product.description }} /> : <p>No further details available.</p>}
                    </div>
                </div>
                
                <div className="bg-gray-50 rounded-xl p-6 h-fit border border-gray-100">
                    <h4 className="font-bold text-gray-900 mb-4 uppercase text-xs">Highlights</h4>
                    <ul className="space-y-3 text-gray-600 text-sm">
                        <li className="flex items-center gap-2">✓ Instant Delivery</li>
                        <li className="flex items-center gap-2">✓ Secure Payment</li>
                        <li className="flex items-center gap-2">✓ 24/7 Support</li>
                    </ul>
                </div>
            </div>

            {relatedProducts.length > 0 && (
                <section className="mb-12">
                    <h2 className="text-xl lg:text-2xl font-bold text-gray-900 mb-6 border-b pb-3">More Digital Goods</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 lg:gap-6">
                        {relatedProducts.map(rel => <ProductCard key={rel.id} product={rel} />)}
                    </div>
                </section>
            )}
        </FrontendLayout>
    );
}