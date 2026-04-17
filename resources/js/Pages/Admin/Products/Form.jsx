import AdminLayout from '@/Layouts/AdminLayout';
import { useForm, usePage } from '@inertiajs/react';

export default function Form({ product }) {
    const { shop } = usePage().props;
    const imageOptions = {
        griptape: [
            '/images/products/griptape/g1.webp',
            '/images/products/griptape/g2.webp',
            '/images/products/griptape/g3.webp',
        ],
        bearings: [
            '/images/products/bearings/b1.webp',
            '/images/products/bearings/b2.webp',
            '/images/products/bearings/b3.webp',
        ],
        wheels: [
            '/images/products/wheels/w1.webp',
            '/images/products/wheels/w2.webp',
            '/images/products/wheels/w3.webp',
        ],
        trucks: [
            '/images/products/trucks/t1.webp',
            '/images/products/trucks/t2.webp',
            '/images/products/trucks/t3.webp',
        ],
        decks: [
            '/images/products/decks/d1.webp',
            '/images/products/decks/d2.webp',
            '/images/products/decks/d3.webp',
        ],
    };
    const form = useForm({
        name: product?.name ?? '',
        slug: product?.slug ?? '',
        brand: product?.brand ?? '',
        category: product?.category ?? 'decks',
        short_description: product?.short_description ?? '',
        description: product?.description ?? '',
        price: product?.price ?? '',
        compare_at_price: product?.compare_at_price ?? '',
        stock: product?.stock ?? 0,
        featured: Boolean(product?.featured),
        active: product ? Boolean(product?.active) : true,
        artwork: product?.artwork ?? '',
        specsText: (product?.specs ?? []).map((spec) => `${spec.label}:${spec.value}`).join('\n'),
    });

    const submit = (e) => {
        e.preventDefault();

        form.transform((data) => ({
            ...data,
            specs: data.specsText
                .split('\n')
                .map((line) => line.trim())
                .filter(Boolean)
                .map((line) => {
                    const [label, ...rest] = line.split(':');
                    return { label: label.trim(), value: rest.join(':').trim() };
                }),
        }));

        if (product) {
            form.put(route('admin.products.update', product.id));
            return;
        }

        form.post(route('admin.products.store'));
    };

    return (
        <AdminLayout title={product ? 'Edit Product' : 'Create Product'}>
            <form onSubmit={submit} className="space-y-6 rounded-[2rem] border border-white/10 bg-white/5 p-6">
                <div className="grid gap-4 md:grid-cols-2">
                    {[
                        ['name', 'Product name'],
                        ['slug', 'Slug'],
                        ['brand', 'Brand'],
                        ['price', 'Price'],
                        ['compare_at_price', 'Compare at price'],
                        ['stock', 'Stock'],
                    ].map(([field, label]) => (
                        <label key={field}>
                            <span className="mb-2 block text-xs uppercase tracking-[0.24em] text-stone-400">{label}</span>
                            <input
                                type={['price', 'compare_at_price'].includes(field) ? 'number' : field === 'stock' ? 'number' : 'text'}
                                value={form.data[field]}
                                onChange={(e) => form.setData(field, e.target.value)}
                                step={['price', 'compare_at_price'].includes(field) ? '0.01' : undefined}
                                min={field === 'stock' || ['price', 'compare_at_price'].includes(field) ? '0' : undefined}
                                className="w-full rounded-[1rem] border border-white/15 bg-black/20 px-4 py-3 text-white"
                            />
                        </label>
                    ))}

                    <label>
                        <span className="mb-2 block text-xs uppercase tracking-[0.24em] text-stone-400">Category</span>
                        <select
                            value={form.data.category}
                            onChange={(e) => form.setData('category', e.target.value)}
                            className="w-full rounded-[1rem] border border-white/15 bg-black/20 px-4 py-3 text-white"
                        >
                            {Object.entries(shop.categories).map(([key, label]) => (
                                <option key={key} value={key}>{label}</option>
                            ))}
                        </select>
                    </label>

                    <label className="md:col-span-2">
                        <span className="mb-2 block text-xs uppercase tracking-[0.24em] text-stone-400">Product image</span>
                        <select
                            value={form.data.artwork}
                            onChange={(e) => form.setData('artwork', e.target.value)}
                            className="w-full rounded-[1rem] border border-white/15 bg-black/20 px-4 py-3 text-white"
                        >
                            <option value="">Select an image path</option>
                            {imageOptions[form.data.category]?.map((path) => (
                                <option key={path} value={path}>{path}</option>
                            ))}
                        </select>
                    </label>
                </div>

                {form.data.artwork && (
                    <div className="rounded-[1.5rem] border border-white/10 bg-black/20 p-4">
                        <span className="mb-3 block text-xs uppercase tracking-[0.24em] text-stone-400">Preview</span>
                        <img src={form.data.artwork} alt="Product preview" className="h-48 w-full rounded-[1rem] object-contain bg-white p-4" />
                    </div>
                )}

                <label className="block">
                    <span className="mb-2 block text-xs uppercase tracking-[0.24em] text-stone-400">Short description</span>
                    <input
                        value={form.data.short_description}
                        onChange={(e) => form.setData('short_description', e.target.value)}
                        className="w-full rounded-[1rem] border border-white/15 bg-black/20 px-4 py-3 text-white"
                    />
                </label>

                <label className="block">
                    <span className="mb-2 block text-xs uppercase tracking-[0.24em] text-stone-400">Description</span>
                    <textarea
                        rows="4"
                        value={form.data.description}
                        onChange={(e) => form.setData('description', e.target.value)}
                        className="w-full rounded-[1rem] border border-white/15 bg-black/20 px-4 py-3 text-white"
                    />
                </label>

                <label className="block">
                    <span className="mb-2 block text-xs uppercase tracking-[0.24em] text-stone-400">Specs (one per line, format: Label:Value)</span>
                    <textarea
                        rows="5"
                        value={form.data.specsText}
                        onChange={(e) => form.setData('specsText', e.target.value)}
                        className="w-full rounded-[1rem] border border-white/15 bg-black/20 px-4 py-3 text-white"
                    />
                </label>

                <div className="flex flex-wrap gap-4">
                    <label className="flex items-center gap-3">
                        <input type="checkbox" checked={form.data.featured} onChange={(e) => form.setData('featured', e.target.checked)} />
                        <span>Featured</span>
                    </label>
                    <label className="flex items-center gap-3">
                        <input type="checkbox" checked={form.data.active} onChange={(e) => form.setData('active', e.target.checked)} />
                        <span>Active</span>
                    </label>
                </div>

                {Object.keys(form.errors).length > 0 && (
                  <div className="rounded-[1rem] bg-red-500/20 p-4 border border-red-500/50">
                    <h4 className="font-bold text-red-400 mb-2">Validation Errors:</h4>
                    <ul className="space-y-1 text-sm">
                      {Object.entries(form.errors).map(([field, message]) => (
                        <li key={field} className="list-disc ml-4">
                          <span className="font-semibold">{field}:</span> {message}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <button
                  type="submit"
                  disabled={form.processing}
                  className="flex cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold uppercase tracking-[0.2em] text-stone-950 shadow-lg transition-all hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {form.processing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Saving...
                    </>
                  ) : (
                    product ? 'Save Changes' : 'Create Product'
                  )}
                </button>
            </form>
        </AdminLayout>
    );
}
