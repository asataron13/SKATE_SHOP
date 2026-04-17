<?php

namespace App\Http\Controllers;

use App\Http\Requests\CheckoutRequest;
use App\Models\Order;
use App\Support\CartManager;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class CheckoutController extends Controller
{
    public function create(): Response
    {
        $items = CartManager::items();

        if ($items->isEmpty()) {
            return Inertia::render('Store/Cart', [
                'items' => [],
                'summary' => CartManager::summary(),
            ]);
        }

        $user = request()->user();

        return Inertia::render('Store/Checkout', [
            'items' => $items,
            'summary' => CartManager::summary(),
            'defaults' => [
                'customer_name' => $user->name,
                'customer_email' => $user->email,
                'phone' => '',
                'address_line' => '',
                'city' => '',
                'region' => '',
                'postal_code' => '',
                'payment_method' => 'cash',
                'notes' => '',
            ],
        ]);
    }

    public function store(CheckoutRequest $request)
    {
        $items = CartManager::items();
        $summary = CartManager::summary();

        abort_if($items->isEmpty(), 422, 'Your cart is empty.');

        $order = DB::transaction(function () use ($request, $items, $summary) {
            $order = Order::query()->create([
                'user_id' => $request->user()->id,
                'order_number' => 'ORD-'.str_pad((string) random_int(1, 999999), 6, '0', STR_PAD_LEFT),
                'status' => 'pending',
                'payment_method' => $request->string('payment_method'),
                'customer_name' => $request->string('customer_name'),
                'customer_email' => $request->string('customer_email'),
                'phone' => $request->string('phone'),
                'address_line' => $request->string('address_line'),
                'city' => $request->string('city'),
                'region' => $request->string('region'),
                'postal_code' => $request->string('postal_code'),
                'notes' => $request->string('notes'),
                'subtotal' => $summary['subtotal'],
                'shipping_amount' => $summary['shipping'],
                'total_amount' => $summary['total'],
            ]);

            foreach ($items as $item) {
                $product = $item['product'];
                $quantity = $item['quantity'];

                $order->items()->create([
                    'product_id' => $product->id,
                    'product_name' => $product->name,
                    'product_slug' => $product->slug,
                    'category' => $product->category,
                    'artwork' => $product->artwork,
                    'unit_price' => $product->price,
                    'quantity' => $quantity,
                    'line_total' => $item['line_total'],
                ]);

                $product->decrement('stock', $quantity);
            }

            return $order;
        });

        CartManager::clear();

        return to_route('orders.confirmation', $order)->with('success', 'Order placed successfully.');
    }
}
