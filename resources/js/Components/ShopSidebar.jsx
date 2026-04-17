import { Link, usePage } from '@inertiajs/react';

export default function ShopSidebar({ currentCategory = null }) {
    const { shop } = usePage().props;

    return (
        <aside className="space-y-5 rounded-[2rem] border-2 border-stone-950 bg-[rgba(255,252,247,0.88)] p-6 shadow-[10px_10px_0_0_rgba(0,0,0,0.14)]">
            <div>
                <p className="font-display text-3xl uppercase tracking-[0.08em]">
                    {shop.name}
                </p>
                <p className="mt-2 text-sm text-stone-600">
                    Street-ready hardgoods, decks, and parts from the SUCKS rack.
                </p>
            </div>

            <nav className="space-y-2 text-xl uppercase leading-tight">
                {Object.entries(shop.categories).map(([key, label]) => (
                    <Link
                        key={key}
                        href={route('shop.category', key)}
                        className={`block rounded-xl px-3 py-2 transition ${
                            currentCategory === key
                                ? 'bg-stone-950 text-stone-50'
                                : 'hover:bg-stone-200/80'
                        }`}
                    >
                        {label}
                    </Link>
                ))}
            </nav>
        </aside>
    );
}
