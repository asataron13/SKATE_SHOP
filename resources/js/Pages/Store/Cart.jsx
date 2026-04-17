import ProductArtwork from '@/Components/ProductArtwork';
import ShopLayout from '@/Layouts/ShopLayout';
import { formatCurrency } from '@/lib/format';
import { Link, useForm } from '@inertiajs/react';

function QuantityForm({ product, quantity }) {
    const form = useForm({ quantity });

    return (
        <form onSubmit={(e) => {
            e.preventDefault();
            form.patch(route('cart.update', product.id));
        }}>
            <input
                type="number"
                min="0"
                max="99"
                value={form.data.quantity}
                onChange={(e) => form.setData('quantity', Number(e.target.value))}
                className="w-20 rounded-xl border border-stone-300 px-3 py-2 text-center"
            />
        </form>
    );
}

export default function Cart({ items, summary }) {
    return (
        <ShopLayout title="Cart">
            <section className="rounded-[2rem] border-2 border-stone-950 bg-[rgba(255,252,247,0.92)] p-6 shadow-[8px_8px_0_0_rgba(0,0,0,0.12)]">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <p className="text-xs uppercase tracking-[0.35em] text-stone-500">Cart</p>
                        <h1 className="font-display text-5xl uppercase">Your Setup</h1>
                    </div>
                    <div className="rounded-[1.5rem] border border-stone-300 bg-white px-5 py-4">
                        <div className="text-xs uppercase tracking-[0.25em] text-stone-500">Estimated Total</div>
                        <div className="font-display text-4xl">{formatCurrency(summary.total)}</div>
                    </div>
                </div>
            </section>

            <div className="grid gap-6 xl:grid-cols-[1fr,320px]">
                <section className="space-y-4 rounded-[2rem] border-2 border-stone-950 bg-[rgba(255,252,247,0.92)] p-6 shadow-[8px_8px_0_0_rgba(0,0,0,0.12)]">
                    {items.length === 0 && (
                        <div className="rounded-[1.5rem] border border-dashed border-stone-300 p-10 text-center text-stone-500">
                            Your cart is empty. Start with a fresh deck or build a complete setup.
                        </div>
                    )}

                    {items.map((item) => (
                        <div key={item.product.id} className="grid gap-4 rounded-[1.5rem] border border-stone-300 bg-white p-4 lg:grid-cols-[140px,1fr,auto,auto] lg:items-center">
                            <ProductArtwork artwork={item.product.artwork} category={item.product.category} name={item.product.name} className="min-h-[8rem]" />
                            <div>
                                <div className="font-display text-3xl uppercase">{item.product.name}</div>
                                <div className="text-sm uppercase tracking-[0.2em] text-stone-500">{item.product.brand}</div>
                                <div className="mt-2 text-sm text-stone-600">In stock: {item.product.stock}</div>
                            </div>
                            <QuantityForm product={item.product} quantity={item.quantity} />
                            <div className="space-y-3 text-right">
                                <div className="font-display text-3xl">{formatCurrency(item.line_total)}</div>
                                <Link
                                    href={route('cart.destroy', item.product.id)}
                                    method="delete"
                                    as="button"
                                    className="text-xs uppercase tracking-[0.2em] text-red-600"
                                >
                                    Remove
                                </Link>
                            </div>
                        </div>
                    ))}
                </section>

                <aside className="rounded-[2rem] border-2 border-stone-950 bg-stone-950 p-6 text-stone-50 shadow-[8px_8px_0_0_rgba(0,0,0,0.2)]">
                    <p className="text-xs uppercase tracking-[0.35em] text-stone-400">Order Summary</p>
                    <div className="mt-6 space-y-4 text-sm">
                        <div className="flex justify-between"><span>Items</span><span>{summary.count}</span></div>
                        <div className="flex justify-between"><span>Subtotal</span><span>{formatCurrency(summary.subtotal)}</span></div>
                        <div className="flex justify-between"><span>Shipping</span><span>{formatCurrency(summary.shipping)}</span></div>
                        <div className="flex justify-between border-t border-white/10 pt-4 text-white">
                            <span>Total</span>
                            <span>{formatCurrency(summary.total)}</span>
                        </div>
                    </div>
                    <Link
                        href={route('checkout.create')}
                        className="mt-8 block rounded-full bg-red-600 px-5 py-3 text-center text-sm font-bold uppercase tracking-[0.2em] text-white"
                    >
                        Checkout
                    </Link>
                </aside>
            </div>
        </ShopLayout>
    );
}
