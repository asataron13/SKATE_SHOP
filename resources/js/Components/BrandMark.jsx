import ApplicationLogo from '@/Components/ApplicationLogo';
import { usePage } from '@inertiajs/react';

export default function BrandMark({ compact = false }) {
    const { shop } = usePage().props;

    return (
        <div className="flex items-center gap-3">
            <div className="overflow-hidden rounded-md border-2 border-stone-950 bg-white shadow-[4px_4px_0_0_rgba(0,0,0,0.18)]">
                <ApplicationLogo className="h-11 w-11 object-cover" />
            </div>
            <div>
                <div className="font-display text-2xl uppercase leading-none tracking-[0.16em] text-stone-950">
                    {shop.name}
                </div>
                {!compact && (
                    <div className="text-[10px] uppercase tracking-[0.35em] text-stone-500">
                        {shop.tagline}
                    </div>
                )}
            </div>
        </div>
    );
}
