export default function ProductArtwork({
    artwork,
    category,
    name = 'Product image',
    className = '',
    large = false,
}) {
    return (
        <div
            className={`grain-card flex items-center justify-center overflow-hidden rounded-[28px] border-[3px] border-stone-950 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.8),rgba(255,255,255,0.6))] ${
                large ? 'min-h-[24rem]' : 'min-h-[16rem]'
            } ${className}`}
        >
            {artwork ? (
                <img
                    src={artwork}
                    alt={name}
                    className={`h-full w-full object-contain p-4 ${
                        category === 'bearings' || category === 'wheels' ? 'max-h-[92%]' : ''
                    }`}
                />
            ) : (
                <div className="font-display text-3xl uppercase tracking-[0.2em] text-stone-400">
                    No Image
                </div>
            )}
        </div>
    );
}
