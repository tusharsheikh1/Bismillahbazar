// resources/js/Pages/Admin/Products/Index.jsx

import AdminLayout from '@/Layouts/Admin/Layout';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import { 
    PlusIcon, 
    PencilSquareIcon, 
    TrashIcon, 
    MagnifyingGlassIcon,
    ExclamationTriangleIcon,
    ArchiveBoxIcon,
    EyeIcon
} from '@heroicons/react/24/outline';

export default function Index({ products, filters, stats, queryParams = null }) {
    const { delete: destroy } = useForm();
    const [search, setSearch] = useState(filters.search || '');
    
    // Default query params if none exist
    queryParams = queryParams || {};

    // Handle Search with debounce-like behavior
    useEffect(() => {
        const timer = setTimeout(() => {
            router.get(
                route('admin.products.index'), 
                { ...queryParams, search }, // Preserve existing sort params while searching
                { preserveState: true, replace: true }
            );
        }, 500);
        return () => clearTimeout(timer);
    }, [search]);

    const sortChanged = (name) => {
        if (name === queryParams.sort_field) {
            queryParams.sort_direction = queryParams.sort_direction === 'asc' ? 'desc' : 'asc';
        } else {
            queryParams.sort_field = name;
            queryParams.sort_direction = 'asc';
        }
        
        // Refresh the page with the new sort parameters and current search
        router.get(route('admin.products.index'), { ...queryParams, search });
    };

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this product? This action cannot be undone.')) {
            destroy(route('admin.products.destroy', id));
        }
    };

    // Helper to render Sort Icons
    const SortIcon = ({ field }) => {
        if (field !== queryParams.sort_field) return (
            <div className="flex flex-col ml-2 opacity-20">
                <svg className="w-2 h-2" fill="currentColor" viewBox="0 0 20 20"><path d="M5 15l5-5 5 5H5z" /></svg>
                <svg className="w-2 h-2" fill="currentColor" viewBox="0 0 20 20"><path d="M15 5l-5 5-5-5h10z" /></svg>
            </div>
        );
        
        return queryParams.sort_direction === 'asc' ? (
            <svg className="w-3 h-3 ml-2 text-indigo-600" fill="currentColor" viewBox="0 0 20 20"><path d="M5 15l5-5 5 5H5z" /></svg>
        ) : (
            <svg className="w-3 h-3 ml-2 text-indigo-600" fill="currentColor" viewBox="0 0 20 20"><path d="M15 5l-5 5-5-5h10z" /></svg>
        );
    };

    const getStockBadge = (product) => {
        if (product.has_variants) return <span className="text-gray-500 italic text-xs whitespace-nowrap">Multi-variant</span>;
        
        const qty = product.stock_quantity;
        if (qty <= 0) return <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-[10px] font-bold uppercase whitespace-nowrap">Out of Stock</span>;
        if (qty < 10) return <span className="px-2 py-1 bg-amber-100 text-amber-700 rounded-full text-[10px] font-bold uppercase whitespace-nowrap">Low Stock: {qty}</span>;
        return <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-[10px] font-bold uppercase whitespace-nowrap">In Stock: {qty}</span>;
    };

    return (
        <AdminLayout>
            <Head title="Products Management" />

            <div className="py-6 px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Products</h1>
                        <p className="mt-1 text-sm text-gray-600">Manage your inventory, pricing, and product details.</p>
                    </div>
                    <div>
                        <Link 
                            href={route('admin.products.create')} 
                            className="inline-flex w-full justify-center md:w-auto items-center px-4 py-2.5 bg-indigo-600 border border-transparent rounded-lg font-semibold text-white hover:bg-indigo-700 transition duration-150 shadow-sm"
                        >
                            <PlusIcon className="w-5 h-5 mr-2" />
                            Add New Product
                        </Link>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 mb-8">
                    <div className="bg-white overflow-hidden shadow-sm rounded-lg border border-gray-100">
                        <div className="p-5 flex items-center">
                            <div className="bg-indigo-50 p-3 rounded-md"><ArchiveBoxIcon className="h-6 w-6 text-indigo-600" /></div>
                            <div className="ml-5"><p className="text-sm font-medium text-gray-500 truncate">Total Products</p><p className="text-2xl font-bold text-gray-900">{stats.total}</p></div>
                        </div>
                    </div>
                    <div className="bg-white overflow-hidden shadow-sm rounded-lg border border-gray-100">
                        <div className="p-5 flex items-center">
                            <div className="bg-amber-50 p-3 rounded-md"><ExclamationTriangleIcon className="h-6 w-6 text-amber-600" /></div>
                            <div className="ml-5"><p className="text-sm font-medium text-gray-500 truncate">Low Stock Items</p><p className="text-2xl font-bold text-gray-900">{stats.low_stock}</p></div>
                        </div>
                    </div>
                    <div className="bg-white overflow-hidden shadow-sm rounded-lg border border-gray-100">
                        <div className="p-5 flex items-center">
                            <div className="bg-red-50 p-3 rounded-md"><TrashIcon className="h-6 w-6 text-red-600" /></div>
                            <div className="ml-5"><p className="text-sm font-medium text-gray-500 truncate">Out of Stock</p><p className="text-2xl font-bold text-gray-900">{stats.out_of_stock}</p></div>
                        </div>
                    </div>
                </div>

                {/* Table Filters */}
                <div className="bg-white rounded-xl md:rounded-b-none border border-gray-200 p-4 md:border-b-0 shadow-sm">
                    <div className="relative w-full md:max-w-sm">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-gray-50 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
                            placeholder="Search products by name or SKU..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                {/* --- MOBILE CARD VIEW (Visible only on mobile) --- */}
                <div className="md:hidden flex flex-col gap-4 mt-4">
                    {products.length > 0 ? products.map((product) => (
                        <div key={product.id} className="bg-white shadow-sm border border-gray-200 rounded-xl p-4 flex flex-col gap-4">
                            
                            {/* Top: Image & Basic Info */}
                            <div className="flex gap-4 items-start">
                                <div className="h-16 w-16 flex-shrink-0">
                                    {product.thumbnail ? (
                                        <img className="h-16 w-16 rounded-lg object-cover border border-gray-200" src={`/storage/${product.thumbnail}`} alt="" />
                                    ) : (
                                        <div className="h-16 w-16 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 font-bold text-xs text-center">NO<br/>IMG</div>
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-sm font-bold text-gray-900 leading-tight">{product.name}</h3>
                                    <p className="text-xs text-gray-500 mt-0.5">SKU: {product.sku || 'N/A'}</p>
                                    <div className="mt-2 flex items-center gap-2 flex-wrap">
                                        <span className="text-sm font-bold text-gray-900">৳{parseFloat(product.price).toLocaleString()}</span>
                                        <span className={`px-2 py-0.5 inline-flex text-[10px] leading-tight font-bold rounded-md border 
                                            ${product.type === 'general' ? 'bg-blue-50 text-blue-700 border-blue-100' : 
                                              product.type === 'book' ? 'bg-purple-50 text-purple-700 border-purple-100' : 'bg-green-50 text-green-700 border-green-100'}`}>
                                            {product.type.toUpperCase()}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Middle: Category & Status */}
                            <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                                <div className="text-xs text-gray-600 truncate max-w-[50%]">
                                    <span className="text-gray-400">Category:</span><br/>
                                    {product.categories?.[0]?.name || 'Uncategorized'}
                                </div>
                                <div className="text-right">
                                    {getStockBadge(product)}
                                </div>
                            </div>

                            {/* Bottom: Actions */}
                            <div className="flex justify-end gap-2 border-t border-gray-100 pt-3">
                                <button title="Quick View" className="p-2 text-gray-500 hover:text-indigo-600 bg-gray-50 hover:bg-indigo-50 rounded-lg transition-colors">
                                    <EyeIcon className="w-5 h-5" />
                                </button>
                                <Link 
                                    href={route('admin.products.edit', product.id)} 
                                    className="p-2 text-gray-500 hover:text-blue-600 bg-gray-50 hover:bg-blue-50 rounded-lg transition-colors"
                                    title="Edit Product"
                                >
                                    <PencilSquareIcon className="w-5 h-5" />
                                </Link>
                                <button 
                                    onClick={() => handleDelete(product.id)} 
                                    className="p-2 text-gray-500 hover:text-red-600 bg-gray-50 hover:bg-red-50 rounded-lg transition-colors"
                                    title="Delete Product"
                                >
                                    <TrashIcon className="w-5 h-5" />
                                </button>
                            </div>

                        </div>
                    )) : (
                        <div className="bg-white p-8 text-center rounded-xl border border-gray-200 shadow-sm">
                            <div className="flex flex-col items-center">
                                <ArchiveBoxIcon className="h-12 w-12 text-gray-300 mb-3" />
                                <p className="text-base font-medium text-gray-900">No products found</p>
                                <p className="text-sm text-gray-500">Try adjusting your search filters.</p>
                            </div>
                        </div>
                    )}
                </div>

                {/* --- DESKTOP TABLE VIEW (Hidden on mobile) --- */}
                <div className="hidden md:block bg-white overflow-x-auto shadow-sm border border-gray-200 rounded-b-xl">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th 
                                    onClick={() => sortChanged('name')}
                                    className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                                >
                                    <div className="flex items-center">
                                        Product Info <SortIcon field="name" />
                                    </div>
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                    Category & Type
                                </th>
                                <th 
                                    onClick={() => sortChanged('price')}
                                    className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                                >
                                    <div className="flex items-center">
                                        Price <SortIcon field="price" />
                                    </div>
                                </th>
                                <th 
                                    onClick={() => sortChanged('stock_quantity')}
                                    className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                                >
                                    <div className="flex items-center">
                                        Inventory Status <SortIcon field="stock_quantity" />
                                    </div>
                                </th>
                                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {products.length > 0 ? products.map((product) => (
                                <tr key={product.id} className="hover:bg-gray-50 transition-colors duration-150">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="h-12 w-12 flex-shrink-0">
                                                {product.thumbnail ? (
                                                    <img className="h-12 w-12 rounded-lg object-cover border border-gray-200" src={`/storage/${product.thumbnail}`} alt="" />
                                                ) : (
                                                    <div className="h-12 w-12 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 font-bold text-xs">NO IMG</div>
                                                )}
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-bold text-gray-900">{product.name}</div>
                                                <div className="text-xs text-gray-500">SKU: {product.sku || 'N/A'}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm text-gray-900">{product.categories?.[0]?.name || 'Uncategorized'}</div>
                                        <div className="mt-1">
                                            <span className={`px-2 py-0.5 inline-flex text-[10px] leading-4 font-bold rounded-md border 
                                                ${product.type === 'general' ? 'bg-blue-50 text-blue-700 border-blue-100' : 
                                                  product.type === 'book' ? 'bg-purple-50 text-purple-700 border-purple-100' : 'bg-green-50 text-green-700 border-green-100'}`}>
                                                {product.type.toUpperCase()}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm font-bold text-gray-900">৳{parseFloat(product.price).toLocaleString()}</div>
                                        <div className="text-[10px] text-gray-500">+{product.weight}kg weight</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        {getStockBadge(product)}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <div className="flex justify-end space-x-2">
                                            <button title="Quick View" className="p-2 text-gray-400 hover:text-indigo-600 transition-colors">
                                                <EyeIcon className="w-5 h-5" />
                                            </button>
                                            <Link 
                                                href={route('admin.products.edit', product.id)} 
                                                className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                                                title="Edit Product"
                                            >
                                                <PencilSquareIcon className="w-5 h-5" />
                                            </Link>
                                            <button 
                                                onClick={() => handleDelete(product.id)} 
                                                className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                                                title="Delete Product"
                                            >
                                                <TrashIcon className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                                        <div className="flex flex-col items-center">
                                            <ArchiveBoxIcon className="h-12 w-12 text-gray-200 mb-4" />
                                            <p className="text-lg font-medium">No products found</p>
                                            <p className="text-sm">Try adjusting your search or add a new product.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

            </div>
        </AdminLayout>
    );
}