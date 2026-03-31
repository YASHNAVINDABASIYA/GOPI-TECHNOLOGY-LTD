import React, { useState } from 'react';
import { useProducts } from '../hooks/useProducts';
import ProductCard from './ProductCard';
import { Search, Filter, ShoppingBag, ArrowRight, Cpu, Zap, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  const { products, loading } = useProducts();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (selectedCategory === 'All' || p.category === selectedCategory)
  );

  return (
    <div className="bg-black min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_70%)] z-10" />
        <img 
          src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80" 
          alt="Hero Background"
          className="absolute inset-0 w-full h-full object-cover opacity-10 grayscale"
          referrerPolicy="no-referrer"
        />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-white/40 text-xs font-bold uppercase tracking-[0.4em] mb-6 block">Premium Tech Solutions</span>
            <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter uppercase leading-[0.9] mb-8">
              Elevate Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/30">Digital Workspace</span>
            </h1>
            <p className="text-white/50 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
              Gopi Technology Limited provides high-performance computer accessories and networking hardware for the modern professional.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a href="#products" className="bg-white text-black px-10 py-5 rounded-full font-black uppercase tracking-widest text-sm hover:bg-white/90 transition-all active:scale-95 flex items-center gap-3">
                Browse Catalog <ArrowRight size={18} />
              </a>
              <a href="#contact" className="text-white border border-white/20 px-10 py-5 rounded-full font-black uppercase tracking-widest text-sm hover:bg-white/10 transition-all">
                Contact Us
              </a>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="absolute bottom-0 left-0 w-full border-t border-white/10 bg-black/50 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="flex items-center gap-4">
                <Cpu className="text-white/30" size={24} />
                <div>
                  <p className="text-white font-bold text-lg leading-none">500+</p>
                  <p className="text-white/30 text-[10px] uppercase tracking-widest">Products</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Zap className="text-white/30" size={24} />
                <div>
                  <p className="text-white font-bold text-lg leading-none">Fast</p>
                  <p className="text-white/30 text-[10px] uppercase tracking-widest">Delivery</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <ShieldCheck className="text-white/30" size={24} />
                <div>
                  <p className="text-white font-bold text-lg leading-none">Genuine</p>
                  <p className="text-white/30 text-[10px] uppercase tracking-widest">Quality</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <ShoppingBag className="text-white/30" size={24} />
                <div>
                  <p className="text-white font-bold text-lg leading-none">Best</p>
                  <p className="text-white/30 text-[10px] uppercase tracking-widest">Prices</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Section */}
      <section id="products" className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
            <div>
              <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase mb-4">Product Catalog</h2>
              <p className="text-white/40 text-sm uppercase tracking-widest">Explore our latest computer accessories and hardware</p>
            </div>
            
            <div className="flex flex-col md:flex-row items-center gap-6 w-full md:w-auto">
              <div className="relative w-full md:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                <input 
                  type="text" 
                  placeholder="Search products..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-zinc-900 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-white/30 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="flex items-center gap-4 overflow-x-auto pb-8 mb-12 scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-all ${
                  selectedCategory === cat ? 'bg-white text-black' : 'bg-zinc-900 text-white/50 border border-white/10 hover:border-white/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 md:gap-8">
              {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                <div key={i} className="aspect-[3/4] bg-zinc-900/50 rounded-xl md:rounded-3xl animate-pulse border border-white/5" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 md:gap-8">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {!loading && filteredProducts.length === 0 && (
            <div className="text-center py-40">
              <ShoppingBag size={64} className="mx-auto text-white/10 mb-6" />
              <p className="text-white/30 uppercase tracking-[0.3em] font-bold">No products found in this category</p>
            </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-zinc-900/30 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase mb-8 leading-none">
                Visit Our <br />
                <span className="text-white/30">Showroom</span>
              </h2>
              <p className="text-white/50 text-lg mb-12 leading-relaxed">
                Experience our products first-hand. Our experts are ready to help you find the perfect technology solutions for your needs.
              </p>
              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shrink-0">
                    <Filter className="text-black" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-1">Our Location</h4>
                    <p className="text-white/50 text-sm">Swahili and muhoro street, Dar es salaam, Tanzania</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shrink-0">
                    <Zap className="text-black" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-1">Business Hours</h4>
                    <p className="text-white/50 text-sm">Monday - Saturday: 9:00 AM - 5:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-black border border-white/10 p-12 rounded-[3rem] relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <h3 className="text-2xl font-black text-white uppercase tracking-tighter mb-8 relative z-10">Get in Touch</h3>
              <div className="space-y-6 relative z-10">
                <div className="p-6 bg-zinc-900/50 rounded-2xl border border-white/5">
                  <p className="text-white/30 text-[10px] uppercase tracking-widest mb-2">Owner Contact</p>
                  <p className="text-white font-bold">Navin Bhimji Dabasiya</p>
                  <a 
                    href="https://wa.me/255784844766" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-white/70 text-sm mt-1 hover:text-white transition-colors block"
                  >
                    +255 784 844 766
                  </a>
                </div>
                <div className="p-6 bg-zinc-900/50 rounded-2xl border border-white/5">
                  <p className="text-white/30 text-[10px] uppercase tracking-widest mb-2">Manager Contact</p>
                  <p className="text-white font-bold">Ramesh Premji Dabasiya</p>
                  <a 
                    href="https://wa.me/255786052777" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-white/70 text-sm mt-1 hover:text-white transition-colors block"
                  >
                    +255 786 052 777
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
