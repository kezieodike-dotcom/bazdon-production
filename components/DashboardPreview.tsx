
import React from 'react';
import { motion } from 'framer-motion';
import { STATS, ORDER_ITEMS } from '../constants';

const DashboardPreview: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 40, rotateX: 10 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="mt-16 relative max-w-5xl mx-auto perspective-1000"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-background-light dark:from-background-dark via-transparent to-transparent z-10 h-full w-full pointer-events-none"></div>
      
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden transform transition-all duration-700">
        {/* Browser Header */}
        <div className="h-12 border-b border-slate-200 dark:border-slate-800 flex items-center px-6 gap-2 bg-slate-50 dark:bg-slate-900/50">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
            <div className="w-3 h-3 rounded-full bg-green-400"></div>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="bg-slate-200/50 dark:bg-slate-800 px-4 py-1 rounded text-[10px] text-slate-400 font-mono">
              bazdon.productions/portal/orders
            </div>
          </div>
          <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center overflow-hidden border border-slate-200 dark:border-slate-700">
            <img 
              src="https://picsum.photos/seed/user/32/32" 
              alt="User" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="p-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            {STATS.map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 + 0.5 }}
                className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-left"
              >
                <div className="text-xs text-slate-400 mb-1">{stat.label}</div>
                <div className="text-2xl font-bold dark:text-white">{stat.value}</div>
                <div className={`text-[10px] font-medium mt-1 ${idx === 2 ? 'text-orange-500' : 'text-emerald-500'}`}>
                  {stat.trend}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Recent Orders List */}
          <div className="space-y-4">
            {ORDER_ITEMS.map((order, idx) => (
              <motion.div 
                key={order.id} 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 + 0.8 }}
                whileHover={{ x: 5 }}
                className="flex items-center justify-between p-4 bg-white dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center relative ${order.status === 'Printing' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'}`}>
                    <span className="text-xl">{order.status === 'Printing' ? '🖨️' : '🎨'}</span>
                    {order.status === 'Printing' && (
                      <span className="absolute -top-1 -right-1 flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500 border-2 border-white dark:border-slate-800"></span>
                      </span>
                    )}
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-sm dark:text-white">{order.title}</div>
                    <div className="text-xs text-slate-500">Order #{order.id} • {order.client}</div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="hidden sm:block">
                    <div className={`text-xs font-medium px-2 py-1 rounded flex items-center gap-1.5 ${order.status === 'Printing' ? 'text-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${order.status === 'Printing' ? 'bg-blue-500' : 'bg-emerald-500'}`}></span>
                      {order.status}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold dark:text-white">${order.amount.toLocaleString()}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DashboardPreview;
