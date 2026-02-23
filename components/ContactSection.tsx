
import React from 'react';
import { motion } from 'framer-motion';

const ContactSection: React.FC = () => {
  return (
    <section className="py-24 max-w-7xl mx-auto px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="bg-primary rounded-[2.5rem] p-12 md:p-20 text-center relative overflow-hidden"
      >
        {/* Decorative Circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>

        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
            Ready to build a systematic brand?
          </h2>
          <p className="text-blue-100 text-lg mb-10 leading-relaxed">
            Join hundreds of forward-thinking businesses who trust BAZDON for their high-end branding and printing needs.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-10 py-4 bg-white text-primary font-bold rounded-2xl shadow-xl transition-all"
            >
              Get a Free Audit
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-10 py-4 bg-blue-600 text-white font-bold rounded-2xl border border-white/20 hover:bg-blue-700 transition-all"
            >
              Contact Support
            </motion.button>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default ContactSection;
