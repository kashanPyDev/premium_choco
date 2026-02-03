import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Collection() {
    const [selectedTaste, setSelectedTaste] = useState(null);
    const [selectedOrigin, setSelectedOrigin] = useState(null);

    const products = [
        {
            id: 1,
            name: "Midnight Truffle",
            tag: "Single Origin",
            category: "Dark Cocoa",
            origin: "Ecuador",
            price: 45,
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCZZDpqEbrTIQgSG3lLhk-WusNwhHif8StuvQlQrBRSaLl2ZlYyi_M9tzwSDIxYG0acFQxTzU2cntDcV_UHECEeK7FBP6KWA16BTIVNiXJlFXY5OUjSBkul0SwWHEZn5ltC_TgP-HZdH05BYnIZn6GextwRDmX2TKYgMiUGp6hvAdWqCpoRfDqASRYZ3ouhb4PLlqcMHJ2Ur-RP9AxAD1RZ3ExdRPmozjHGUIvGKG0j1BHxABdB4os3bw9gx8Tek-mEa0nJM60QW_k",
            overlayColor: "from-blue-900/40"
        },
        {
            id: 2,
            name: "Velvet Sea Salt",
            tag: "Smooth Silk",
            category: "Milk Silk",
            origin: "Madagascar",
            price: 38,
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQ6hDe3vyeEcfHSY8EcfLElZyLp0tC2-jsDVP_BY87M27Lt_GG3tv0Soyp2dOXbXPeJEogAZvRRBLXdMpDa6mB0LghysgjXC8Q7IkHQggoXm229tjcyALRAdzOc2l0jJWd0Dk4EpY8PmEAcT10-Fdgp59PaKiqoRof83jFiquiRor4swa05yxV25OxFjUIBjOG_z_SvaUpnSxSn7Z3IYv4SphLu1TCD_Sxuj8wDxiiQJhn6HaC2212qP1oXLwjb4NcaHzCP9bgXbU",
            overlayColor: "from-amber-100/20"
        },
        {
            id: 3,
            name: "Ecuadorian Gold",
            tag: "Reserve Batch",
            category: "Dark Cocoa",
            origin: "Ecuador",
            price: 62,
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBlInOwfBH30LXTpLaP3rMKaoxHhIv_wKYoRGmrpES8kWpPVTlOw-aPa07lbtpMx8YLHDc9VfK8f30kSTZWn6dVfjrN-uhL-U_Drj3WMP2ycen1ZAFxPWij3RkSrpW7ozpI3KVCY19TcQ1r47qqsGl03R9DXqY0GhAopjbJdRp3ecERQRRRqfdaxFyJ_tl3nRkuWPadaPQtrE_w2hwED78HB8QPTLYPql54H44WOGgjojMfHmV2JPMuuZhn2Bb3O8rvHW-MMl-6GQA",
            overlayColor: "from-yellow-600/30"
        },
        {
            id: 4,
            name: "Hazelnut Ganache",
            tag: "Praline",
            category: "Truffle Hearts",
            origin: "Ghana",
            price: 35,
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBG8kttHzcZRDXIDrCIaJI9fdNFPfiCPVlHzvFo82SnW8f_1xcN3fS-3ce4d6y21pR_LNku1_kPRvb5AXbiYge10oWnZ3W3ACec5Ix3rlMK_xauKssfl9dy_eo8frVtZu5UkCA7CzDpVz4WW5z0G2F037QxWNxnZWMM3OEIk8vuKKyOAY26lP4jPlaFtU5ssgmUUUoSVkkp6rgpH4GRVvzVTjfaYxUq_zT8ea0qPxKRhJyv67P47_6PZAKRAtpKQYO-ueelZsULtK0",
            overlayColor: "from-orange-900/40"
        },
        {
            id: 5,
            name: "Lavender Infusion",
            tag: "Botanical",
            category: "Infused Blends",
            origin: "Madagascar",
            price: 42,
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBG8kttHzcZRDXIDrCIaJI9fdNFPfiCPVlHzvFo82SnW8f_1xcN3fS-3ce4d6y21pR_LNku1_kPRvb5AXbiYge10oWnZ3W3ACec5Ix3rlMK_xauKssfl9dy_eo8frVtZu5UkCA7CzDpVz4WW5z0G2F037QxWNxnZWMM3OEIk8vuKKyOAY26lP4jPlaFtU5ssgmUUUoSVkkp6rgpH4GRVvzVTjfaYxUq_zT8ea0qPxKRhJyv67P47_6PZAKRAtpKQYO-ueelZsULtK0", // Placeholder
            overlayColor: "from-purple-900/30"
        },
        {
            id: 6,
            name: "Wild Berry Dark",
            tag: "Forest Collection",
            category: "Infused Blends",
            origin: "Ghana",
            price: 39,
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQ6hDe3vyeEcfHSY8EcfLElZyLp0tC2-jsDVP_BY87M27Lt_GG3tv0Soyp2dOXbXPeJEogAZvRRBLXdMpDa6mB0LghysgjXC8Q7IkHQggoXm229tjcyALRAdzOc2l0jJWd0Dk4EpY8PmEAcT10-Fdgp59PaKiqoRof83jFiquiRor4swa05yxV25OxFjUIBjOG_z_SvaUpnSxSn7Z3IYv4SphLu1TCD_Sxuj8wDxiiQJhn6HaC2212qP1oXLwjb4NcaHzCP9bgXbU", // Placeholder
            overlayColor: "from-green-900/30"
        }
    ];

    const toggleTaste = (taste) => {
        setSelectedTaste(prev => prev === taste ? null : taste);
    };

    const toggleOrigin = (origin) => {
        setSelectedOrigin(prev => prev === origin ? null : origin);
    };

    const resetFilters = () => {
        setSelectedTaste(null);
        setSelectedOrigin(null);
    };

    const filteredProducts = products.filter(product => {
        const matchTaste = selectedTaste ? product.category === selectedTaste : true;
        const matchOrigin = selectedOrigin ? product.origin === selectedOrigin : true;
        return matchTaste && matchOrigin;
    });

    return (
        <div className="pt-24 pb-20 px-8 min-h-screen bg-[#1a0f0a]">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-12">

                {/* Sidebar Filters */}
                <aside className="lg:col-span-1 space-y-12">
                    <div>
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-primary font-bold text-lg tracking-widest uppercase">Taste Profile</h3>
                            {(selectedTaste || selectedOrigin) && (
                                <button onClick={resetFilters} className="text-[10px] text-white/40 hover:text-white uppercase tracking-widest transition-colors">Reset</button>
                            )}
                        </div>

                        <p className="text-xs text-white/40 mb-4">Filter by cocoa density & variety</p>
                        <div className="space-y-4">
                            {['Dark Cocoa', 'Milk Silk', 'Truffle Hearts', 'Infused Blends'].map(filter => (
                                <button
                                    key={filter}
                                    onClick={() => toggleTaste(filter)}
                                    className={`flex items-center gap-3 w-full text-left group`}
                                >
                                    <span className={`w-4 h-4 rounded-full border border-white/20 transition-all flex items-center justify-center ${selectedTaste === filter ? 'bg-primary border-primary' : 'group-hover:border-primary'}`}>
                                        {selectedTaste === filter && <span className="size-1.5 rounded-full bg-[#1a0f0a]"></span>}
                                    </span>
                                    <span className={`text-sm tracking-widest uppercase transition-colors ${selectedTaste === filter ? 'text-white' : 'text-white/50 group-hover:text-white'}`}>{filter}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-primary font-bold text-lg mb-6 tracking-widest uppercase">Origin</h3>
                        <div className="space-y-4">
                            {['Ecuador', 'Madagascar', 'Ghana'].map(origin => (
                                <button
                                    key={origin}
                                    onClick={() => toggleOrigin(origin)}
                                    className="flex items-center gap-3 w-full text-left group"
                                >
                                    <span className={`w-4 h-4 rounded-full border border-white/20 transition-all flex items-center justify-center ${selectedOrigin === origin ? 'bg-primary border-primary' : 'group-hover:border-primary'}`}>
                                        {selectedOrigin === origin && <span className="size-1.5 rounded-full bg-[#1a0f0a]"></span>}
                                    </span>
                                    <span className={`text-sm tracking-widest uppercase transition-colors ${selectedOrigin === origin ? 'text-white' : 'text-white/50 group-hover:text-white'}`}>{origin}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <div className="lg:col-span-3">
                    {/* Header */}
                    <div className="bg-[#27201c] rounded-3xl p-10 mb-12 relative overflow-hidden">
                        <div className="relative z-10">
                            <h1 className="text-5xl md:text-6xl font-black text-white mb-2 tracking-tighter">
                                Artistry in <br />
                                <span className="italic text-primary font-serif">Every Bite</span>
                            </h1>
                            <p className="text-white/60 max-w-xl mt-6 leading-relaxed">
                                Discover our curated collection of hand-crafted chocolates, sourced from single-origin plantations and blended with rare botanicals.
                            </p>
                            <div className="flex gap-4 mt-8">
                                <button className="bg-primary hover:bg-primary/90 text-white px-8 py-3 text-xs font-bold tracking-widest uppercase rounded">Explore All</button>
                                <button className="bg-white/5 border border-white/10 hover:bg-white/10 text-white px-8 py-3 text-xs font-bold tracking-widest uppercase rounded">Membership</button>
                            </div>
                        </div>
                    </div>

                    {/* Product Grid */}
                    {filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                            {filteredProducts.map(product => (
                                <Link to={`/product/${product.id}`} key={product.id} className="group relative bg-[#1e1612] rounded-2xl overflow-hidden shadow-2xl hover:-translate-y-2 transition-transform duration-500">
                                    <div className="aspect-square bg-[#27201c] relative overflow-hidden">
                                        <div className={`absolute inset-0 bg-gradient-to-t ${product.overlayColor} to-transparent z-10 opacity-60`}></div>
                                        <img src={product.image} alt={product.name} className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-80 group-hover:scale-110 transition-transform duration-700" />
                                        <img src={product.image} alt={product.name} className="absolute inset-0 w-full h-full object-cover z-0 group-hover:scale-110 transition-transform duration-700" />
                                    </div>

                                    <div className="absolute inset-0 z-20 p-6 flex flex-col justify-end bg-gradient-to-t from-black/80 via-transparent to-transparent">
                                        <span className="text-primary text-[10px] font-bold tracking-[0.2em] uppercase mb-1">{product.tag}</span>
                                        <div className="flex justify-between items-end">
                                            <h3 className="text-xl font-bold text-white">{product.name}</h3>
                                            <span className="text-lg font-bold text-primary">${product.price}</span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-20 text-center opacity-50">
                            <span className="material-symbols-outlined text-4xl mb-4">diamond</span>
                            <p className="text-lg uppercase tracking-widest">No Creations Found</p>
                            <button onClick={resetFilters} className="text-primary text-xs mt-4 hover:underline">Clear all filters</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
