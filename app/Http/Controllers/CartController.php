<?php

namespace App\Http\Controllers;

use App\Http\Requests\UpdateCartRequest;
use App\Models\Product;
use App\Support\CartManager;
use Inertia\Inertia;
use Inertia\Response;

class CartController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Store/Cart', [
            'items' => CartManager::items(),
            'summary' => CartManager::summary(),
        ]);
    }

    public function store(Product $product)
    {
        abort_unless($product->active, 404);
        abort_if($product->stock < 1, 422, 'This item is out of stock.');

        CartManager::add($product);

        return to_route('cart.index')->with('success', "{$product->name} added to cart.");
    }

    public function update(UpdateCartRequest $request, Product $product)
    {
        CartManager::update($product, (int) $request->integer('quantity'));

        return back()->with('success', 'Cart updated.');
    }

    public function destroy(Product $product)
    {
        CartManager::remove($product);

        return back()->with('success', 'Item removed from cart.');
    }
}
