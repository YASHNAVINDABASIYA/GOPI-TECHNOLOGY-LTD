import React from 'react';
import { LogIn, ShieldAlert, Mail, UserCheck } from 'lucide-react';
import { signInWithGoogle } from '../firebase';
import { useAuth } from '../hooks/useAuth';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Login() {
  const { user, profile, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as any)?.from?.pathname || '/';

  React.useEffect(() => {
    if (user && profile) {
      navigate(from, { replace: true });
    }
  }, [user, profile, navigate, from]);

  const handleLogin = async () => {
    try {
      await signInWithGoogle();
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4 py-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-zinc-900 border border-white/10 rounded-[3rem] overflow-hidden p-12 text-center"
      >
        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-10">
          <ShieldAlert className="text-black" size={32} />
        </div>
        
        <h1 className="text-4xl font-black tracking-tighter uppercase mb-4 text-white">Staff Access</h1>
        <p className="text-white/50 text-sm uppercase tracking-widest mb-12 leading-relaxed">
          Login to manage inventory and website content for Gopi Technology Limited. 
          Available for Admins, Managers, and Employees.
        </p>

        <div className="space-y-6">
          <button 
            onClick={handleLogin}
            className="w-full bg-white text-black py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-sm hover:bg-white/90 transition-all active:scale-95 flex items-center justify-center gap-4"
          >
            <LogIn size={20} />
            Sign in with Google
          </button>
          
          <div className="pt-8 border-t border-white/5">
            <p className="text-white/30 text-[10px] uppercase tracking-widest leading-relaxed">
              Access is restricted to authorized personnel only.<br />
              Contact the administrator if you need access.
            </p>
          </div>
        </div>

        {user && !profile && !loading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-8 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl"
          >
            <p className="text-red-500 text-xs font-bold uppercase tracking-widest">
              Access Denied. Your account is not authorized.
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
