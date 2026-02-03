export default function Features() {
    return (
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-12 w-full max-w-5xl px-6">
            <div className="flex flex-col items-center gap-3">
                <span className="material-symbols-outlined text-primary text-3xl">eco</span>
                <h3 className="text-xs font-bold tracking-widest uppercase">Ethical Sourcing</h3>
            </div>
            <div className="flex flex-col items-center gap-3">
                <span className="material-symbols-outlined text-primary text-3xl">local_fire_department</span>
                <h3 className="text-xs font-bold tracking-widest uppercase">Artisanal Roasting</h3>
            </div>
            <div className="flex flex-col items-center gap-3">
                <span className="material-symbols-outlined text-primary text-3xl">diamond</span>
                <h3 className="text-xs font-bold tracking-widest uppercase">Master Tempering</h3>
            </div>
        </div>
    );
}
