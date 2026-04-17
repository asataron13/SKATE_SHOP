<?php

namespace App\Http\Middleware;

use App\Support\CartManager;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user(),
            ],
            'cart' => fn () => CartManager::summary(),
            'shop' => [
                'name' => config('app.name', 'SUCKS'),
                'tagline' => config('skateshop.name'),
                'categories' => config('skateshop.categories'),
                'paymentMethods' => config('skateshop.payment_methods'),
                'orderStatuses' => config('skateshop.order_statuses'),
            ],
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
            ],
        ];
    }
}
