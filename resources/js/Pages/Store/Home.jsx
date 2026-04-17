import ProductCard from '@/Components/ProductCard';
import ShopLayout from '@/Layouts/ShopLayout';
import { Link } from '@inertiajs/react';

export default function Home({ featuredProducts, categoryHighlights }) {
    return (
        <ShopLayout title="SUCKS">
            <section className="grid gap-6 lg:grid-cols-[1.05fr,0.95fr]">
                <div className="rounded-[2rem] border-2 border-stone-950 bg-stone-950 p-8 text-stone-50 shadow-[10px_10px_0_0_rgba(0,0,0,0.2)]">
                    <p className="text-xs uppercase tracking-[0.35em] text-stone-400">Landing Page</p>
                    <h1 className="mt-4 font-display text-6xl uppercase leading-[0.9]">SUCKS Keeps Every Setup Rolling.</h1>
                    <p className="mt-5 max-w-xl text-base text-stone-300">
                        Built around decks, trucks, wheels, bearings, and grip tape, SUCKS keeps the current storefront feel while stocking a sharper product lineup.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <Link href={route('shop.category')} className="rounded-full bg-red-600 px-5 py-3 text-sm font-bold uppercase tracking-[0.2em] text-white">
                            Shop Featured
                        </Link>
                        <Link href={route('cart.index')} className="rounded-full border border-white/30 px-5 py-3 text-sm font-bold uppercase tracking-[0.2em] text-white">
                            View Cart
                        </Link>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    {categoryHighlights.map((category) => (
                        <Link
                            key={category.key}
                            href={route('shop.category', category.key)}
                            className="rounded-[2rem] border-2 border-stone-950 bg-[rgba(255,252,247,0.92)] p-5 shadow-[8px_8px_0_0_rgba(0,0,0,0.12)] transition hover:-translate-y-1"
                        >
                            <div className="text-xs uppercase tracking-[0.28em] text-stone-500">Collection</div>
                            <div className="mt-2 font-display text-4xl uppercase">{category.label}</div>
                            <div className="mt-8 text-sm text-stone-600">{category.count} products available</div>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="rounded-[2rem] border-2 border-stone-950 bg-[rgba(255,252,247,0.92)] p-6 shadow-[8px_8px_0_0_rgba(0,0,0,0.12)]">
                <div className="mb-6 flex items-center justify-between gap-4">
                    <div>
                        <p className="text-xs uppercase tracking-[0.35em] text-stone-500">Featured Products</p>
                        <h2 className="font-display text-5xl uppercase">Best Sellers</h2>
                    </div>
                    <Link href={route('shop.category')} className="rounded-full border-2 border-stone-950 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em]">
                        View All
                    </Link>
                </div>

                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {featuredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} showCategory />
                    ))}
                </div>
            </section>
        </ShopLayout>
    );
}
