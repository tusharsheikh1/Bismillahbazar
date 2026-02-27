import AdminLayout from '@/Layouts/Admin/Layout';
import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function Create({ products, shippingMethods }) {
    const { data, setData, post, processing, errors } = useForm({
        customer_name: '',
        customer_phone: '',
        shipping_area: '',
        shipping_address: '',
        order_source: 'Phone',
        payment_method: 'cod',
        payment_status: 'pending',
        items: []
    });

    const addItem = (productId) => {
        const product = products.find(p => p.id === parseInt(productId));
        if (!product) return;
        
        setData('items', [...data.items, {
            product_id: product.id,
            name: product.name,
            quantity: 1,
            price: product.price
        }]);
    };

    const removeItem = (index) => {
        const newItems = [...data.items];
        newItems.splice(index, 1);
        setData('items', newItems);
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.orders.store'));
    };

    return (
        <AdminLayout>
            <Head title="Create Manual Order" />
            <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow">
                <h1 className="text-xl font-bold mb-6">Create Manual Order</h1>
                <form onSubmit={submit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium">Order Source</label>
                            <select 
                                value={data.order_source} 
                                onChange={e => setData('order_source', e.target.value)}
                                className="w-full rounded-md border-gray-300"
                            >
                                <option value="Phone">Phone Call</option>
                                <option value="Message">Message (FB/WhatsApp)</option>
                                <option value="Website">Website (Manual Entry)</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium">Customer Name</label>
                            <input type="text" value={data.customer_name} onChange={e => setData('customer_name', e.target.value)} className="w-full rounded-md border-gray-300" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium">Phone Number</label>
                            <input type="text" value={data.customer_phone} onChange={e => setData('customer_phone', e.target.value)} className="w-full rounded-md border-gray-300" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium">Delivery Area</label>
                            <select value={data.shipping_area} onChange={e => setData('shipping_area', e.target.value)} className="w-full rounded-md border-gray-300">
                                <option value="">Select Area</option>
                                {shippingMethods.map(sm => <option key={sm.id} value={sm.name}>{sm.name}</option>)}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium">Full Address</label>
                        <textarea value={data.shipping_address} onChange={e => setData('shipping_address', e.target.value)} className="w-full rounded-md border-gray-300" />
                    </div>

                    <div className="border-t pt-4">
                        <h3 className="font-bold mb-2">Select Products</h3>
                        <select onChange={e => addItem(e.target.value)} className="w-full rounded-md border-gray-300 mb-4">
                            <option value="">Search/Select Product to Add...</option>
                            {products.map(p => <option key={p.id} value={p.id}>{p.name} - ৳{p.price}</option>)}
                        </select>

                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b">
                                    <th className="py-2">Product</th>
                                    <th className="py-2">Price</th>
                                    <th className="py-2">Qty</th>
                                    <th className="py-2 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.items.map((item, index) => (
                                    <tr key={index} className="border-b text-sm">
                                        <td className="py-2">{item.name}</td>
                                        <td className="py-2">৳{item.price}</td>
                                        <td className="py-2">
                                            <input 
                                                type="number" 
                                                value={item.quantity} 
                                                onChange={e => {
                                                    const items = [...data.items];
                                                    items[index].quantity = e.target.value;
                                                    setData('items', items);
                                                }}
                                                className="w-16 rounded border-gray-300" 
                                            />
                                        </td>
                                        <td className="py-2 text-right">
                                            <button type="button" onClick={() => removeItem(index)} className="text-red-600">Remove</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="flex justify-end pt-6">
                        <button 
                            type="submit" 
                            disabled={processing || data.items.length === 0}
                            className="bg-black text-white px-8 py-3 rounded-md font-bold disabled:bg-gray-400"
                        >
                            Save Order
                        </button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}