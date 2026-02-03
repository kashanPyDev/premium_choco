export default function Hero() {
    return (
        <div className="max-w-4xl mx-auto">
            <p className="text-primary text-sm font-bold tracking-[0.5em] uppercase mb-6">Established 1894</p>
            <h1 className="text-white text-6xl md:text-8xl font-black leading-none tracking-tighter mb-8 text-glow">
                L’ÉLITE <br /> CACAO
            </h1>
            <p className="text-lg md:text-xl text-white/70 font-light max-w-xl mx-auto mb-12 italic leading-relaxed">
                "Crafted in darkness, perfected for light. Experience the world's rarest single-origin harvests."
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <button className="gold-foil-hover min-w-[220px] h-14 bg-primary text-white text-sm font-bold tracking-[0.2em] uppercase rounded-lg transition-all flex items-center justify-center gap-2 border border-white/10">
                    Discover Collection
                </button>
                <button className="min-w-[220px] h-14 bg-white/5 backdrop-blur-md border border-white/20 hover:bg-white/10 text-white text-sm font-bold tracking-[0.2em] uppercase rounded-lg transition-all">
                    Watch Film
                </button>
            </div>
        </div>
    );
}
