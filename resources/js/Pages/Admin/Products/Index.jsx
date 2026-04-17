import AdminLayout from '@/Layouts/AdminLayout';
import { formatCurrency } from '@/lib/format';
import { Link, router } from '@inertiajs/react';

export default function Index({ products, filters }) {
    return (
        <AdminLayout title="Products">
            <section className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <input
                        type="text"
                        defaultValue={filters.search}
                        placeholder="Search products"
                        onChange={(e) =>
                            router.get(route('admin.products.index'), { search: e.target.value }, { preserveState: true, replace: true })
                        }
                        className="w-full rounded-full border border-white/15 bg-black/20 px-4 py-3 text-sm text-white placeholder:text-stone-500 lg:max-w-sm"
                    />
                    <Link href={route('admin.products.create')} className="rounded-full bg-white px-5 py-3 text-sm font-bold uppercase tracking-[0.2em] text-stone-950">
                        New Product
                    </Link>
                </div>

                <div className="mt-6 overflow-x-auto">
                    <table className="min-w-full text-left text-sm">
                        <thead className="text-xs uppercase tracking-[0.22em] text-stone-400">
                            <tr>
                                <th className="pb-3">Product</th>
                                <th className="pb-3">Category</th>
                                <th className="pb-3">Price</th>
                                <th className="pb-3">Stock</th>
                                <th className="pb-3">Status</th>
                                <th className="pb-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {products.map((product) => (
                                <tr key={product.id}>
                                    <td className="py-4">
                                        <div className="flex items-center gap-3">
                                            {product.artwork && (
                                                <img
                                                    src={product.artwork}
                                                    alt={product.name}
                                                    className="h-12 w-12 rounded-xl bg-white object-contain p-1"
                                                />
                                            )}
                                            <div>
                                                <div className="font-semibold text-white">{product.name}</div>
                                                <div className="text-stone-400">{product.brand}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-4 capitalize">{product.category}</td>
                                    <td className="py-4">{formatCurrency(product.price)}</td>
                                    <td className="py-4">{product.stock}</td>
                                    <td className="py-4">{product.active ? 'Active' : 'Hidden'}</td>
                                    <td className="py-4 text-right">
                                        <div className="flex justify-end gap-3">
                                            <Link href={route('admin.products.edit', product.id)} className="text-white">
                                                Edit
                                            </Link>
                                            <Link href={route('admin.products.destroy', product.id)} method="delete" as="button" className="text-red-400">
                                                Delete
                                            </Link>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </AdminLayout>
    );
}
