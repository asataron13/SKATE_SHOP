<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\ProductRequest;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class AdminProductController extends Controller
{
    public function index(Request $request): Response
    {
        $search = trim((string) $request->string('search'));

        return Inertia::render('Admin/Products/Index', [
            'products' => Product::query()
                ->when($search !== '', function ($query) use ($search) {
                    $query->where(function ($nested) use ($search) {
                        $nested->where('name', 'like', "%{$search}%")
                            ->orWhere('brand', 'like', "%{$search}%")
                            ->orWhere('category', 'like', "%{$search}%");
                    });
                })
                ->latest()
                ->get(),
            'filters' => [
                'search' => $search,
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Products/Form', [
            'product' => null,
            'shop' => config('skateshop'),
        ]);
    }

    public function store(ProductRequest $request): RedirectResponse
    {
        Product::query()->create($this->validatedPayload($request));

        return to_route('admin.products.index')->with('success', 'Product created.');
    }

    public function edit(Product $product): Response
    {
        return Inertia::render('Admin/Products/Form', [
            'product' => $product,
            'shop' => config('skateshop'),
        ]);
    }

    public function update(ProductRequest $request, Product $product): RedirectResponse
    {
        $product->update($this->validatedPayload($request, $product));

        return to_route('admin.products.index')->with('success', 'Product updated.');
    }

    public function destroy(Product $product): RedirectResponse
    {
        $product->delete();

        return back()->with('success', 'Product deleted.');
    }

    protected function validatedPayload(ProductRequest $request, ?Product $product = null): array
    {
        $data = $request->validated();
        $slug = filled($data['slug'] ?? null) ? $data['slug'] : Str::slug($data['name']);

        $data['slug'] = Str::slug($slug);
        $data['featured'] = (bool) ($data['featured'] ?? false);
        $data['active'] = (bool) ($data['active'] ?? false);
        $data['compare_at_price'] = filled($data['compare_at_price'] ?? null) ? $data['compare_at_price'] : null;
        $data['artwork'] = trim((string) $data['artwork']);
        $data['specs'] = collect($data['specs'] ?? [])
            ->filter(fn (array $item) => filled($item['label'] ?? null) && filled($item['value'] ?? null))
            ->values()
            ->all();

        validator($data, [
            'slug' => ['required', Rule::unique('products', 'slug')->ignore($product)],
        ])->validate();

        return $data;
    }
}
