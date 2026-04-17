<?php

namespace Database\Seeders;

use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        User::query()->updateOrCreate([
            'email' => 'aliloyyana@gmail.com',
        ], [
            'name' => 'SUCKS Admin',
            'role' => 'admin',
            'password' => 'akosibatman',
            'email_verified_at' => now(),
        ]);

        User::query()->updateOrCreate([
            'email' => 'customer@sucks.test',
        ], [
            'name' => 'Test Customer',
            'role' => 'customer',
            'password' => 'password',
            'email_verified_at' => now(),
        ]);

        $products = collect([
            [
                'name' => 'Zero Blood Skull Deck',
                'brand' => 'Zero',
                'category' => 'decks',
                'short_description' => '8.0 street deck with a bold red skull graphic and quick pop.',
                'description' => 'A crisp seven-ply maple deck built for technical lines, ledges, and long park sessions.',
                'price' => 119.95,
                'compare_at_price' => 134.95,
                'stock' => 9,
                'featured' => true,
                'artwork' => '/images/products/decks/d1.webp',
                'specs' => [['label' => 'Size', 'value' => '8.0'], ['label' => 'Construction', 'value' => '7-ply maple']],
            ],
            [
                'name' => 'Zero Triple Skull Deck',
                'brand' => 'Zero',
                'category' => 'decks',
                'short_description' => '8.25 deck with a deep red drip graphic and steady all-around control.',
                'description' => 'Balanced concave and dependable pop make this a strong choice for street and transition sessions.',
                'price' => 121.95,
                'compare_at_price' => 136.95,
                'stock' => 8,
                'featured' => true,
                'artwork' => '/images/products/decks/d2.webp',
                'specs' => [['label' => 'Size', 'value' => '8.25'], ['label' => 'Concave', 'value' => 'Medium']],
            ],
            [
                'name' => 'Girl Malto Classic Deck',
                'brand' => 'Girl',
                'category' => 'decks',
                'short_description' => '8.125 pro deck with a clean icon graphic and mellow concave.',
                'description' => 'An everyday board with stable flick, a responsive tail, and a shape that feels natural right away.',
                'price' => 114.95,
                'compare_at_price' => 129.95,
                'stock' => 6,
                'featured' => true,
                'artwork' => '/images/products/decks/d3.webp',
                'specs' => [['label' => 'Size', 'value' => '8.125'], ['label' => 'Finish', 'value' => 'Satin']],
            ],
            [
                'name' => 'Independent Stage 11 Truck',
                'brand' => 'Independent',
                'category' => 'trucks',
                'short_description' => 'Trusted all-terrain truck for street and bowl skating.',
                'description' => 'Durable geometry with solid grind clearance and predictable turn response.',
                'price' => 39.99,
                'compare_at_price' => 49.99,
                'stock' => 18,
                'featured' => true,
                'artwork' => '/images/products/trucks/t1.webp',
                'specs' => [['label' => 'Height', 'value' => 'Standard'], ['label' => 'Axle', 'value' => '139']],
            ],
            [
                'name' => 'Venture V-Light Truck',
                'brand' => 'Venture',
                'category' => 'trucks',
                'short_description' => 'Lightweight truck with quick turning feel.',
                'description' => 'Built for technical street skating with a fast response and reduced overall setup weight.',
                'price' => 35.99,
                'compare_at_price' => 44.99,
                'stock' => 11,
                'featured' => false,
                'artwork' => '/images/products/trucks/t2.webp',
                'specs' => [['label' => 'Height', 'value' => 'Low'], ['label' => 'Axle', 'value' => '5.2']],
            ],
            [
                'name' => 'Ace Hollow Truck',
                'brand' => 'Ace',
                'category' => 'trucks',
                'short_description' => 'Surf-inspired turn with hollow axle weight savings.',
                'description' => 'A loose, expressive truck that still stays stable through deeper turns.',
                'price' => 35.99,
                'compare_at_price' => 46.99,
                'stock' => 10,
                'featured' => false,
                'artwork' => '/images/products/trucks/t3.webp',
                'specs' => [['label' => 'Height', 'value' => 'AF1'], ['label' => 'Axle', 'value' => '44']],
            ],
            [
                'name' => 'Bones STF Wheels',
                'brand' => 'Bones',
                'category' => 'wheels',
                'short_description' => 'Fast, durable wheels with reliable street formula.',
                'description' => 'A clean sliding street wheel that handles rough spots without feeling sluggish.',
                'price' => 54.95,
                'compare_at_price' => 64.95,
                'stock' => 14,
                'featured' => true,
                'artwork' => '/images/products/wheels/w1.webp',
                'specs' => [['label' => 'Size', 'value' => '54mm'], ['label' => 'Durometer', 'value' => '99A']],
            ],
            [
                'name' => 'Spitfire Formula Four',
                'brand' => 'Spitfire',
                'category' => 'wheels',
                'short_description' => 'Consistent speed and grip-to-slide balance.',
                'description' => 'A reliable everyday wheel with predictable lock-in on ledges and smooth roll-outs.',
                'price' => 54.95,
                'compare_at_price' => 66.95,
                'stock' => 13,
                'featured' => false,
                'artwork' => '/images/products/wheels/w2.webp',
                'specs' => [['label' => 'Size', 'value' => '53mm'], ['label' => 'Durometer', 'value' => '99D']],
            ],
            [
                'name' => 'Spitfire Flame Wheels',
                'brand' => 'Spitfire',
                'category' => 'wheels',
                'short_description' => 'Fast 54mm wheel with flame graphic and quick response.',
                'description' => 'Built for skaters who want reliable speed and a slightly harder feel on smooth concrete.',
                'price' => 56.95,
                'compare_at_price' => 68.95,
                'stock' => 9,
                'featured' => false,
                'artwork' => '/images/products/wheels/w3.webp',
                'specs' => [['label' => 'Size', 'value' => '54mm'], ['label' => 'Durometer', 'value' => '101A']],
            ],
            [
                'name' => 'Pig Prime Bearings',
                'brand' => 'Pig',
                'category' => 'bearings',
                'short_description' => 'Smooth rolling bearings with bold package art and reliable spin.',
                'description' => 'A dependable mid-tier bearing option that feels fast out of the box and stays easy to maintain.',
                'price' => 24.95,
                'compare_at_price' => 31.95,
                'stock' => 20,
                'featured' => true,
                'artwork' => '/images/products/bearings/b1.webp',
                'specs' => [['label' => 'Shield', 'value' => 'Removable'], ['label' => 'Pack', 'value' => 'Set of 8']],
            ],
            [
                'name' => 'Abec 7 Teenish Bearings',
                'brand' => 'Teenish',
                'category' => 'bearings',
                'short_description' => 'Bright package bearings made for budget-friendly daily skating.',
                'description' => 'A smooth rolling set with easy break-in, solid speed retention, and great value for complete builds.',
                'price' => 19.95,
                'compare_at_price' => 24.95,
                'stock' => 16,
                'featured' => false,
                'artwork' => '/images/products/bearings/b2.webp',
                'specs' => [['label' => 'Shield', 'value' => 'Rubber'], ['label' => 'Pack', 'value' => 'Set of 8']],
            ],
            [
                'name' => 'Mini Logo Bearings',
                'brand' => 'Mini Logo',
                'category' => 'bearings',
                'short_description' => 'Budget-friendly bearings with dependable speed and easy upkeep.',
                'description' => 'A strong value choice for complete setups, backups, and skaters who want a clean roll at a lower price.',
                'price' => 18.95,
                'compare_at_price' => 23.95,
                'stock' => 7,
                'featured' => false,
                'artwork' => '/images/products/bearings/b3.webp',
                'specs' => [['label' => 'Shield', 'value' => 'Rubber'], ['label' => 'Pack', 'value' => 'Set of 8']],
            ],
            [
                'name' => 'Spitfire Swirl Grip',
                'brand' => 'Spitfire',
                'category' => 'griptape',
                'short_description' => 'Graphic grip sheet with bold red art and dependable traction.',
                'description' => 'A loud-looking sheet with medium grain that stays locked in through repeated street sessions.',
                'price' => 12.95,
                'compare_at_price' => 16.95,
                'stock' => 21,
                'featured' => true,
                'artwork' => '/images/products/griptape/g1.webp',
                'specs' => [['label' => 'Width', 'value' => '9 in'], ['label' => 'Length', 'value' => '33 in']],
            ],
            [
                'name' => 'Spitfire Bighead Grip',
                'brand' => 'Spitfire',
                'category' => 'griptape',
                'short_description' => 'Black grip sheet with a heavy red logo hit down the center.',
                'description' => 'Provides crisp board feel, solid adhesion, and a clean bold graphic for fresh setups.',
                'price' => 11.95,
                'compare_at_price' => 15.95,
                'stock' => 18,
                'featured' => false,
                'artwork' => '/images/products/griptape/g2.webp',
                'specs' => [['label' => 'Width', 'value' => '9 in'], ['label' => 'Length', 'value' => '33 in']],
            ],
            [
                'name' => 'Grizzly Stamp Griptape',
                'brand' => 'Grizzly',
                'category' => 'griptape',
                'short_description' => 'Clean white-backed grip sheet with a signature vertical Grizzly logo.',
                'description' => 'A sharp-looking sheet that keeps dependable traction underfoot while adding contrast to a fresh build.',
                'price' => 12.95,
                'compare_at_price' => 16.95,
                'stock' => 15,
                'featured' => false,
                'artwork' => '/images/products/griptape/g3.webp',
                'specs' => [['label' => 'Width', 'value' => '10 in'], ['label' => 'Length', 'value' => '33 in']],
            ],
        ]);

        $legacySampleSlugs = [
            'zero-skull-deck',
            'baker-logo-deck',
            'girl-heritage-deck',
            'santa-cruz-hand-deck',
            'independent-stage-11-truck',
            'venture-v-light-truck',
            'ace-hollow-truck',
            'bones-stf-wheels',
            'spitfire-formula-four',
            'dgk-street-wheels',
            'bones-reds-bearings',
            'mini-logo-bearings',
            'pig-prime-bearings',
            'ace-classic-griptape',
            'grizzly-stamp-griptape',
            'spitfire-flame-griptape',
        ];

        $activeSlugs = $products
            ->map(fn (array $product) => Str::slug($product['name']))
            ->all();

        Product::query()
            ->whereIn('slug', $legacySampleSlugs)
            ->whereNotIn('slug', $activeSlugs)
            ->delete();

        $products->each(function (array $product) {
            Product::query()->updateOrCreate([
                'slug' => Str::slug($product['name']),
            ], [
                ...$product,
                'slug' => Str::slug($product['name']),
            ]);
        });
    }
}
