import AdminLayout from '@/Layouts/Admin/Layout';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import axios from 'axios';
import CourierHistory from '@/Components/CourierHistory';
import TrustAndTracking from '@/Components/TrustAndTracking';
import SteadfastLogistics from '@/Components/SteadfastLogistics';
import EditHistoryLog from '@/Components/EditHistoryLog';         // NEW IMPORT
import InternalAdminNotes from '@/Components/InternalAdminNotes'; // NEW IMPORT

const StatusBadge = ({ status, config }) => {
    const style = config[status] || { bg: 'bg-gray-100', text: 'text-gray-800' };
    const label = status?.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    return (
        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${style.bg} ${style.text}`}>
            {label || 'N/A'}
        </span>
    );
};

export default function Show({ 
    order, 
    initialCourierHistory, 
    courierHistoryFetchedAt, 
    customerHistory = [], 
    historySummary = { total_orders: 0, delivered: 0, cancelled: 0 },
    availableProducts = []
}) {
    const { data: statusData, setData: setStatusData, put: putStatus, processing: processingStatus } = useForm({
        order_status: order.order_status,
        payment_status: order.payment_status,
    });

    const [liveStatus, setLiveStatus] = useState(null);
    const [fetchingStatus, setFetchingStatus] = useState(false);
    
    const [isEditing, setIsEditing] = useState(false);
    const editForm = useForm({
        customer_name: order.customer_name || '',
        customer_phone: order.customer_phone || '',
        shipping_area: order.shipping_area || '',
        shipping_address: order.shipping_address || '',
        notes: order.notes || '',
        new_admin_note: '', 
        items: order.items ? order.items.map(i => ({...i})) : [],
    });

    const statusConfigs = {
        order: {
            pending:           { bg: 'bg-yellow-100', text: 'text-yellow-800' },
            call_dite_hobe:    { bg: 'bg-orange-100', text: 'text-orange-800' },
            call_dhorena:      { bg: 'bg-pink-100',   text: 'text-pink-800'   },
            pore_nibe:         { bg: 'bg-purple-100', text: 'text-purple-800' },
            processing:        { bg: 'bg-blue-100',   text: 'text-blue-800'   },
            shipped:           { bg: 'bg-indigo-100', text: 'text-indigo-800' },
            delivered:         { bg: 'bg-green-100',  text: 'text-green-800'  },
            cancelled:         { bg: 'bg-red-100',    text: 'text-red-800'    },
            number_off:        { bg: 'bg-red-100',    text: 'text-red-800'    },
            vule_order_korche: { bg: 'bg-red-100',    text: 'text-red-800'    },
        },
        payment: {
            pending: { bg: 'bg-orange-100',  text: 'text-orange-800'  },
            paid:    { bg: 'bg-emerald-100', text: 'text-emerald-800' },
            failed:  { bg: 'bg-red-100',     text: 'text-red-800'    },
        },
    };

    // Robust Date & Exact Time Formatter
    const formatDateTime = (dateString) => {
        if (!dateString) return 'N/A';
        
        let parseableString = dateString;
        if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(dateString)) {
            parseableString = dateString.replace(' ', 'T') + 'Z';
        }

        const date = new Date(parseableString);
        if (isNaN(date.getTime())) return dateString;

        return date.toLocaleString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        });
    };

    const handleUpdateStatus = (e) => {
        e.preventDefault();
        putStatus(route('admin.orders.update-status', order.id));
    };

    const handleSendToSteadfast = () => {
        if (confirm('Send this order to Steadfast Courier?')) {
            router.post(route('admin.orders.steadfast.send', order.id));
        }
    };

    const fetchLiveStatus = () => {
        if (!order.consignment_id) return;
        setFetchingStatus(true);
        axios.get(route('admin.orders.steadfast.status', order.id))
            .then(res => res.data.success && setLiveStatus(res.data.delivery_status))
            .finally(() => setFetchingStatus(false));
    };

    useEffect(() => {
        fetchLiveStatus();
    }, [order.consignment_id]);

    const handleAddProduct = (e) => {
        const productId = e.target.value;
        if (!productId) return;
        const product = availableProducts.find(p => p.id == productId);
        if (product) {
            editForm.setData('items', [
                ...editForm.data.items,
                {
                    product_id: product.id,
                    product: product, 
                    price: product.discount_price || product.price,
                    quantity: 1,
                    color: '',
                    size: ''
                }
            ]);
        }
        e.target.value = ""; 
    };

    const handleRemoveItem = (index) => {
        const newItems = [...editForm.data.items];
        newItems.splice(index, 1);
        editForm.setData('items', newItems);
    };

    const handleItemChange = (index, field, value) => {
        const newItems = [...editForm.data.items];
        newItems[index][field] = value;
        editForm.setData('items', newItems);
    };

    const submitOrderDetails = (e) => {
        e.preventDefault();
        editForm.put(route('admin.orders.update', order.id), {
            onSuccess: () => {
                setIsEditing(false);
                editForm.setData('new_admin_note', ''); 
            }
        });
    };

    const currentTotal = isEditing 
        ? editForm.data.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
        : order.total_amount;

    return (
        <AdminLayout>
            <Head title={`Order ${order.order_number}`} />

            <div className="mb-8 flex flex-col xl:flex-row xl:items-end justify-between gap-6 print:hidden">
                <div>
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                        <Link href={route('admin.orders.index')} className="hover:text-black">Orders</Link>
                        <span>/</span>
                        <span className="text-gray-900 font-medium">{order.order_number}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-4">
                        <h1 className="text-3xl font-extrabold text-gray-900">{order.order_number}</h1>
                        <div className="flex gap-2">
                            <StatusBadge status={order.order_status}   config={statusConfigs.order}   />
                            <StatusBadge status={order.payment_status} config={statusConfigs.payment} />
                        </div>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">Placed on {formatDateTime(order.created_at)}</p>
                </div>

                <div className="flex flex-wrap items-end gap-4 bg-white p-3 rounded-xl shadow-sm border border-gray-200">
                    <form onSubmit={handleUpdateStatus} className="flex flex-wrap items-end gap-3">
                        <div>
                            <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1 ml-1">Internal Status</label>
                            <select
                                value={statusData.order_status}
                                onChange={e => setStatusData('order_status', e.target.value)}
                                className="w-40 rounded-lg border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 text-sm py-2"
                            >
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
                        </div>
                        <div>
                            <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1 ml-1">Payment</label>
                            <select
                                value={statusData.payment_status}
                                onChange={e => setStatusData('payment_status', e.target.value)}
                                className="w-32 rounded-lg border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 text-sm py-2"
                            >
                                <option value="pending">Pending</option>
                                <option value="paid">Paid</option>
                                <option value="failed">Failed</option>
                            </select>
                        </div>
                        <button
                            type="submit"
                            disabled={processingStatus}
                            className="bg-indigo-600 text-white rounded-lg px-4 py-2 font-bold hover:bg-indigo-700 transition shadow-sm disabled:opacity-50 text-sm h-[38px] whitespace-nowrap"
                        >
                            {processingStatus ? '...' : 'Update Status'}
                        </button>
                    </form>

                    <div className="hidden sm:block h-8 w-px bg-gray-200 mb-1"></div>

                    <a
                        href={route('admin.orders.invoice', order.id)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 transition h-[38px] whitespace-nowrap"
                    >
                        <svg className="mr-2 h-4 w-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
                        Print Invoice
                    </a>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* LEFT - ORDER DETAILS (Form wrappers for editability) */}
                <div className="lg:col-span-2 space-y-6 relative">
                    <form onSubmit={submitOrderDetails}>
                        
                        {/* Top Header Control */}
                        <div className="flex justify-between items-center bg-gray-100 p-4 rounded-xl border border-gray-200 mb-6 shadow-sm">
                            <span className="text-gray-700 font-bold">
                                {isEditing ? 'Editing Order Information' : 'Order Information'}
                            </span>
                            {!isEditing && (
                                <button type="button" onClick={() => setIsEditing(true)} className="px-4 py-2 bg-black text-white rounded-lg text-sm font-bold hover:bg-gray-800 shadow-sm flex items-center gap-2">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                                    Edit Order Details
                                </button>
                            )}
                        </div>

                        {/* Items Table */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-6">
                            <h2 className="text-xl font-bold mb-4 border-b pb-2">Order Items</h2>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="bg-gray-50 text-gray-600 text-sm border-b border-gray-100">
                                            <th className="py-3 px-4 rounded-tl-lg w-1/2">Product</th>
                                            <th className="py-3 px-4">Price</th>
                                            <th className="py-3 px-4 text-center">Qty</th>
                                            <th className="py-3 px-4 text-right rounded-tr-lg">Total</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {(isEditing ? editForm.data.items : order.items)?.map((item, index) => (
                                            <tr key={index} className="group">
                                                <td className="py-3 px-4">
                                                    <p className="font-bold text-gray-900 mb-1">{item.product?.name || `Product #${item.product_id}`}</p>
                                                    {isEditing ? (
                                                        <div className="flex gap-2">
                                                            <input type="text" placeholder="Color" value={item.color || ''} onChange={e => handleItemChange(index, 'color', e.target.value)} className="w-24 text-xs border-gray-300 rounded focus:ring-indigo-500" />
                                                            <input type="text" placeholder="Size" value={item.size || ''} onChange={e => handleItemChange(index, 'size', e.target.value)} className="w-24 text-xs border-gray-300 rounded focus:ring-indigo-500" />
                                                        </div>
                                                    ) : (
                                                        (item.color || item.size) && (
                                                            <p className="text-xs text-gray-500 mt-1">
                                                                {item.color && <span className="mr-2 bg-gray-100 px-2 py-0.5 rounded border border-gray-200">Color: {item.color}</span>}
                                                                {item.size && <span className="bg-gray-100 px-2 py-0.5 rounded border border-gray-200">Size: {item.size}</span>}
                                                            </p>
                                                        )
                                                    )}
                                                </td>
                                                <td className="py-3 px-4 text-gray-600">
                                                    {isEditing ? (
                                                        <input type="number" min="0" value={item.price} onChange={e => handleItemChange(index, 'price', e.target.value)} className="w-24 text-sm border-gray-300 rounded focus:ring-indigo-500" required />
                                                    ) : (
                                                        `৳${item.price}`
                                                    )}
                                                </td>
                                                <td className="py-3 px-4 text-center">
                                                    {isEditing ? (
                                                        <input type="number" min="1" value={item.quantity} onChange={e => handleItemChange(index, 'quantity', e.target.value)} className="w-16 text-sm border-gray-300 rounded focus:ring-indigo-500" required />
                                                    ) : (
                                                        <span className="font-semibold">{item.quantity}</span>
                                                    )}
                                                </td>
                                                <td className="py-3 px-4 text-right font-bold text-gray-900 relative">
                                                    ৳{item.price * item.quantity}
                                                    {isEditing && (
                                                        <button type="button" onClick={() => handleRemoveItem(index)} className="absolute -right-4 top-1/2 -translate-y-1/2 text-red-500 hover:text-red-700 bg-red-50 p-1.5 rounded-full">
                                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                                        </button>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>

                                {/* Add new product row */}
                                {isEditing && (
                                    <div className="mt-4 pt-4 border-t border-dashed border-gray-300">
                                        <select onChange={handleAddProduct} defaultValue="" className="w-full md:w-1/2 text-sm border-gray-300 rounded shadow-sm focus:ring-indigo-500">
                                            <option value="" disabled>+ Add a product to order...</option>
                                            {availableProducts.map(prod => (
                                                <option key={prod.id} value={prod.id}>{prod.name} (৳{prod.discount_price || prod.price})</option>
                                            ))}
                                        </select>
                                    </div>
                                )}
                            </div>
                            
                            <div className="mt-6 flex flex-col md:flex-row justify-between items-start md:items-end border-t pt-4 gap-4">
                                <div className="w-full md:w-1/2">
                                    {isEditing ? (
                                        <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                                            <label className="text-xs text-yellow-800 uppercase font-bold mb-1 flex items-center gap-1">Customer Notes / Shipping</label>
                                            <textarea value={editForm.data.notes} onChange={e => editForm.setData('notes', e.target.value)} className="w-full text-sm border-yellow-300 rounded focus:ring-yellow-500 bg-white" rows="2" placeholder="Visible to customer on invoice..."></textarea>
                                        </div>
                                    ) : (
                                        order.notes && (
                                            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-100">
                                                <p className="text-xs text-yellow-800 uppercase font-bold mb-1 flex items-center gap-1">
                                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                    Customer Notes / Shipping
                                                </p>
                                                <p className="text-yellow-900 text-sm font-medium">{order.notes}</p>
                                            </div>
                                        )
                                    )}
                                </div>
                                <div className="text-right w-full md:w-auto">
                                    <p className="text-gray-500 uppercase text-xs font-bold mb-1">Total Amount</p>
                                    <p className="text-3xl font-black text-indigo-600">৳{currentTotal}</p>
                                </div>
                            </div>
                        </div>

                        {/* Customer & Shipping Details */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-6">
                            <h2 className="text-xl font-bold mb-4 border-b pb-2">Customer & Shipping Details</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-bold mb-1">Customer Name</p>
                                    {isEditing ? (
                                        <input type="text" required value={editForm.data.customer_name} onChange={e => editForm.setData('customer_name', e.target.value)} className="w-full text-sm border-gray-300 rounded" />
                                    ) : (
                                        <p className="font-medium text-gray-900">{order.customer_name || 'N/A'}</p>
                                    )}
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-bold mb-1">Phone Number</p>
                                    {isEditing ? (
                                        <input type="text" required value={editForm.data.customer_phone} onChange={e => editForm.setData('customer_phone', e.target.value)} className="w-full text-sm border-gray-300 rounded" />
                                    ) : (
                                        <p className="font-medium text-gray-900">{order.customer_phone || 'N/A'}</p>
                                    )}
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-bold mb-1">Shipping Area</p>
                                    {isEditing ? (
                                        <input type="text" required value={editForm.data.shipping_area} onChange={e => editForm.setData('shipping_area', e.target.value)} className="w-full text-sm border-gray-300 rounded" />
                                    ) : (
                                        <p className="font-medium text-gray-900">{order.shipping_area || 'N/A'}</p>
                                    )}
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-bold mb-1">Full Address</p>
                                    {isEditing ? (
                                        <textarea required value={editForm.data.shipping_address} onChange={e => editForm.setData('shipping_address', e.target.value)} className="w-full text-sm border-gray-300 rounded" rows="2"></textarea>
                                    ) : (
                                        <p className="font-medium text-gray-900">{order.shipping_address || 'N/A'}</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* EXTRACTED COMPONENT: Internal Admin Notes */}
                        <InternalAdminNotes 
                            order={order} 
                            isEditing={isEditing} 
                            editForm={editForm} 
                            formatDateTime={formatDateTime} 
                        />

                        {/* EDIT MODE ACTION BUTTONS */}
                        {isEditing && (
                            <div className="sticky bottom-4 z-50 bg-white/90 backdrop-blur p-4 rounded-xl border border-gray-200 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] flex justify-end gap-3 mt-8">
                                <button 
                                    type="button" 
                                    onClick={() => {
                                        setIsEditing(false);
                                        editForm.reset(); 
                                    }} 
                                    className="px-6 py-2.5 bg-gray-200 text-gray-800 rounded-lg text-sm font-bold hover:bg-gray-300 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button 
                                    type="submit" 
                                    disabled={editForm.processing} 
                                    className="px-6 py-2.5 bg-green-600 text-white rounded-lg text-sm font-bold hover:bg-green-700 disabled:opacity-50 transition-colors flex items-center gap-2"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                    Save All Changes
                                </button>
                            </div>
                        )}
                    </form>
                </div>

                {/* RIGHT SIDEBAR */}
                <div className="space-y-8 print:hidden">
                    <TrustAndTracking 
                        order={order}
                        historySummary={historySummary}
                        customerHistory={customerHistory}
                    />
                    
                    {/* EXTRACTED COMPONENT: Edit History Log */}
                    <EditHistoryLog 
                        history={order.edit_history} 
                        formatDateTime={formatDateTime} 
                    />

                    <SteadfastLogistics 
                        order={order}
                        liveStatus={liveStatus}
                        fetchingStatus={fetchingStatus}
                        fetchLiveStatus={fetchLiveStatus}
                        handleSendToSteadfast={handleSendToSteadfast}
                    />
                    
                    <CourierHistory
                        orderId={order.id}
                        customerPhone={order.customer_phone}
                        initialHistory={initialCourierHistory}
                        fetchedAt={courierHistoryFetchedAt}
                    />
                </div>
            </div>
        </AdminLayout>
    );
}