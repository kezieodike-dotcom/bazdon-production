
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getBrandScoutRecommendations } from '../geminiService';
import { Sparkles } from 'lucide-react';

const BrandScout: React.FC = () => {
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any[]>([]);

  const handleConsult = async () => {
    if (!description.trim()) return;
    setLoading(true);
    setResults([]);
    const recommendations = await getBrandScoutRecommendations(description);
    setResults(recommendations);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto mt-20 p-8 glass-card rounded-3xl relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Sparkles size={120} />
      </div>

      <div className="text-center mb-8 relative z-10">
        <h2 className="text-3xl font-display font-bold dark:text-white flex items-center justify-center gap-3">
          AI Brand Scout
          <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full uppercase tracking-tighter">BETA</span>
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2">Describe your business, and we'll build your systematic brand strategy.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 relative z-10">
        <input 
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleConsult()}
          placeholder="e.g. A sustainable coffee shop looking for a premium feel..."
          className="flex-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary dark:text-white transition-all shadow-inner"
        />
        <button 
          onClick={handleConsult}
          disabled={loading}
          className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg disabled:opacity-50 transition-all flex items-center justify-center min-w-[150px] relative overflow-hidden"
        >
          {loading && <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} className="mr-2">⌛</motion.div>}
          {loading ? 'Analyzing...' : 'Get Strategy'}
        </button>
      </div>

      <AnimatePresence>
        {results.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {results.map((res, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white dark:bg-slate-800/50 p-6 rounded-2xl border border-primary/10 shadow-sm relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-16 h-16 bg-primary/5 rounded-bl-full group-hover:bg-primary/10 transition-colors"></div>
                <div className="text-primary font-bold text-sm mb-2 uppercase tracking-wide">{res.service}</div>
                <p className="text-xs text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">{res.reason}</p>
                <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
                  <div className="text-[10px] font-bold text-emerald-500 tracking-widest uppercase">IMPACT</div>
                  <div className="text-xs dark:text-white mt-1 font-medium">{res.impact}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BrandScout;
