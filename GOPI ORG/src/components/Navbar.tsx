import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, LogOut, Menu, X, ShieldCheck } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { logout } from '../firebase';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const { user, profile, isEmployee } = useAuth();
  const [isOpen, setIsOpen] = React.useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <nav className="bg-black border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="text-black font-bold text-xl">GT</span>
            </div>
            <div className="flex flex-col">
              <span className="text-white font-bold text-lg tracking-tight leading-none">GOPI TECHNOLOGY</span>
              <span className="text-white/50 text-[10px] uppercase tracking-[0.2em]">Limited</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-white/70 hover:text-white transition-colors text-sm font-medium">Products</Link>
            {isEmployee && (
              <Link to="/admin" className="text-white/70 hover:text-white transition-colors text-sm font-medium flex items-center gap-2">
                <ShieldCheck size={16} />
                Dashboard
              </Link>
            )}
            {user ? (
              <div className="flex items-center space-x-4">
                <div className="flex flex-col items-end">
                  <span className="text-white text-xs font-medium">{user.displayName || user.email}</span>
                  <span className="text-white/50 text-[10px] uppercase">{profile?.role || 'User'}</span>
                </div>
                <button 
                  onClick={handleLogout}
                  className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-all"
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <Link 
                to="/login" 
                className="bg-white text-black px-6 py-2 rounded-full text-sm font-bold hover:bg-white/90 transition-all active:scale-95"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black border-t border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              <Link to="/" onClick={() => setIsOpen(false)} className="block text-white/70 hover:text-white py-2">Products</Link>
              {isEmployee && (
                <Link to="/admin" onClick={() => setIsOpen(false)} className="block text-white/70 hover:text-white py-2">Dashboard</Link>
              )}
              {user ? (
                <button onClick={handleLogout} className="w-full text-left text-white/70 hover:text-white py-2 flex items-center gap-2">
                  <LogOut size={18} /> Logout
                </button>
              ) : (
                <Link to="/login" onClick={() => setIsOpen(false)} className="block bg-white text-black px-6 py-3 rounded-xl text-center font-bold">Login</Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
