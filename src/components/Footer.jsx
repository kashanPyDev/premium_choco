export default function Footer() {
    return (
        <footer className="bg-background-dark py-20 px-10 border-t border-white/5 relative z-50">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-1">
                    <h2 className="text-xl font-bold tracking-[0.2em] uppercase mb-6">L’Élite Cacao</h2>
                    <p className="text-sm text-white/50 leading-relaxed mb-6">
                        Makers of the finest artisanal chocolate since 1894. We believe in the purity of the bean and the poetry of the process.
                    </p>
                </div>
                <div>
                    <h4 className="text-primary text-xs font-bold tracking-[0.2em] uppercase mb-6">Explore</h4>
                    <ul className="flex flex-col gap-4 text-sm text-white/70">
                        <li><a className="hover:text-white transition-colors" href="#">The Collection</a></li>
                        <li><a className="hover:text-white transition-colors" href="#">Our Story</a></li>
                        <li><a className="hover:text-white transition-colors" href="#">Boutique Finder</a></li>
                        <li><a className="hover:text-white transition-colors" href="#">Corporate Gifting</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-primary text-xs font-bold tracking-[0.2em] uppercase mb-6">Support</h4>
                    <ul className="flex flex-col gap-4 text-sm text-white/70">
                        <li><a className="hover:text-white transition-colors" href="#">Shipping &amp; Returns</a></li>
                        <li><a className="hover:text-white transition-colors" href="#">Privacy Policy</a></li>
                        <li><a className="hover:text-white transition-colors" href="#">Terms of Service</a></li>
                        <li><a className="hover:text-white transition-colors" href="#">Contact Us</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-primary text-xs font-bold tracking-[0.2em] uppercase mb-6">Newsletter</h4>
                    <p className="text-sm text-white/50 mb-4">Join the elite for exclusive collection previews.</p>
                    <div className="flex">
                        <input className="bg-white/5 border-white/10 text-white rounded-l-lg focus:ring-primary focus:border-primary w-full text-sm" placeholder="Email Address" type="email" />
                        <button className="bg-primary px-4 rounded-r-lg hover:bg-primary/80 transition-colors">
                            <span className="material-symbols-outlined">chevron_right</span>
                        </button>
                    </div>
                </div>
            </div>
            <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] tracking-widest uppercase font-bold text-white/30">
                <p>© 2024 L’Élite Cacao. All rights reserved.</p>
                <p>Designed for the Connoisseur</p>
            </div>
        </footer>
    );
}
