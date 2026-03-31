import React from 'react';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <span className="text-black font-bold text-xl">GT</span>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-lg tracking-tight leading-none uppercase">Gopi Technology</span>
                <span className="text-white/50 text-[10px] uppercase tracking-[0.2em]">Limited</span>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-sm">
              Your premier destination for computer accessories, network solutions, and office technology in Dar es Salaam.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white transition-all">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-white font-bold text-sm uppercase tracking-widest">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-white/50 hover:text-white transition-colors group">
                <MapPin size={18} className="mt-1 group-hover:text-white" />
                <span className="text-sm">Swahili and muhoro street,<br />Dar es salaam, Tanzania</span>
              </li>
              <li className="flex items-center space-x-3 text-white/50 hover:text-white transition-colors group">
                <Phone size={18} className="group-hover:text-white" />
                <a 
                  href="https://wa.me/255784844766" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm"
                >
                  +255 784 844 766
                </a>
              </li>
              <li className="flex items-center space-x-3 text-white/50 hover:text-white transition-colors group">
                <Mail size={18} className="group-hover:text-white" />
                <span className="text-sm">nbdabasiya@gmail.com</span>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="text-white font-bold text-sm uppercase tracking-widest">Management</h3>
            <div className="space-y-6">
              <div className="group">
                <p className="text-white text-sm font-bold">Navin Bhimji Dabasiya</p>
                <p className="text-white/50 text-xs uppercase tracking-wider">Owner</p>
                <a 
                  href="https://wa.me/255784844766" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white/50 text-xs mt-1 hover:text-white transition-colors flex items-center gap-2"
                >
                  <Phone size={12} /> +255 784 844 766
                </a>
              </div>
              <div className="group">
                <p className="text-white text-sm font-bold">Ramesh Premji Dabasiya</p>
                <p className="text-white/50 text-xs uppercase tracking-wider">Manager</p>
                <a 
                  href="https://wa.me/255786052777" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white/50 text-xs mt-1 hover:text-white transition-colors flex items-center gap-2"
                >
                  <Phone size={12} /> +255 786 052 777
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-[10px] uppercase tracking-widest">
            © 2026 Gopi Technology Limited. All rights reserved.
          </p>
          <div className="flex space-x-8 text-white/30 text-[10px] uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
