import ProductCard from '@/Components/ProductCard';
import ShopLayout from '@/Layouts/ShopLayout';
import { router } from '@inertiajs/react';

export default function Category({ products, filters, categoryLabel }) {
    const submit = (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);

        router.get(
            route('shop.category', filters.category),
            { search: form.get('search') },
            { preserveState: true, replace: true },
        );
    };

    return (
        <ShopLayout title={categoryLabel} currentCategory={filters.category}>
            <section className="rounded-[2rem] border-2 border-stone-950 bg-[rgba(255,252,247,0.92)] p-6 shadow-[8px_8px_0_0_rgba(0,0,0,0.12)]">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <p className="text-xs uppercase tracking-[0.35em] text-stone-500">Product Listing</p>
                        <h1 className="font-display text-5xl uppercase">{categoryLabel}</h1>
                    </div>

                    <form onSubmit={submit} className="flex gap-3">
                        <input
                            type="text"
                            name="search"
                            defaultValue={filters.search}
                            placeholder="Search brand or product"
                            className="w-full rounded-full border-2 border-stone-950 bg-white px-4 py-3 text-sm focus:border-red-600 focus:ring-0 lg:w-80"
                        />
                        <button className="rounded-full bg-stone-950 px-5 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white">
                            Search
                        </button>
                    </form>
                </div>
            </section>

            <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </section>
        </ShopLayout>
    );
}
