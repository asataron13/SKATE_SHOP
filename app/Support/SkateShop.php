<?php

namespace App\Support;

class SkateShop
{
    public const CATEGORIES = [
        'decks' => 'Decks',
        'trucks' => 'Trucks',
        'wheels' => 'Wheels',
        'bearings' => 'Bearings',
        'griptape' => 'Griptape',
    ];

    public const PAYMENT_METHODS = [
        'cash' => 'Cash on Delivery',
        'bank_transfer' => 'Bank Transfer',
    ];

    public const ORDER_STATUSES = [
        'pending' => 'Pending',
        'paid' => 'Paid',
        'packed' => 'Packed',
        'shipped' => 'Shipped',
        'cancelled' => 'Cancelled',
    ];
}
