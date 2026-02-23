
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ContactSection from './components/ContactSection';
import { StoreProvider } from './context/StoreContext';

import Landing from './pages/Landing';
import ServiceDetail from './pages/ServiceDetail';
import Auth from './pages/Auth';
import Checkout from './pages/Checkout';
import OrderTracking from './pages/OrderTracking';
import AdminDashboard from './pages/AdminDashboard';

const App: React.FC = () => {
  return (
    <StoreProvider>
      <Router>
        <div className="min-h-screen selection:bg-primary/20 bg-white dark:bg-slate-950">
          <Navbar />

          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/services/:id" element={<ServiceDetail />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/track/:orderId" element={<OrderTracking />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>

          <ContactSection />

          <footer className="bg-white dark:bg-slate-950 py-16 border-t border-slate-100 dark:border-slate-800">
            <div className="max-w-7xl mx-auto px-6">
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10">
                <div className="col-span-2">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                      <span className="text-white font-bold">B</span>
                    </div>
                    <span className="text-lg font-display font-bold dark:text-white">BAZDON</span>
                  </div>
                  <p className="text-slate-400 text-sm max-w-xs leading-relaxed mb-6">
                    Making branding systematic. We bridge the gap between creative vision and physical production.
                  </p>
                  <div className="flex gap-4">
                    {['🌐', '📷', '📧'].map((icon, i) => (
                      <button
                        key={i}
                        className="w-10 h-10 rounded-full border border-slate-100 dark:border-slate-800 flex items-center justify-center transition-all hover:bg-primary hover:text-white"
                      >
                        {icon}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-bold mb-6 dark:text-white">Products</h4>
                  <ul className="space-y-4 text-sm text-slate-500 dark:text-slate-400">
                    <li><a href="#" className="hover:text-primary transition-colors">Business Cards</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Banners & Signage</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Corporate Uniforms</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Product Packaging</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold mb-6 dark:text-white">Company</h4>
                  <ul className="space-y-4 text-sm text-slate-500 dark:text-slate-400">
                    <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Process</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Sustainability</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold mb-6 dark:text-white">Support</h4>
                  <ul className="space-y-4 text-sm text-slate-500 dark:text-slate-400">
                    <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Order Tracking</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                  </ul>
                </div>
              </div>
              <div className="mt-16 pt-8 border-t border-slate-100 dark:border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-xs font-medium">
                <p>© 2024 BAZDON PRODUCTIONS. All rights reserved.</p>
                <div className="flex gap-8">
                  <a href="#" className="hover:text-slate-900 dark:hover:text-white">Terms</a>
                  <a href="#" className="hover:text-slate-900 dark:hover:text-white">Privacy</a>
                  <a href="#" className="hover:text-slate-900 dark:hover:text-white">Cookies</a>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </Router>
    </StoreProvider>
  );
};

export default App;
