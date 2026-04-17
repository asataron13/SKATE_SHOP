import ProductArtwork from '@/Components/ProductArtwork';
import ShopLayout from '@/Layouts/ShopLayout';
import { formatCurrency } from '@/lib/format';
import { Link } from '@inertiajs/react';

export default function OrderConfirmation({ order }) {
    return (
        <ShopLayout title="Order Confirmed">
            <section className="rounded-[2rem] border-2 border-stone-950 bg-[rgba(255,252,247,0.92)] p-8 text-center shadow-[8px_8px_0_0_rgba(0,0,0,0.12)]">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-4 border-stone-950 bg-lime-200 text-4xl">
                    ✓
                </div>
                <p className="mt-6 text-xs uppercase tracking-[0.35em] text-stone-500">Order Confirmation</p>
                <h1 className="mt-3 font-display text-5xl uppercase">Order Confirmed!</h1>
                <p className="mt-4 text-stone-600">Thanks for your purchase. Your order is now in the queue.</p>
            </section>

            <section className="grid gap-6 lg:grid-cols-[0.9fr,1.1fr]">
                <div className="rounded-[2rem] border-2 border-stone-950 bg-white p-6 shadow-[8px_8px_0_0_rgba(0,0,0,0.12)]">
                    <div className="grid grid-cols-3 gap-4 text-left">
                        <div>
                            <div className="text-xs uppercase tracking-[0.24em] text-stone-500">Order Number</div>
                            <div className="mt-2 font-semibold">{order.order_number}</div>
                        </div>
                        <div>
                            <div className="text-xs uppercase tracking-[0.24em] text-stone-500">Order Date</div>
                            <div className="mt-2 font-semibold">{new Date(order.created_at).toLocaleDateString()}</div>
                        </div>
                        <div>
                            <div className="text-xs uppercase tracking-[0.24em] text-stone-500">Status</div>
                            <div className="mt-2 font-semibold text-red-600">{order.status}</div>
                        </div>
                    </div>
                </div>

                <div className="space-y-4 rounded-[2rem] border-2 border-stone-950 bg-[rgba(255,252,247,0.92)] p-6 shadow-[8px_8px_0_0_rgba(0,0,0,0.12)]">
                    {order.items.map((item) => (
                        <div key={item.id} className="grid gap-4 rounded-[1.5rem] border border-stone-300 bg-white p-4 lg:grid-cols-[120px,1fr,120px] lg:items-center">
                            <ProductArtwork artwork={item.artwork} category={item.category} name={item.product_name} className="min-h-[8rem]" />
                            <div>
                                <div className="font-display text-3xl uppercase">{item.product_name}</div>
                                <div className="text-sm text-stone-500">Qty: {item.quantity}</div>
                            </div>
                            <div className="text-right font-display text-3xl">{formatCurrency(item.line_total)}</div>
                        </div>
                    ))}

                    <div className="rounded-[1.5rem] border border-stone-300 bg-white p-5 text-sm">
                        <div className="flex justify-between"><span>Subtotal</span><span>{formatCurrency(order.subtotal)}</span></div>
                        <div className="mt-2 flex justify-between"><span>Shipping</span><span>{formatCurrency(order.shipping_amount)}</span></div>
                        <div className="mt-4 flex justify-between border-t border-stone-200 pt-4 font-semibold"><span>Total</span><span>{formatCurrency(order.total_amount)}</span></div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        <Link href={route('shop.category')} className="rounded-full bg-stone-950 px-5 py-3 text-sm font-bold uppercase tracking-[0.2em] text-white">
                            Continue Shopping
                        </Link>
                        <Link href={route('dashboard')} className="rounded-full border-2 border-stone-950 px-5 py-3 text-sm font-bold uppercase tracking-[0.2em]">
                            View Account
                        </Link>
                    </div>
                </div>
            </section>
        </ShopLayout>
    );
}
