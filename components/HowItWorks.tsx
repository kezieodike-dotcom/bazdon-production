
import React from 'react';
import { motion } from 'framer-motion';
import { Search, PenTool, Printer } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: 'Consult & Strategy',
    description: 'We analyze your market position and define a systematic brand language.',
    color: 'bg-blue-500'
  },
  {
    icon: PenTool,
    title: 'Design Systems',
    description: 'Our team crafts a scalable visual identity that works across all physical touchpoints.',
    color: 'bg-purple-500'
  },
  {
    icon: Printer,
    title: 'Production & Logistics',
    description: 'Seamless execution of high-volume printing and systematic delivery to your locations.',
    color: 'bg-emerald-500'
  }
];

const HowItWorks: React.FC = () => {
  return (
    <div className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-display font-bold dark:text-white"
          >
            The Systematic Workflow
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 mt-4 max-w-2xl mx-auto"
          >
            From initial concept to final logistics, our process ensures consistency and speed.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 dark:bg-slate-800 -translate-y-1/2 z-0"></div>
          
          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="relative z-10 flex flex-col items-center text-center group"
            >
              <div className={`w-20 h-20 rounded-2xl ${step.color} text-white flex items-center justify-center mb-6 shadow-xl transform transition-transform group-hover:scale-110 group-hover:rotate-3`}>
                <step.icon size={32} />
              </div>
              <h3 className="text-xl font-bold dark:text-white mb-3">{step.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-[250px]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
