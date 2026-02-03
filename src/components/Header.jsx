export default function Header() {
  return (
    <header className="relative z-0 flex items-center justify-between px-10 py-6 border-b border-white/10 backdrop-blur-sm">
        <div className="flex items-center gap-3">
            <div className="size-6 text-primary">
                <span className="material-symbols-outlined text-3xl">storm</span>
            </div>
            <h2 className="text-xl font-bold tracking-[0.2em] uppercase">L’Élite Cacao</h2>
        </div>
        <nav className="hidden md:flex items-center gap-12">
            <a className="text-sm font-medium tracking-widest uppercase hover:text-primary transition-colors" href="#">Collections</a>
            <a className="text-sm font-medium tracking-widest uppercase hover:text-primary transition-colors" href="#">Our Story</a>
            <a className="text-sm font-medium tracking-widest uppercase hover:text-primary transition-colors" href="#">Boutique</a>
        </nav>
        <div className="flex items-center gap-6">
            <button className="flex items-center gap-2 group">
                <span className="material-symbols-outlined text-xl group-hover:text-primary transition-colors">shopping_bag</span>
                <span className="text-sm font-bold tracking-widest uppercase">Cart (0)</span>
            </button>
            <button className="bg-primary hover:bg-primary/80 text-white px-6 py-2 rounded-full text-xs font-bold tracking-widest uppercase transition-all">
                Account
            </button>
        </div>
    </header>
  );
}
