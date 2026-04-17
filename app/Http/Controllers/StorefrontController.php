<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Product;
use App\Support\CartManager;
use App\Support\SkateShop;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class StorefrontController extends Controller
{
    public function home(): Response
    {
        return Inertia::render('Store/Home', [
            'featuredProducts' => Product::query()
                ->where('active', true)
                ->where('featured', true)
                ->latest()
                ->take(6)
                ->get(),
            'categories' => SkateShop::CATEGORIES,
            'categoryHighlights' => collect(SkateShop::CATEGORIES)->map(function (string $label, string $key) {
                return [
                    'key' => $key,
                    'label' => $label,
                    'count' => Product::query()
                        ->where('active', true)
                        ->where('category', $key)
                        ->count(),
                ];
            })->values(),
        ]);
    }

    public function category(Request $request, ?string $category = null): Response
    {
        abort_if($category !== null && ! array_key_exists($category, SkateShop::CATEGORIES), 404);

        $search = trim((string) $request->string('search'));

        $products = Product::query()
            ->where('active', true)
            ->when($category, fn ($query) => $query->where('category', $category))
            ->when($search !== '', function ($query) use ($search) {
                $query->where(function ($nested) use ($search) {
                    $nested->where('name', 'like', "%{$search}%")
                        ->orWhere('brand', 'like', "%{$search}%")
                        ->orWhere('short_description', 'like', "%{$search}%");
                });
            })
            ->orderBy('featured', 'desc')
            ->orderBy('name')
            ->get();

        return Inertia::render('Store/Category', [
            'products' => $products,
            'filters' => [
                'category' => $category,
                'search' => $search,
            ],
            'categoryLabel' => $category ? SkateShop::CATEGORIES[$category] : 'Featured Products',
        ]);
    }

    public function show(Product $product): Response
    {
        abort_unless($product->active, 404);

        return Inertia::render('Store/ProductShow', [
            'product' => $product,
            'relatedProducts' => Product::query()
                ->where('active', true)
                ->where('category', $product->category)
                ->whereKeyNot($product->id)
                ->take(4)
                ->get(),
        ]);
    }

    public function dashboard(Request $request): Response
    {
        return Inertia::render('Dashboard', [
            'orders' => Order::query()
                ->with('items')
                ->whereBelongsTo($request->user())
                ->latest()
                ->get(),
            'cartSummary' => CartManager::summary(),
        ]);
    }

    public function confirmation(Request $request, Order $order): Response
    {
        abort_unless(
            $request->user()->isAdmin() || $order->user_id === $request->user()->id,
            403
        );

        $order->load('items');

        return Inertia::render('Store/OrderConfirmation', [
            'order' => $order,
        ]);
    }
}
