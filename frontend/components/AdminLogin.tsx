import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Info, Lock, ArrowRight } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
  onCancel: () => void;
}

const AdminLogin: React.FC<LoginProps> = ({ onLogin, onCancel }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Hardcoded demo password
    if (password === 'admin123') {
      onLogin();
    } else {
      setError(true);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden"
      >
        {/* Header Decoration */}
        <div className="h-2 bg-gradient-to-r from-primary via-blue-600 to-accent" />
        
        <div className="p-10">
          <div className="text-center mb-8">
            <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-inner">
               <Lock className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Admin Portal</h2>
            <p className="text-gray-500 mt-2 text-sm">Nusantara Garment Content Management</p>
          </div>

          {/* Demo Credentials Display */}
          <div className="mb-8 p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-start">
            <Info className="w-5 h-5 text-slate-500 mr-3 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-slate-600 text-left w-full">
              <p className="font-semibold text-slate-900 mb-1">Demo Credentials</p>
              <div className="flex items-center justify-between bg-white p-2 rounded border border-slate-200 mt-1">
                <code className="font-mono text-primary font-bold">admin123</code>
                <span className="text-[10px] text-gray-400 uppercase tracking-wide">Password</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Access Key</label>
              <div className="relative">
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError(false);
                  }}
                  className="w-full px-4 py-3.5 pl-4 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 placeholder-gray-400 focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all duration-200"
                  placeholder="Enter admin password..."
                />
              </div>
              {error && (
                <motion.p 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-red-500 text-xs mt-2 font-medium flex items-center"
                >
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2" />
                  Access denied. Please check the password.
                </motion.p>
              )}
            </div>
            
            <button 
              type="submit"
              className="w-full py-3.5 bg-primary text-white rounded-xl font-bold hover:bg-blue-800 transition-all shadow-lg hover:shadow-blue-900/20 flex items-center justify-center group"
            >
              Enter Dashboard
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-8 text-center pt-6 border-t border-gray-100">
            <button onClick={onCancel} className="text-sm text-gray-400 hover:text-gray-900 transition-colors font-medium">
              ← Return to Website
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;