<?php

namespace App\Services;

use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class OrderService
{
    /**
     * Core logic to create a manual order.
     */
    public function createOrder(array $data)
    {
        return DB::transaction(function () use ($data) {
            $totalAmount = collect($data['items'])->sum(fn($i) => $i['price'] * $i['quantity']);

            $order = Order::create([
                'order_number'     => 'ORD-' . strtoupper(uniqid()),
                'customer_name'    => $data['customer_name'],
                'customer_phone'   => $data['customer_phone'],
                'shipping_area'    => $data['shipping_area'],
                'shipping_address' => $data['shipping_address'],
                'order_source'     => $data['order_source'], // Phone, Message, Website
                'payment_method'   => $data['payment_method'],
                'payment_status'   => $data['payment_status'],
                'total_amount'     => $totalAmount,
                'order_status'     => 'pending',
                'notes'            => $data['notes'] ?? null,
                'edit_history'     => [[
                    'action' => "Order created via {$data['order_source']}",
                    'user'   => Auth::user() ? Auth::user()->name : 'System',
                    'time'   => now()->toISOString(),
                ]],
            ]);

            foreach ($data['items'] as $item) {
                $order->items()->create([
                    'product_id' => $item['product_id'],
                    'quantity'   => $item['quantity'],
                    'price'      => $item['price'],
                    'color'      => $item['color'] ?? null,
                    'size'       => $item['size'] ?? null,
                ]);
            }

            return $order;
        });
    }

    /**
     * Core logic to update an existing order.
     */
    public function updateOrder(Order $order, array $data)
    {
        return DB::transaction(function () use ($order, $data) {
            // Calculate total
            $totalAmount = collect($data['items'])->sum(fn($i) => $i['price'] * $i['quantity']);

            // History Log
            $history = $order->edit_history ?? [];
            $history[] = [
                'action' => 'Updated order details & items',
                'user'   => Auth::user() ? Auth::user()->name : 'System',
                'time'   => now()->toISOString(),
            ];

            // Admin Notes
            $adminNotes = $order->admin_notes ?? [];
            if (!empty($data['new_admin_note'])) {
                $adminNotes[] = [
                    'note' => $data['new_admin_note'],
                    'user' => Auth::user() ? Auth::user()->name : 'System',
                    'time' => now()->toISOString(),
                ];
            }

            $order->update([
                'customer_name'    => $data['customer_name'],
                'customer_phone'   => $data['customer_phone'],
                'shipping_area'    => $data['shipping_area'],
                'shipping_address' => $data['shipping_address'],
                'notes'            => $data['notes'] ?? $order->notes,
                'admin_notes'      => $adminNotes,
                'total_amount'     => $totalAmount,
                'edit_history'     => $history,
            ]);

            // Sync Items
            $existingItemIds = $order->items()->pluck('id')->toArray();
            $updatedItemIds = [];

            foreach ($data['items'] as $itemData) {
                if (isset($itemData['id']) && in_array($itemData['id'], $existingItemIds)) {
                    $item = OrderItem::find($itemData['id']);
                    $item->update([
                        'quantity' => $itemData['quantity'],
                        'price'    => $itemData['price'],
                        'color'    => $itemData['color'] ?? null,
                        'size'     => $itemData['size'] ?? null,
                    ]);
                    $updatedItemIds[] = $item->id;
                } else {
                    $newItem = $order->items()->create([
                        'product_id' => $itemData['product_id'],
                        'quantity'   => $itemData['quantity'],
                        'price'      => $itemData['price'],
                        'color'      => $itemData['color'] ?? null,
                        'size'       => $itemData['size'] ?? null,
                    ]);
                    $updatedItemIds[] = $newItem->id;
                }
            }

            OrderItem::whereIn('id', array_diff($existingItemIds, $updatedItemIds))->delete();

            return $order;
        });
    }
}