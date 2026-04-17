<?php

namespace App\Support;

use App\Models\Product;
use Illuminate\Support\Collection;

class CartManager
{
    public const SESSION_KEY = 'cart.items';

    public static function content(): array
    {
        return session(self::SESSION_KEY, []);
    }

    public static function quantity(): int
    {
        return array_sum(self::content());
    }

    public static function add(Product $product, int $quantity = 1): void
    {
        $cart = self::content();
        $current = $cart[$product->id] ?? 0;
        $cart[$product->id] = min($product->stock, $current + $quantity);

        session([self::SESSION_KEY => array_filter($cart)]);
    }

    public static function update(Product $product, int $quantity): void
    {
        $cart = self::content();

        if ($quantity <= 0) {
            unset($cart[$product->id]);
        } else {
            $cart[$product->id] = min($product->stock, $quantity);
        }

        session([self::SESSION_KEY => array_filter($cart)]);
    }

    public static function remove(Product $product): void
    {
        $cart = self::content();
        unset($cart[$product->id]);

        session([self::SESSION_KEY => $cart]);
    }

    public static function clear(): void
    {
        session()->forget(self::SESSION_KEY);
    }

    public static function items(): Collection
    {
        $cart = self::content();

        if ($cart === []) {
            return collect();
        }

        $products = Product::query()
            ->whereIn('id', array_keys($cart))
            ->where('active', true)
            ->get()
            ->keyBy('id');

        return collect($cart)
            ->map(function (int $quantity, int|string $productId) use ($products) {
                $product = $products->get((int) $productId);

                if (! $product) {
                    return null;
                }

                $safeQuantity = min($quantity, $product->stock);

                return [
                    'product' => $product,
                    'quantity' => $safeQuantity,
                    'line_total' => round($product->price * $safeQuantity, 2),
                ];
            })
            ->filter()
            ->values();
    }

    public static function summary(): array
    {
        $items = self::items();
        $subtotal = (float) $items->sum('line_total');
        $shipping = $subtotal > 0 ? (float) config('skateshop.shipping_rate') : 0.0;

        return [
            'count' => (int) $items->sum('quantity'),
            'subtotal' => round($subtotal, 2),
            'shipping' => round($shipping, 2),
            'total' => round($subtotal + $shipping, 2),
        ];
    }
}
