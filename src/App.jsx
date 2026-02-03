import React, { useState } from 'react';
import { Route, Routes, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Collection from './pages/Collection';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Story from './pages/Story';
import Footer from './components/Footer';
import { CartProvider, useCart } from './context/CartContext';

function Header() {
  const location = useLocation();
  const { getCartCount } = useCart();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-10 py-6 border-b border-white/10 backdrop-blur-md bg-background-dark/80">
      <Link to="/" className="flex items-center gap-3">
        <div className="size-6 text-primary">
          <span className="material-symbols-outlined text-3xl">storm</span>
        </div>
        <h2 className="text-xl font-bold tracking-[0.2em] uppercase">L’Élite Cacao</h2>
      </Link>
      <nav className="hidden md:flex items-center gap-12">
        <Link to="/collections" className={`text-sm font-medium tracking-widest uppercase hover:text-primary transition-colors ${location.pathname.includes('collection') ? 'text-primary' : ''}`}>Collections</Link>
        <Link to="/story" className={`text-sm font-medium tracking-widest uppercase hover:text-primary transition-colors ${location.pathname.includes('story') ? 'text-primary' : ''}`}>Our Story</Link>
        <Link to="/cart" className={`text-sm font-medium tracking-widest uppercase hover:text-primary transition-colors ${location.pathname.includes('cart') ? 'text-primary' : ''}`}>Boutique</Link>
      </nav>
      <div className="flex items-center gap-6">
        <Link to="/cart" className="flex items-center gap-2 group">
          <span className="material-symbols-outlined text-xl group-hover:text-primary transition-colors">shopping_bag</span>
          <span className="text-sm font-bold tracking-widest uppercase">Cart ({getCartCount()})</span>
        </Link>
      </div>
    </header>
  )
}

function App() {
  return (
    <CartProvider>
      <div className="relative min-h-screen flex flex-col overflow-x-hidden text-white bg-background-dark">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collections" element={<Collection />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/story" element={<Story />} />
        </Routes>
        <Footer />
      </div>
    </CartProvider>
  )
}

export default App
