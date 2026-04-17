import ProductArtwork from '@/Components/ProductArtwork';
import { formatCurrency } from '@/lib/format';
import { Link, useForm } from '@inertiajs/react';

export default function ProductCard({ product, showCategory = false }) {
    const form = useForm({});

    return (
        <div className="group flex h-full flex-col rounded-[2rem] border-2 border-stone-950 bg-[rgba(255,255,255,0.92)] p-4 shadow-[8px_8px_0_0_rgba(0,0,0,0.12)] transition hover:-translate-y-1">
            <Link href={route('products.show', product.slug)}>
                <ProductArtwork artwork={product.artwork} category={product.category} name={product.name} />
            </Link>

            <div className="mt-4 flex flex-1 flex-col">
                {showCategory && (
                    <div className="text-xs uppercase tracking-[0.24em] text-stone-500">
                        {product.category}
                    </div>
                )}
                <Link href={route('products.show', product.slug)} className="mt-1 font-display text-2xl uppercase leading-none">
                    {product.name}
                </Link>
                <p className="mt-2 text-sm text-stone-600">{product.short_description}</p>

                <div className="mt-4 flex items-end justify-between gap-3">
                    <div>
                        <div className="text-sm text-stone-500 line-through">
                            {product.compare_at_price ? formatCurrency(product.compare_at_price) : null}
                        </div>
                        <div className="font-display text-3xl">{formatCurrency(product.price)}</div>
                    </div>

                    <button
                        type="button"
                        onClick={() => form.post(route('cart.store', product.id))}
                        disabled={form.processing || product.stock < 1}
                        className="rounded-full bg-stone-950 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:bg-stone-400"
                    >
                        {product.stock < 1 ? 'Sold Out' : 'Add to Cart'}
                    </button>
                </div>
            </div>
        </div>
    );
}
