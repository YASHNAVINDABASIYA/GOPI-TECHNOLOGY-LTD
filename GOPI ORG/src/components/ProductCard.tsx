import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Info, Tag } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  key?: string | number;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="bg-zinc-900/50 border border-white/10 rounded-xl md:rounded-3xl overflow-hidden group hover:border-white/30 transition-all"
    >
      <div className="aspect-square overflow-hidden relative">
        <img 
          src={product.imageUrl} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-1 right-1 md:top-4 md:right-4 bg-black/80 backdrop-blur-md px-1.5 py-0.5 md:px-3 md:py-1 rounded-full border border-white/10">
          <span className="text-white text-[6px] md:text-xs font-bold uppercase tracking-widest">{product.category}</span>
        </div>
      </div>
      
      <div className="p-2 md:p-6 space-y-1.5 md:space-y-4">
        <div className="flex justify-between items-start">
          <h3 className="text-white font-bold text-[10px] md:text-lg leading-tight group-hover:text-white transition-colors line-clamp-1 md:line-clamp-none">
            {product.name}
          </h3>
        </div>
        
        <p className="hidden md:block text-white/50 text-sm line-clamp-2 leading-relaxed">
          {product.description || "High-quality computer accessory from Gopi Technology Limited."}
        </p>

        <div className="pt-1 md:pt-4 flex flex-col space-y-1.5 md:space-y-3">
          <div className="flex flex-row md:flex-col lg:flex-row items-center justify-between gap-1.5">
            <button className="hidden md:flex items-center space-x-2 text-white/70 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors group/btn">
              <Info size={14} className="group-hover/btn:scale-110 transition-transform" />
              <span>Details</span>
            </button>
            <a 
              href={`https://wa.me/255784844766?text=${encodeURIComponent(`Hello Navin, I am interested in ${product.name} from Gopi Technology Limited.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black p-1.5 md:px-6 md:py-2 rounded-full text-[8px] md:text-[10px] font-black uppercase tracking-widest hover:bg-white/90 transition-all active:scale-95 flex-1 text-center flex items-center justify-center gap-1"
              title="Contact Owner"
            >
              <ShoppingCart size={10} className="md:hidden" />
              <span className="hidden md:inline">Contact Owner</span>
              <span className="md:hidden text-[6px]">Owner</span>
            </a>
          </div>
          <a 
            href={`https://wa.me/255786052777?text=${encodeURIComponent(`Hello Ramesh, I am interested in ${product.name} from Gopi Technology Limited.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/20 text-white/70 p-1.5 md:px-6 md:py-2 rounded-full text-[8px] md:text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all active:scale-95 flex-1 text-center flex items-center justify-center gap-1"
            title="Contact Manager"
          >
            <ShoppingCart size={10} className="md:hidden" />
            <span className="hidden md:inline">Contact Manager</span>
            <span className="md:hidden text-[6px]">Manager</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
}
