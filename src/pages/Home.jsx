import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Carousel from '../components/Carousel';

export default function Home() {
    return (
        <>
            <div className="fixed inset-0 z-0">
                <div className="absolute inset-0 bg-black/40 z-10"></div>
                <div className="w-full h-full bg-cover bg-center" data-alt="Slow motion liquid dark chocolate swirling smoothly" style={{ backgroundImage: "linear-gradient(to bottom, rgba(26, 15, 10, 0.8), rgba(26, 15, 10, 0.2), rgba(26, 15, 10, 0.9)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuAxsEGrehRwD-Y8PGQCCGWm0UAYGeF_I6Lu0HSeTPRgqCFqo12NIVy-2_PmThoY0tC5Iyhhzi88dl3JIivvWQHbceN73Wy2g1JPhAwcp8Ue46iOMwZjGDlFwhtHfBdo6rKKB4uRYpiy0Z7JCytGYLyj4peBAg2HITKlbsBAt1BVE2Y9FX_h0ccGqHN8XeHef5-AVt6gh7RV2ak0xTzpKYgRQ9DKveFiNlv507pvdLtqvmkyAGX3EovZSEplJCCOVP1hO1d8mvFeNv8')" }}>
                </div>
            </div>

            <main className="relative z-20 flex-1 flex flex-col items-center justify-center text-center px-4 pt-20 pb-40">
                <Hero />
                <Features />
            </main>

            <Carousel />

            {/* Scroll Indicator */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-2 text-white/40 animate-bounce">
                <span className="text-[10px] tracking-[0.3em] uppercase font-bold">Scroll</span>
                <span className="material-symbols-outlined">expand_more</span>
            </div>

            {/* Decorative Side Elements */}
            <div className="fixed left-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-8 opacity-40">
                <span className="text-[10px] tracking-widest uppercase [writing-mode:vertical-lr] font-bold">Instagram</span>
                <span className="text-[10px] tracking-widest uppercase [writing-mode:vertical-lr] font-bold">Twitter</span>
                <span className="text-[10px] tracking-widest uppercase [writing-mode:vertical-lr] font-bold">Facebook</span>
            </div>
        </>
    );
}
