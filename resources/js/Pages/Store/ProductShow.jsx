import ProductArtwork from '@/Components/ProductArtwork';
import ProductCard from '@/Components/ProductCard';
import ShopLayout from '@/Layouts/ShopLayout';
import { formatCurrency } from '@/lib/format';
import { useForm } from '@inertiajs/react';

export default function ProductShow({ product, relatedProducts }) {
    const form = useForm({});

    return (
        <ShopLayout title={product.name} currentCategory={product.category}>
            <section className="grid gap-6 rounded-[2rem] border-2 border-stone-950 bg-[rgba(255,252,247,0.92)] p-6 shadow-[8px_8px_0_0_rgba(0,0,0,0.12)] lg:grid-cols-[1.15fr,0.85fr]">
                <ProductArtwork artwork={product.artwork} category={product.category} name={product.name} large />

                <div className="flex flex-col justify-center">
                    <p className="text-xs uppercase tracking-[0.35em] text-stone-500">{product.brand}</p>
                    <h1 className="mt-3 font-display text-6xl uppercase leading-[0.92]">{product.name}</h1>
                    <p className="mt-5 text-base text-stone-600">{product.description}</p>

                    <div className="mt-6 space-y-3 rounded-[1.5rem] border border-stone-300 bg-white p-5">
                        <div className="flex items-end gap-3">
                            <div className="font-display text-5xl">{formatCurrency(product.price)}</div>
                            {product.compare_at_price && (
                                <div className="pb-2 text-lg text-stone-400 line-through">
                                    {formatCurrency(product.compare_at_price)}
                                </div>
                            )}
                        </div>
                        <div className="text-sm uppercase tracking-[0.2em] text-stone-500">
                            Stock: {product.stock} ready to ship
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <button
                                type="button"
                                onClick={() => form.post(route('cart.store', product.id))}
                                disabled={form.processing}
                                className="rounded-full border-2 border-stone-950 px-5 py-3 text-sm font-bold uppercase tracking-[0.2em]"
                            >
                                Add To Cart
                            </button>
                            <button
                                type="button"
                                onClick={() =>
                                    form.post(route('cart.store', product.id), {
                                        onSuccess: () => window.location.assign(route('checkout.create')),
                                    })
                                }
                                disabled={form.processing}
                                className="rounded-full bg-stone-950 px-5 py-3 text-sm font-bold uppercase tracking-[0.2em] text-white"
                            >
                                Buy It Now
                            </button>
                        </div>
                    </div>

                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                        {(product.specs ?? []).map((spec) => (
                            <div key={spec.label} className="rounded-[1.2rem] border border-stone-300 bg-white p-4">
                                <div className="text-xs uppercase tracking-[0.24em] text-stone-500">{spec.label}</div>
                                <div className="mt-1 font-semibold">{spec.value}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="rounded-[2rem] border-2 border-stone-950 bg-[rgba(255,252,247,0.92)] p-6 shadow-[8px_8px_0_0_rgba(0,0,0,0.12)]">
                <div className="mb-6">
                    <p className="text-xs uppercase tracking-[0.35em] text-stone-500">More From The Rack</p>
                    <h2 className="font-display text-5xl uppercase">Related Products</h2>
                </div>
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                    {relatedProducts.map((item) => (
                        <ProductCard key={item.id} product={item} />
                    ))}
                </div>
            </section>
        </ShopLayout>
    );
}
