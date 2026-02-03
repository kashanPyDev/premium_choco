import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
    const { cartItems, removeFromCart, clearCart, getCartTotal } = useCart();
    const [orderPlaced, setOrderPlaced] = useState(false);

    const handleCheckout = () => {
        setOrderPlaced(true);
        setTimeout(() => {
            clearCart();
            setOrderPlaced(false);
        }, 5000);
    };

    if (orderPlaced) {
        return (
            <div className="min-h-screen bg-[#1a0f0a] flex flex-col items-center justify-center text-center px-4">
                <div className="size-24 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-8 animate-bounce">
                    <span className="material-symbols-outlined text-5xl">check_circle</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-widest text-white">Order Confirmed</h1>
                <p className="text-white/60 max-w-lg mx-auto mb-12">
                    Your exquisite selection has been received by our atelier. A confirmation email with white-glove delivery details has been sent.
                </p>
                <Link to="/" className="text-primary uppercase tracking-widest text-xs font-bold hover:text-white transition-colors border-b border-primary hover:border-white pb-1">
                    Return to Home
                </Link>
            </div>
        )
    }

    return (
        <div className="pt-32 pb-20 px-8 min-h-screen bg-[#1a0f0a] flex flex-col items-center">

            {/* Header */}
            <div className="text-center mb-16 relative">
                <span className="text-primary text-[10px] font-bold tracking-[0.3em] uppercase mb-4 block">Selection</span>
                {/* Progress Bar */}
                <div className="flex items-center justify-center gap-20 text-[10px] font-bold tracking-widest text-white/20 uppercase mb-8 w-full max-w-2xl mx-auto border-b border-white/10 pb-4 relative">
                    <div className="absolute bottom-[-1px] left-0 w-1/3 h-[1px] bg-primary"></div>
                    <div className="absolute top-[-4px] left-[15%] size-2 rounded-full border border-primary bg-[#1a0f0a] flex items-center justify-center">
                        <div className="size-1 rounded-full bg-primary"></div>
                    </div>
                    <span className="text-primary">Selection</span>
                    <span>Details</span>
                    <span>Delivery</span>
                </div>

                <h1 className="text-4xl md:text-5xl font-light tracking-widest uppercase mb-2">Your Jewelry Box</h1>
                <p className="text-white/40 text-xs tracking-[0.2em] font-bold uppercase">Curated Selection of Artisanal Cacao</p>
            </div>

            {/* Cart Items Grid */}
            <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                {cartItems.map(item => (
                    <div key={item.id} className="group relative bg-[#130b07] border border-white/5 rounded-2xl p-8 flex flex-col items-center text-center hover:border-primary/30 transition-colors">
                        <button
                            onClick={() => removeFromCart(item.id)}
                            className="absolute top-4 right-4 text-white/20 hover:text-red-500 transition-colors"
                        >
                            <span className="material-symbols-outlined text-sm">close</span>
                        </button>

                        <div className="size-48 bg-[#1a120e] rounded shadow-2xl mb-8 overflow-hidden">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>

                        <h3 className="text-lg font-bold uppercase tracking-widest mb-2">{item.name}</h3>
                        <p className="text-primary text-[10px] font-bold tracking-widest uppercase mb-4">{item.desc}</p>

                        <div className="flex items-center gap-4 text-sm text-white/50">
                            <span>Qty: {item.quantity}</span>
                            <span>x</span>
                            <span className="text-white font-bold">${item.price}</span>
                        </div>
                    </div>
                ))}

                {/* Empty Slot / Add More */}
                <Link to="/collections" className="bg-transparent border border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center gap-4 text-white/30 hover:bg-white/5 hover:text-white hover:border-white/20 transition-all min-h-[300px]">
                    <div className="size-12 rounded-full bg-white/5 flex items-center justify-center">
                        <span className="material-symbols-outlined">add</span>
                    </div>
                    <span className="text-[10px] font-bold tracking-widest uppercase">Add Another Treasure</span>
                </Link>
            </div>

            {/* Summary */}
            <div className="w-full max-w-2xl border-t border-white/10 pt-10">
                <div className="flex justify-between items-center mb-4 text-xs tracking-widest uppercase text-white/50">
                    <span>Atelier Subtotal</span>
                    <span className="text-white font-bold">${getCartTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center mb-8 text-xs tracking-widest uppercase text-white/50">
                    <span>Temperature-Controlled Shipping</span>
                    <span className="text-white font-bold">$25.00</span>
                </div>

                <div className="flex justify-between items-center mb-12 text-lg tracking-widest uppercase text-primary font-bold">
                    <span>Grand Total</span>
                    <span>${(getCartTotal() + 25).toFixed(2)}</span>
                </div>

                <div className="flex flex-col gap-4">
                    <button
                        onClick={handleCheckout}
                        disabled={cartItems.length === 0}
                        className="w-full bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed text-[#1a0f0a] h-16 rounded-xl text-sm font-bold tracking-[0.2em] uppercase flex items-center justify-center gap-4 transition-all"
                    >
                        Proceed to Checkout
                        <span className="material-symbols-outlined">arrow_forward</span>
                    </button>

                    {cartItems.length > 0 && (
                        <button
                            onClick={clearCart}
                            className="text-xs text-white/30 hover:text-white uppercase tracking-widest transition-colors"
                        >
                            Clear Cart
                        </button>
                    )}
                </div>

                <div className="flex justify-center gap-8 mt-12 text-white/20">
                    <span className="material-symbols-outlined">verified_user</span>
                    <span className="material-symbols-outlined">local_shipping</span>
                    <span className="material-symbols-outlined">eco</span>
                </div>
                <p className="text-[9px] text-center text-white/20 uppercase tracking-widest mt-4">
                    Each order is hand-inspected and packaged in our climate-controlled atelier. <br /> Complimentary silk ribbon wrapping included.
                </p>
            </div>
        </div>
    );
}
