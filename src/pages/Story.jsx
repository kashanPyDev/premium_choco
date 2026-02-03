import React from 'react';

export default function Story() {
    return (
        <div className="pt-32 pb-20 px-8 min-h-screen bg-[#1a0f0a] flex flex-col items-center text-center">
            <div className="max-w-3xl">
                <span className="text-primary text-[10px] font-bold tracking-[0.3em] uppercase mb-6 block">Since 1894</span>
                <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-12 text-white">
                    The Legend of <br /> <span className="text-primary italic font-serif">L'Élite</span>
                </h1>

                <div className="prose prose-invert prose-lg mx-auto">
                    <p className="text-white/70 leading-relaxed mb-8 text-xl font-light">
                        It began in the shadow of the Andes, where the mists of the cloud forest embrace the rarest Criollo cacao trees. Our founder, Henri de Valois, sought not just chocolate, but the "nourriture des dieux" — the food of the gods.
                    </p>
                    <p className="text-white/60 leading-relaxed mb-8">
                        For over a century, strictly adhering to the "Method of Darkness," our chocolatiers have guarded the secret of the nocturnal harvest. We believe that cacao pods gathered under the light of the full moon retain a mystical essence, a flavor profile that machinery can never replicate.
                    </p>
                    <p className="text-white/60 leading-relaxed">
                        Today, L'Élite Cacao remains a bastion of slow luxury. Every batch is stone-ground for 72 hours, conched to silken perfection, and tempered by masters who have dedicated their lives to the art. We don't just make chocolate; we craft moments of absolute transcendence.
                    </p>
                </div>

                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-white/5">
                        <img src="https://images.unsplash.com/photo-1614357288647-a8b29f0ce63a?q=80&w=2670&auto=format&fit=crop" className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity duration-700" alt="Harvest" />
                    </div>
                    <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-white/5 md:mt-12">
                        <img src="https://images.unsplash.com/photo-1549007994-cb92caebd54b?q=80&w=2670&auto=format&fit=crop" className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity duration-700" alt="Process" />
                    </div>
                    <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-white/5">
                        <img src="https://images.unsplash.com/photo-1616031026526-7c858c89b78a?q=80&w=2574&auto=format&fit=crop" className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity duration-700" alt="Artisan" />
                    </div>
                </div>
            </div>
        </div>
    );
}
