
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import ResponsiveHeroBanner from '../components/ui/responsive-hero-banner';
import DashboardPreview from '../components/DashboardPreview';
import BrandScout from '../components/BrandScout';
import HowItWorks from '../components/HowItWorks';
import { SERVICES } from '../constants';

const Landing: React.FC = () => {
    return (
        <main className="pb-20 overflow-hidden">
            <ResponsiveHeroBanner
                badgeLabel="BAZDON"
                badgeText="Systematic Branding & Production"
                title="Bring Your Brand"
                titleLine2="to Life"
                description="We bridge the gap between creative vision and physical production. High-quality print, apparel, and branding solutions designed for scale."
                primaryButtonText="Explore Services"
                secondaryButtonText="Track Order"
            />
            <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-20 mt-12">
                <DashboardPreview />
            </section>

            {/* How It Works Section */}
            <HowItWorks />

            {/* AI Brand Scout Section */}
            <section className="bg-slate-50 dark:bg-slate-900/30 py-24 mt-32 border-y border-slate-100 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <BrandScout />
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-32">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
                        <div className="max-w-xl text-left">
                            <motion.h2
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="text-4xl font-display font-bold dark:text-white mb-4"
                            >
                                Complete Branding Solutions
                            </motion.h2>
                            <p className="text-slate-500 dark:text-slate-400">Everything your brand needs to stand out, managed from a single, intuitive platform designed for scale and efficiency.</p>
                        </div>
                        <motion.a
                            whileHover={{ x: 5 }}
                            href="#"
                            className="group flex items-center gap-2 font-bold text-primary"
                        >
                            View all services
                            <span className="group-hover:translate-x-1 transition-transform">→</span>
                        </motion.a>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {SERVICES.map((service, idx) => (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="group relative flex flex-col gap-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 overflow-hidden hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300"
                            >
                                <div className="aspect-[4/3] overflow-hidden">
                                    <motion.img
                                        whileHover={{ scale: 1.1 }}
                                        transition={{ duration: 0.6 }}
                                        src={service.image}
                                        alt={service.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="p-6 text-left">
                                    <div className="px-2 py-0.5 inline-block rounded bg-primary/10 text-primary text-[10px] font-bold uppercase mb-3">
                                        {service.category}
                                    </div>
                                    <h3 className="text-lg font-bold dark:text-white mb-2">{service.title}</h3>
                                    <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6">{service.description}</p>
                                    <Link to={`/services/${service.id}`} className="block w-full text-center py-2 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-sm font-bold rounded-xl opacity-0 group-hover:opacity-100 transition-opacity">
                                        Get Quick Quote
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="bg-primary/5 dark:bg-slate-900/50 py-20 border-y border-slate-200 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { label: 'Clients Worldwide', value: '500+' },
                            { label: 'Projects Completed', value: '15k' },
                            { label: 'Customer Satisfaction', value: '99.9%' },
                            { label: 'Fast Turnaround', value: '24h' }
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="text-center"
                            >
                                <div className="text-4xl font-display font-bold text-primary mb-2">{stat.value}</div>
                                <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Landing;
