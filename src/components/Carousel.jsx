export default function Carousel() {
    const products = [
        {
            name: "Noir Intense",
            desc: "85% Single Origin Ecuador",
            price: "$42.00",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCZZDpqEbrTIQgSG3lLhk-WusNwhHif8StuvQlQrBRSaLl2ZlYyi_M9tzwSDIxYG0acFQxTzU2cntDcV_UHECEeK7FBP6KWA16BTIVNiXJlFXY5OUjSBkul0SwWHEZn5ltC_TgP-HZdH05BYnIZn6GextwRDmX2TKYgMiUGp6hvAdWqCpoRfDqASRYZ3ouhb4PLlqcMHJ2Ur-RP9AxAD1RZ3ExdRPmozjHGUIvGKG0j1BHxABdB4os3bw9gx8Tek-mEa0nJM60QW_k",
            alt: "Elegant square of dark chocolate with gold leaf"
        },
        {
            name: "Infused Truffles",
            desc: "Botanical & Spice Infusions",
            price: "$68.00",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBG8kttHzcZRDXIDrCIaJI9fdNFPfiCPVlHzvFo82SnW8f_1xcN3fS-3ce4d6y21pR_LNku1_kPRvb5AXbiYge10oWnZ3W3ACec5Ix3rlMK_xauKssfl9dy_eo8frVtZu5UkCA7CzDpVz4WW5z0G2F037QxWNxnZWMM3OEIk8vuKKyOAY26lP4jPlaFtU5ssgmUUUoSVkkp6rgpH4GRVvzVTjfaYxUq_zT8ea0qPxKRhJyv67P47_6PZAKRAtpKQYO-ueelZsULtK0",
            alt: "Box of artisanal chocolate truffles"
        },
        {
            name: "Velvet Milk",
            desc: "Smooth Alpine Cream & Salt",
            price: "$38.00",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQ6hDe3vyeEcfHSY8EcfLElZyLp0tC2-jsDVP_BY87M27Lt_GG3tv0Soyp2dOXbXPeJEogAZvRRBLXdMpDa6mB0LghysgjXC8Q7IkHQggoXm229tjcyALRAdzOc2l0jJWd0Dk4EpY8PmEAcT10-Fdgp59PaKiqoRof83jFiquiRor4swa05yxV25OxFjUIBjOG_z_SvaUpnSxSn7Z3IYv4SphLu1TCD_Sxuj8wDxiiQJhn6HaC2212qP1oXLwjb4NcaHzCP9bgXbU",
            alt: "Milk chocolate bar with nuts and sea salt"
        },
        {
            name: "Reserve Batch",
            desc: "Limited Harvest Series",
            price: "$110.00",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBlInOwfBH30LXTpLaP3rMKaoxHhIv_wKYoRGmrpES8kWpPVTlOw-aPa07lbtpMx8YLHDc9VfK8f30kSTZWn6dVfjrN-uhL-U_Drj3WMP2ycen1ZAFxPWij3RkSrpW7ozpI3KVCY19TcQ1r47qqsGl03R9DXqY0GhAopjbJdRp3ecERQRRRqfdaxFyJ_tl3nRkuWPadaPQtrE_w2hwED78HB8QPTLYPql54H44WOGgjojMfHmV2JPMuuZhn2Bb3O8rvHW-MMl-6GQA",
            alt: "Raw cocoa beans in a luxury bowl"
        }
    ];

    return (
        <section className="relative z-30 bg-gradient-to-t from-background-dark via-background-dark/95 to-transparent pt-20 pb-12">
            <div className="px-10 mb-8 flex items-end justify-between">
                <div>
                    <h4 className="text-primary text-xs font-bold tracking-[0.3em] uppercase mb-2">The Collection</h4>
                    <h2 className="text-3xl font-bold">Signature Batches</h2>
                </div>
                <div className="flex gap-4">
                    <button className="size-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                        <span className="material-symbols-outlined">chevron_left</span>
                    </button>
                    <button className="size-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                        <span className="material-symbols-outlined">chevron_right</span>
                    </button>
                </div>
            </div>
            <div className="flex overflow-x-auto custom-scrollbar px-10 gap-8 pb-10">
                {products.map((product, index) => (
                    <div key={index} className="flex-none w-[350px] group cursor-pointer">
                        <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-6 bg-[#27201c] border border-white/5 transition-transform duration-700 group-hover:scale-[1.02]">
                            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${product.image}')` }} role="img" aria-label={product.alt}></div>
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                            <div className="absolute bottom-6 left-6 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="bg-white text-black px-4 py-2 text-xs font-bold tracking-widest uppercase rounded">Add to bag</button>
                            </div>
                        </div>
                        <div>
                            <p className="text-lg font-bold mb-1 group-hover:text-primary transition-colors">{product.name}</p>
                            <p className="text-white/40 text-sm tracking-widest uppercase">{product.desc}</p>
                            <p className="text-primary mt-3 font-bold">{product.price}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
