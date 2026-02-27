import AdminLayout from '@/Layouts/Admin/Layout';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import axios from 'axios';

// =========================================================================
// Global Queue System for Sequential API Loading (Prevents Page Lag)
// =========================================================================

// 1. Queue for Live Steadfast Status
const steadfastQueue = [];
let isProcessingSteadfastQueue = false;

const processSteadfastQueue = async () => {
    if (isProcessingSteadfastQueue) return;
    isProcessingSteadfastQueue = true;

    while (steadfastQueue.length > 0) {
        const { orderId, callback } = steadfastQueue.shift();
        
        const cacheKey = `steadfast_status_${orderId}`;
        const cached = sessionStorage.getItem(cacheKey);
        if (cached !== null) {
            callback(cached);
            continue;
        }

        try {
            const res = await axios.get(route('admin.orders.steadfast.status', orderId));
            if (res.data.success) {
                try { sessionStorage.setItem(cacheKey, res.data.delivery_status); } catch(e){}
                callback(res.data.delivery_status);
            } else {
                callback('error');
            }
        } catch (err) {
            callback('error');
        }
    }
    isProcessingSteadfastQueue = false;
};

const enqueueSteadfastFetch = (orderId, callback) => {
    const cacheKey = `steadfast_status_${orderId}`;
    const cached = typeof window !== 'undefined' ? sessionStorage.getItem(cacheKey) : null;
    if (cached !== null) {
        callback(cached);
        return;
    }
    steadfastQueue.push({ orderId, callback });
    processSteadfastQueue();
};

// 2. Queue for Customer Success Ratio
const ratioQueue = [];
let isProcessingRatioQueue = false;

const processRatioQueue = async () => {
    if (isProcessingRatioQueue) return;
    isProcessingRatioQueue = true;

    while (ratioQueue.length > 0) {
        const { phone, callback } = ratioQueue.shift();
        
        // Double check cache before fetching in case a previous task fetched the same phone number
        const cacheKey = `success_ratio_${phone}`;
        const cached = sessionStorage.getItem(cacheKey);
        if (cached !== null) {
            callback(JSON.parse(cached));
            continue;
        }

        try {
            const res = await axios.get(route('admin.orders.bdcourier.check'), { params: { phone } });
            let val = 'N/A';
            if (res.data?.status === 'success' && res.data?.courierData?.summary?.success_ratio !== undefined) {
                val = res.data.courierData.summary.success_ratio;
            }
            try { sessionStorage.setItem(cacheKey, JSON.stringify(val)); } catch(e){}
            callback(val);
        } catch (err) {
            try { sessionStorage.setItem(cacheKey, JSON.stringify('N/A')); } catch(e){}
            callback('N/A');
        }
    }
    isProcessingRatioQueue = false;
};

const enqueueRatioFetch = (phone, callback) => {
    const cacheKey = `success_ratio_${phone}`;
    const cached = typeof window !== 'undefined' ? sessionStorage.getItem(cacheKey) : null;
    if (cached !== null) {
        callback(JSON.parse(cached));
        return;
    }
    ratioQueue.push({ phone, callback });
    processRatioQueue();
};

// =========================================================================
// React Components
// =========================================================================

