<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class AdminDashboardController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'products' => Product::query()->count(),
                'orders' => Order::query()->count(),
                'customers' => User::query()->where('role', 'customer')->count(),
                'revenue' => (float) Order::query()->whereNot('status', 'cancelled')->sum('total_amount'),
            ],
            'recentOrders' => Order::query()
                ->with('items')
                ->latest()
                ->take(6)
                ->get(),
            'lowStockProducts' => Product::query()
                ->where('stock', '<=', 5)
                ->orderBy('stock')
                ->take(6)
                ->get(),
        ]);
    }
}
