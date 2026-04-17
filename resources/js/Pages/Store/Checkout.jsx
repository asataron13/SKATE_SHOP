import ProductArtwork from '@/Components/ProductArtwork';
import ShopLayout from '@/Layouts/ShopLayout';
import { formatCurrency } from '@/lib/format';
import { useForm, usePage } from '@inertiajs/react';

export default function Checkout({ items, summary, defaults }) {
    const { shop } = usePage().props;
    const form = useForm(defaults);

    return (
        <ShopLayout title="Checkout">
            <div className="grid gap-6 xl:grid-cols-[1fr,340px]">
                <section className="rounded-[2rem] border-2 border-stone-950 bg-[rgba(255,252,247,0.92)] p-6 shadow-[8px_8px_0_0_rgba(0,0,0,0.12)]">
                    <p className="text-xs uppercase tracking-[0.35em] text-stone-500">Check Out</p>
                    <h1 className="mt-3 font-display text-5xl uppercase">Delivery Details</h1>

                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            form.post(route('checkout.store'));
                        }}
                        className="mt-8 grid gap-4 md:grid-cols-2"
                    >
                        {[
                            ['customer_name', 'Full name'],
                            ['customer_email', 'Email address'],
                            ['phone', 'Phone'],
                            ['postal_code', 'Postal code'],
                            ['address_line', 'Full address'],
                            ['city', 'City'],
                            ['region', 'Region'],
                        ].map(([field, label]) => (
                            <label key={field} className={field === 'address_line' ? 'md:col-span-2' : ''}>
                                <span className="mb-2 block text-xs uppercase tracking-[0.24em] text-stone-500">{label}</span>
                                <input
                                    type="text"
                                    value={form.data[field]}
                                    onChange={(e) => form.setData(field, e.target.value)}
                                    className="w-full rounded-[1rem] border-2 border-stone-950 bg-white px-4 py-3 focus:border-red-600 focus:ring-0"
                                />
                                {form.errors[field] && <div className="mt-1 text-sm text-red-600">{form.errors[field]}</div>}
                            </label>
                        ))}

                        <label className="md:col-span-2">
                            <span className="mb-2 block text-xs uppercase tracking-[0.24em] text-stone-500">Payment Method</span>
                            <div className="grid gap-3 sm:grid-cols-2">
                                {Object.entries(shop.paymentMethods).map(([key, label]) => (
                                    <button
                                        key={key}
                                        type="button"
                                        onClick={() => form.setData('payment_method', key)}
                                        className={`rounded-[1rem] border-2 px-4 py-3 text-sm font-bold uppercase tracking-[0.2em] ${
                                            form.data.payment_method === key
                                                ? 'border-stone-950 bg-stone-950 text-white'
                                                : 'border-stone-300 bg-white'
                                        }`}
                                    >
                                        {label}
                                    </button>
                                ))}
                            </div>
                        </label>

                        <label className="md:col-span-2">
                            <span className="mb-2 block text-xs uppercase tracking-[0.24em] text-stone-500">Notes</span>
                            <textarea
                                value={form.data.notes}
                                onChange={(e) => form.setData('notes', e.target.value)}
                                rows="4"
                                className="w-full rounded-[1rem] border-2 border-stone-950 bg-white px-4 py-3 focus:border-red-600 focus:ring-0"
                            />
                        </label>

                        <div className="md:col-span-2">
                            <button
                                type="submit"
                                disabled={form.processing}
                                className="rounded-full bg-stone-950 px-6 py-3 text-sm font-bold uppercase tracking-[0.2em] text-white"
                            >
                                Place Order
                            </button>
                        </div>
                    </form>
                </section>

                <aside className="rounded-[2rem] border-2 border-stone-950 bg-stone-950 p-6 text-stone-50 shadow-[8px_8px_0_0_rgba(0,0,0,0.2)]">
                    <p className="text-xs uppercase tracking-[0.35em] text-stone-400">Order Summary</p>
                    <div className="mt-5 space-y-4">
                        {items.map((item) => (
                            <div key={item.product.id} className="grid grid-cols-[72px,1fr] gap-3 rounded-[1.2rem] border border-white/10 p-3">
                                <ProductArtwork artwork={item.product.artwork} category={item.product.category} name={item.product.name} className="min-h-[5rem]" />
                                <div>
                                    <div className="font-display text-xl uppercase">{item.product.name}</div>
                                    <div className="text-sm text-stone-400">Qty: {item.quantity}</div>
                                    <div className="mt-1 text-sm text-stone-200">{formatCurrency(item.line_total)}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6 space-y-3 text-sm">
                        <div className="flex justify-between"><span>Subtotal</span><span>{formatCurrency(summary.subtotal)}</span></div>
                        <div className="flex justify-between"><span>Shipping</span><span>{formatCurrency(summary.shipping)}</span></div>
                        <div className="flex justify-between border-t border-white/10 pt-3 text-white"><span>Total</span><span>{formatCurrency(summary.total)}</span></div>
                    </div>
                </aside>
            </div>
        </ShopLayout>
    );
}