// --- Component to dynamically fetch and display live courier status ---
const LiveCourierStatus = ({ order }) => {
    const cacheKey = `steadfast_status_${order.id}`;
    
    const [status, setStatus] = useState(() => {
        if (order.courier_status) return order.courier_status;
        if (typeof window !== 'undefined') return sessionStorage.getItem(cacheKey);
        return null;
    });

    const [loading, setLoading] = useState(!status && !!order.consignment_id);

    useEffect(() => {
        let isMounted = true;
        if (!order.consignment_id || status) {
            setLoading(false);
            return;
        }

        // Add to global queue to fetch sequentially
        enqueueSteadfastFetch(order.id, (fetchedStatus) => {
            if (isMounted) {
                setStatus(fetchedStatus);
                setLoading(false);
            }
        });

        return () => { isMounted = false; };
    }, [order.id, order.consignment_id, status]);

    if (!order.consignment_id) {
        return <span className="text-[10px] text-gray-400 font-medium">Not Synced</span>;
    }

    if (loading) {
        return <span className="text-[10px] text-indigo-400 font-medium animate-pulse flex items-center gap-1">🚚 Loading...</span>;
    }

    // Colors for specific Steadfast statuses
    const getCourierColor = (s) => {
        if (!s) return 'bg-gray-100 text-gray-800';
        if (s.includes('delivered')) return 'bg-green-100 text-green-800 border-green-200';
        if (s.includes('cancelled')) return 'bg-red-100 text-red-800 border-red-200';
        if (s === 'pending' || s === 'in_review') return 'bg-blue-100 text-blue-800 border-blue-200';
        if (s === 'hold') return 'bg-orange-100 text-orange-800 border-orange-200';
        return 'bg-indigo-50 text-indigo-700 border-indigo-100'; 
    };

    return (
        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border capitalize ${getCourierColor(status)}`}>
            🚚 {status ? status.replace(/_/g, ' ') : 'Unknown'}
        </span>
    );
};

// --- Component to dynamically fetch and display customer success ratio ---
const CustomerSuccessRatio = ({ phone, order }) => {
    const cacheKey = `success_ratio_${phone}`;
    
    const [ratio, setRatio] = useState(() => {
        if (order?.success_ratio !== undefined && order?.success_ratio !== null) {
            return order.success_ratio;
        }
        if (typeof window !== 'undefined') {
            const cached = sessionStorage.getItem(cacheKey);
            if (cached !== null) return JSON.parse(cached);
        }
        return null;
    });

    const [loading, setLoading] = useState(ratio === null);

    useEffect(() => {
        let isMounted = true;
        if (!phone || ratio !== null) {
            setLoading(false);
            return;
        }

        // Add to global queue to fetch sequentially one by one
        enqueueRatioFetch(phone, (fetchedRatio) => {
            if (isMounted) {
                setRatio(fetchedRatio);
                setLoading(false);
            }
        });

        return () => { isMounted = false; };
    }, [phone, ratio]);

    if (!phone) return null;
    if (loading) return <span className="text-[11px] text-indigo-400 ml-2 animate-spin inline-block" title="Loading ratio...">↻</span>;
    if (ratio === 'N/A' || ratio === null) return <span className="text-[9px] text-gray-400 ml-2 border px-1.5 py-0.5 rounded" title="No Data Found">N/A</span>;

    const numRatio = Number(ratio);
    let colorClass = 'text-red-700 bg-red-100 border-red-200';
    if (numRatio >= 80) colorClass = 'text-green-700 bg-green-100 border-green-200';
    else if (numRatio >= 50) colorClass = 'text-orange-700 bg-orange-100 border-orange-200';

    return (
        <span className={`text-[9px] font-bold ml-2 px-1.5 py-0.5 rounded border ${colorClass}`} title="Delivery Success Ratio">
            {numRatio.toFixed(0)}%
        </span>
    );
};

export default function Index({ orders, filters }) {
    const { delete: destroy } = useForm();
    
    const [searchTerm, setSearchTerm] = useState(filters?.search || '');
    const [statusFilter, setStatusFilter] = useState(filters?.status || 'all');
    const [courierFilter, setCourierFilter] = useState(filters?.courier_status || 'all');
    const [sourceFilter, setSourceFilter] = useState(filters?.source || 'all'); // New Source State

    // Bulk Action States
    const [selectedIds, setSelectedIds] = useState([]);
    const [bulkOrderStatus, setBulkOrderStatus] = useState('');
    const [bulkPaymentStatus, setBulkPaymentStatus] = useState('');
    
    const [isSendingSteadfast, setIsSendingSteadfast] = useState(false);

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            router.get(route('admin.orders.index'), {
                search: searchTerm,
                status: statusFilter,
                courier_status: courierFilter,
                source: sourceFilter // Included source in API request
            }, { preserveState: true, replace: true });
        }, 300);

        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm, statusFilter, courierFilter, sourceFilter]); // Added sourceFilter to dependency array

    useEffect(() => {
        setSelectedIds([]);
    }, [orders.data]);

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this order?')) {
            destroy(route('admin.orders.destroy', id));
        }
    };

    const handleSelectAll = (e) => {
        if (e.target.checked) {
            setSelectedIds(orders.data.map(order => order.id));
        } else {
            setSelectedIds([]);
        }
    };

    const handleSelectOne = (id) => {
        if (selectedIds.includes(id)) {
            setSelectedIds(selectedIds.filter(selectedId => selectedId !== id));
        } else {
            setSelectedIds([...selectedIds, id]);
        }
    };

    const handleBulkDelete = () => {
        if (confirm(`Are you sure you want to delete ${selectedIds.length} orders?`)) {
            router.post(route('admin.orders.bulk-delete'), { ids: selectedIds }, {
                onSuccess: () => setSelectedIds([])
            });
        }
    };

    const handleBulkStatusUpdate = () => {
        if (!bulkOrderStatus && !bulkPaymentStatus) {
            alert("Please select a status to update.");
            return;
        }

        if (confirm(`Update status for ${selectedIds.length} orders?`)) {
            router.post(route('admin.orders.bulk-status'), { 
                ids: selectedIds,
                order_status: bulkOrderStatus,
                payment_status: bulkPaymentStatus
            }, {
                onSuccess: () => {
                    setSelectedIds([]);
                    setBulkOrderStatus('');
                    setBulkPaymentStatus('');
                }
            });
        }
    };

    const handleBulkSteadfast = () => {
        if (confirm(`Are you sure you want to send ${selectedIds.length} orders to Steadfast Courier? Their system status will automatically update to "Shipped".`)) {
            router.post(route('admin.orders.steadfast.bulk'), { ids: selectedIds }, {
                onBefore: () => setIsSendingSteadfast(true),
                onFinish: () => setIsSendingSteadfast(false),
                onSuccess: () => setSelectedIds([]) 
            });
        }
    };

    const statusColor = (status) => {
        const colors = {
            pending: 'bg-yellow-100 text-yellow-800',
            call_dite_hobe: 'bg-orange-100 text-orange-800',
            call_dhorena: 'bg-pink-100 text-pink-800',
            pore_nibe: 'bg-purple-100 text-purple-800',
            processing: 'bg-blue-100 text-blue-800',
            shipped: 'bg-indigo-100 text-indigo-800',
            delivered: 'bg-green-100 text-green-800',
            cancelled: 'bg-red-100 text-red-800',
            number_off: 'bg-red-100 text-red-800',
            vule_order_korche: 'bg-red-100 text-red-800',
            paid: 'bg-green-100 text-green-800',
            failed: 'bg-red-100 text-red-800',
        };
        return colors[status] || 'bg-gray-100 text-gray-800';
    };

    return (
        <AdminLayout>
            <Head title="Manage Orders" />

            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                <h1 className="text-2xl font-bold">Orders Management</h1>
                
                <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
                    {/* Added Create Manual Order Button */}
                    <Link 
                        href={route('admin.orders.create')} 
                        className="bg-green-600 text-white px-4 py-2 rounded-md text-sm font-bold hover:bg-green-700 whitespace-nowrap shadow-sm"
                    >
                        + Create Manual Order
                    </Link>

                    <input 
                        type="text" 
                        placeholder="Search ID, Name or Phone..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="rounded-md border-gray-300 shadow-sm focus:border-black focus:ring-black px-4 py-2 text-sm w-full sm:w-auto"
                    />

                    {/* New Filter: Source */}
                    <select
                        value={sourceFilter}
                        onChange={(e) => setSourceFilter(e.target.value)}
                        className="rounded-md border-gray-300 shadow-sm focus:border-black focus:ring-black px-4 py-2 text-sm flex-1 sm:flex-none"
                    >
                        <option value="all">All Sources</option>
                        <option value="Website">Website</option>
                        <option value="Phone">Phone</option>
                        <option value="Message">Message</option>
                    </select>
                    
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="rounded-md border-gray-300 shadow-sm focus:border-black focus:ring-black px-4 py-2 text-sm flex-1 sm:flex-none"
                    >
                        <option value="all">System Status (All)</option>
                        <option value="pending">Pending</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                         <option value="call_dite_hobe">Call Dite Hobe</option>
                        <option value="call_dhorena">Call Dhorena</option>
                        <option value="pore_nibe">Pore Nibe</option>
                        <option value="number_off">Number Off (Cancelled)</option>
                        <option value="vule_order_korche">Vule Order Korche (Cancelled)</option>
                    </select>

                    <select
                        value={courierFilter}
                        onChange={(e) => setCourierFilter(e.target.value)}
                        className="rounded-md border-gray-300 shadow-sm focus:border-black focus:ring-black px-4 py-2 text-sm flex-1 sm:flex-none max-w-xs"
                    >
                        <option value="all">Courier Status (All)</option>
                        <option value="synced">All Synced Orders</option>
                        <option value="not_synced">Not Synced Yet</option>
                        <option disabled>──────────</option>
                        <option value="in_review">In Review</option>
                        <option value="pending">Pending</option>
                        <option value="delivered">Delivered</option>
                        <option value="partial_delivered">Partial Delivered</option>
                        <option value="cancelled">Cancelled</option>
                        <option value="hold">Hold</option>
                        <option value="delivered_approval_pending">Delivered (Approval Pending)</option>
                        <option value="partial_delivered_approval_pending">Partial Delivered (Approval Pending)</option>
                        <option value="cancelled_approval_pending">Cancelled (Approval Pending)</option>
                        <option value="unknown_approval_pending">Unknown (Approval Pending)</option>
                        <option value="unknown">Unknown</option>
                    </select>
                </div>
            </div>

            {selectedIds.length > 0 && (
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4 flex flex-col xl:flex-row items-center justify-between gap-4 shadow-sm transition-all">
                    <span className="font-medium text-gray-700 whitespace-nowrap">
                        {selectedIds.length} order(s) selected
                    </span>
                    <div className="flex flex-wrap items-center gap-3">
                        <select
                            value={bulkOrderStatus}
                            onChange={(e) => setBulkOrderStatus(e.target.value)}
                            className="rounded-md border-gray-300 shadow-sm focus:border-black focus:ring-black px-3 py-1.5 text-sm"
                        >
                            <option value="">-- Change Order Status --</option>
                            <option value="pending">Pending</option>
                            <option value="processing">Processing</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                            <option value="call_dite_hobe">Call Dite Hobe</option>
                            <option value="call_dhorena">Call Dhorena</option>
                            <option value="pore_nibe">Pore Nibe</option>
                            <option value="number_off">Number Off (Cancelled)</option>
                            <option value="vule_order_korche">Vule Order Korche (Cancelled)</option>
                        </select>
                        <select
                            value={bulkPaymentStatus}
                            onChange={(e) => setBulkPaymentStatus(e.target.value)}
                            className="rounded-md border-gray-300 shadow-sm focus:border-black focus:ring-black px-3 py-1.5 text-sm"
                        >
                            <option value="">-- Change Payment Status --</option>
                            <option value="pending">Pending</option>
                            <option value="paid">Paid</option>
                            <option value="failed">Failed</option>
                        </select>
                        <button 
                            onClick={handleBulkStatusUpdate}
                            disabled={!bulkOrderStatus && !bulkPaymentStatus}
                            className="bg-black text-white px-4 py-1.5 rounded-md text-sm font-semibold hover:bg-gray-800 disabled:bg-gray-400"
                        >
                            Apply
                        </button>
                        
                        <div className="h-6 w-px bg-gray-300 hidden sm:block"></div>
                        
                        <button 
                            onClick={handleBulkSteadfast}
                            disabled={isSendingSteadfast}
                            className={`px-4 py-1.5 rounded-md text-sm font-semibold text-white transition-colors duration-150 ${
                                isSendingSteadfast ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'
                            }`}
                        >
                            {isSendingSteadfast ? 'Sending to Steadfast...' : 'Send to Steadfast'}
                        </button>

                        <div className="h-6 w-px bg-gray-300 hidden sm:block"></div>

                        <button 
                            onClick={handleBulkDelete}
                            className="bg-red-600 text-white px-4 py-1.5 rounded-md text-sm font-semibold hover:bg-red-700"
                        >
                            Delete Selected
                        </button>
                    </div>
                </div>
            )}

            <div className="bg-white rounded-lg shadow overflow-x-auto">
                <table className="w-full text-left whitespace-nowrap">
                    <thead>
                        <tr className="bg-gray-50 border-b">
                            <th className="px-6 py-4 w-10">
                                <input 
                                    type="checkbox" 
                                    className="rounded border-gray-300 text-black focus:ring-black"
                                    onChange={handleSelectAll}
                                    checked={orders.data.length > 0 && selectedIds.length === orders.data.length}
                                />
                            </th>
                            <th className="px-6 py-4 font-semibold text-gray-600">Order</th>
                            <th className="px-6 py-4 font-semibold text-gray-600">Customer</th>
                            <th className="px-6 py-4 font-semibold text-gray-600">Shipping / Amount</th>
                            <th className="px-6 py-4 font-semibold text-gray-600">Status</th>
                            <th className="px-6 py-4 font-semibold text-gray-600 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.data.map((order) => {
                            const customerName = order.customer_name || order.user?.name || 'Guest';
                            const customerEmail = order.user?.email || '';
                            const customerPhone = order.customer_phone || '';
                            const addressDisplay = [order.shipping_area, order.shipping_address]
                                .filter(Boolean).join(', ') || 'N/A';

                            return (
                                <tr key={order.id} className={`border-b hover:bg-gray-50 ${selectedIds.includes(order.id) ? 'bg-blue-50/50' : ''}`}>
                                    <td className="px-6 py-4">
                                        <input 
                                            type="checkbox" 
                                            className="rounded border-gray-300 text-black focus:ring-black"
                                            checked={selectedIds.includes(order.id)}
                                            onChange={() => handleSelectOne(order.id)}
                                        />
                                    </td>
                                    <td className="px-6 py-4 font-medium">
                                        <div>{order.order_number}</div>
                                        <div className="text-xs text-gray-500">
                                            {new Date(order.created_at).toLocaleDateString()} {new Date(order.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </div>
                                        {/* Added small badge to show order source if it's not Website */}
                                        {order.order_source && order.order_source !== 'Website' && (
                                            <div className="mt-1">
                                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-700">
                                                    Source: {order.order_source}
                                                </span>
                                            </div>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-gray-900 flex items-center">
                                            {customerName}
                                            {customerPhone && <CustomerSuccessRatio phone={customerPhone} order={order} />}
                                        </div>
                                        {customerEmail && <div className="text-xs text-gray-500">{customerEmail}</div>}
                                        <div className="flex items-center gap-1.5 mt-1">
                                            <span className="text-xs text-gray-600">{customerPhone || 'N/A'}</span>
                                            {customerPhone && (
                                                <a
                                                    href={`tel:${customerPhone}`}
                                                    className="p-1 bg-green-100 text-green-700 rounded-full hover:bg-green-200 transition-colors"
                                                    title="Call Customer"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                                                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                                    </svg>
                                                </a>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-normal min-w-[180px]">
                                        <div className="text-sm text-gray-700">{addressDisplay}</div>
                                        <div className="text-sm font-bold text-gray-900 mt-1">৳{Number(order.total_amount).toLocaleString()}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col items-start gap-1.5">
                                            <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${statusColor(order.order_status)}`}>
                                                {order.order_status ? order.order_status.replace(/_/g, ' ') : 'N/A'}
                                            </span>
                                            <LiveCourierStatus order={order} />
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right space-x-3">
                                        <Link href={route('admin.orders.show', order.id)} className="text-blue-600 hover:text-blue-800 font-medium">
                                            View
                                        </Link>
                                        <button onClick={() => handleDelete(order.id)} className="text-red-600 hover:text-red-800 font-medium">
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                        {orders.data.length === 0 && (
                            <tr>
                                <td colSpan="7" className="px-6 py-8 text-center text-gray-500">No orders found matching your criteria.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {orders.links && orders.links.length > 3 && (
                <div className="mt-6 flex justify-center space-x-1 overflow-x-auto pb-2">
                    {orders.links.map((link, index) => (
                        <Link
                            key={index}
                            href={link.url || '#'}
                            className={`px-4 py-2 border rounded-md text-sm shrink-0 ${link.active ? 'bg-black text-white border-black' : 'bg-white text-gray-700 hover:bg-gray-50'} ${!link.url ? 'opacity-50 cursor-not-allowed' : ''}`}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    ))}
                </div>
            )}
        </AdminLayout>
    );
}