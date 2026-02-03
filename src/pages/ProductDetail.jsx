import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
    const [quantity, setQuantity] = useState(1);
    const { addToCart } = useCart();
    const [showNotification, setShowNotification] = useState(false);

    const product = {
        id: 99, // Gold Truffle ID
        name: "Gold Truffle",
        desc: "24k Gold Infused",
        price: 85,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCZZDpqEbrTIQgSG3lLhk-WusNwhHif8StuvQlQrBRSaLl2ZlYyi_M9tzwSDIxYG0acFQxTzU2cntDcV_UHECEeK7FBP6KWA16BTIVNiXJlFXY5OUjSBkul0SwWHEZn5ltC_TgP-HZdH05BYnIZn6GextwRDmX2TKYgMiUGp6hvAdWqCpoRfDqASRYZ3ouhb4PLlqcMHJ2Ur-RP9AxAD1RZ3ExdRPmozjHGUIvGKG0j1BHxABdB4os3bw9gx8Tek-mEa0nJM60QW_k"
    };

    const handleAddToCart = () => {
        addToCart(product, quantity);
        setShowNotification(true);
        setTimeout(() => setShowNotification(false), 3000);
    };

    return (
        <div className="pt-24 min-h-screen bg-[#0f0a08] text-white">
            {/* Notification */}
            {showNotification && (
                <div className="fixed top-24 right-10 z-50 bg-primary text-black px-6 py-4 rounded shadow-2xl flex items-center gap-4 animate-bounce">
                    <span className="material-symbols-outlined">check_circle</span>
                    <div>
                        <p className="font-bold text-sm uppercase tracking-widest">Added to Atelier</p>
                        <p className="text-xs">{quantity}x {product.name}</p>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[85vh]">

                {/* Left: Product Image */}
                <div className="relative h-[60vh] lg:h-auto bg-[#1a120e] overflow-hidden group">
                    <div className="absolute top-8 left-8 z-20 border-l-2 border-primary pl-4">
                        <p className="text-primary text-[10px] font-bold tracking-[0.3em] uppercase mb-1">Vintage 2024</p>
                        <p className="text-white/50 text-xs italic font-light">Individually handcrafted in the heart of the Swiss Alps.</p>
                    </div>

                    <img
                        src={product.image}
                        alt="Gold Truffle"
                        className="w-full h-full object-cover object-center scale-90 group-hover:scale-100 transition-all duration-[1.5s]"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f0a08] via-transparent to-transparent lg:hidden"></div>
                </div>

                {/* Right: Details */}
                <div className="relative px-8 py-16 lg:p-24 flex flex-col justify-center">
                    <div className="flex gap-4 mb-4">
                        <span className="px-3 py-1 border border-primary/30 rounded-full text-[10px] font-bold tracking-widest text-primary uppercase">Limited Edition</span>
                        <span className="px-3 py-1 border border-white/10 rounded-full text-[10px] font-bold tracking-widest text-white/50 uppercase">24k Gold Infused</span>
                    </div>

                    <h1 className="text-6xl lg:text-7xl font-black italic tracking-tighter mb-6">
                        Gold <span className="text-primary not-italic">Truffle</span>
                    </h1>

                    <p className="text-white/70 text-lg leading-relaxed mb-10 max-w-md">
                        A masterpiece of rare Venezuelan Chuao cocoa, delicate 24k edible gold leaf, and a heart of smoked Bourbon vanilla ganache.
                    </p>

                    <div className="flex items-end gap-6 mb-16">
                        <span className="text-4xl font-bold text-primary">${product.price}.00</span>
                        <span className="text-lg text-white/30 line-through mb-1">$120.00</span>
                        <span className="ml-auto text-[10px] text-white/30 uppercase tracking-widest">Free Global Delivery</span>
                    </div>

                    {/* Scent & Flavor Profile */}
                    <div className="border-t border-white/10 pt-10 mb-12">
                        <h4 className="text-xs font-bold tracking-[0.3em] uppercase text-white/50 mb-8 text-center">Scent & Flavor Profile</h4>

                        <div className="space-y-8">
                            <div className="flex gap-6">
                                <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                                    <span className="material-symbols-outlined text-lg">water_drop</span>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold tracking-widest text-primary uppercase mb-1">Top Notes</p>
                                    <h5 className="text-lg font-bold mb-1">Fleur de Sel & Sicilian Citrus</h5>
                                    <p className="text-sm text-white/50 leading-relaxed">The immediate olfactory greeting of sea-harvested minerals and bright zest.</p>
                                </div>
                            </div>

                            <div className="flex gap-6">
                                <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                                    <span className="material-symbols-outlined text-lg">favorite</span>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold tracking-widest text-primary uppercase mb-1">Heart Notes</p>
                                    <h5 className="text-lg font-bold mb-1">75% Chuao Ganache & Hazelnut</h5>
                                    <p className="text-sm text-white/50 leading-relaxed">The core essence: rich, nutty undertones with a velvety melt-away texture.</p>
                                </div>
                            </div>

                            <div className="flex gap-6">
                                <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                                    <span className="material-symbols-outlined text-lg">forest</span>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold tracking-widest text-primary uppercase mb-1">Base Notes</p>
                                    <h5 className="text-lg font-bold mb-1">Smoked Oak & Bourbon Vanilla</h5>
                                    <p className="text-sm text-white/50 leading-relaxed">A lingering warmth that provides a deep, resonant finish to the experience.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="bg-[#1a120e] p-8 rounded-2xl border border-white/5">
                        <div className="flex justify-between items-center mb-6">
                            <div className="flex flex-col">
                                <span className="text-[10px] uppercase tracking-widest text-white/40 mb-2">Quantity</span>
                                <div className="flex items-center gap-4">
                                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="size-8 rounded bg-white/5 hover:bg-white/10 flex items-center justify-center text-white">-</button>
                                    <span className="font-bold w-4 text-center">{quantity}</span>
                                    <button onClick={() => setQuantity(quantity + 1)} className="size-8 rounded bg-white/5 hover:bg-white/10 flex items-center justify-center text-white">+</button>
                                </div>
                            </div>
                            <div className="flex flex-col items-end">
                                <span className="text-[10px] uppercase tracking-widest text-white/40 mb-1">In Stock</span>
                                <span className="text-xs font-bold text-green-500">Ready for Courier</span>
                            </div>
                        </div>
                        <button
                            onClick={handleAddToCart}
                            className="w-full bg-primary hover:bg-primary/90 text-black font-bold h-14 rounded-lg uppercase tracking-widest text-sm flex items-center justify-center gap-3 transition-colors"
                        >
                            <span className="material-symbols-outlined">shopping_bag</span>
                            Add to Atelier
                        </button>
                        <p className="text-[10px] text-center text-white/30 uppercase tracking-widest mt-4">Experience the art of slow chocolate. Each piece is made to order.</p>
                    </div>

                </div>
            </div>

            {/* Golden Craft Section */}
            <div className="py-24 px-8 max-w-7xl mx-auto">
                <h3 className="text-2xl font-bold mb-12">The Golden Craft</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="aspect-video rounded-2xl overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1623855244183-52fd8d3ce2f7?q=80&w=2574&auto=format&fit=crop" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" alt="Process 1" />
                    </div>
                    <div className="flex flex-col justify-center">
                        <div className="aspect-video rounded-2xl overflow-hidden mb-8">
                            <img src="https://images.unsplash.com/photo-1605634690858-a5796c808819?q=80&w=2670&auto=format&fit=crop" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" alt="Process 2" />
                        </div>
                        <p className="text-white/60 leading-relaxed text-sm">
                            Inspired by the gold leafing techniques of Renaissance artisans, our Master Chocolatiers hand-apply 24-karat edible gold to each truffle. The Chuao cocoa beans are sourced from a single estate in Venezuela, where they are fermented for precisely 120 hours to develop their signature profile.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
