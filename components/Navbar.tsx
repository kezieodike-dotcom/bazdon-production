
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { currentUser, logout } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const html = document.documentElement;
    if (html.classList.contains('dark')) {
      html.classList.remove('dark');
      setIsDark(false);
    } else {
      html.classList.add('dark');
      setIsDark(true);
    }
  };

  const closeMobile = () => setMobileMenuOpen(false);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 md:px-8 py-2 md:py-3`}>
      <div className={`max-w-6xl mx-auto flex items-center justify-between glass-card rounded-2xl px-4 md:px-6 py-2 shadow-sm transition-all duration-300 border border-white/10 ${isScrolled ? 'shadow-lg bg-white/90 dark:bg-slate-950/90 border-primary/20' : 'bg-white/40 dark:bg-slate-900/40 border-white/5'}`}>
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
            <span className="text-white font-bold text-base">B</span>
          </div>
          <span className="text-base font-display font-bold tracking-tight dark:text-white">BAZDON</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6 text-[13px] font-bold tracking-wide uppercase text-slate-500 dark:text-slate-400">
          <Link to="/" className="hover:text-primary transition-colors">Services</Link>
          <Link to="/" className="hover:text-primary transition-colors">Portfolio</Link>
          <Link to="/" className="hover:text-primary transition-colors">Pricing</Link>
          {currentUser?.role === 'admin' && (
            <Link to="/admin" className="text-primary font-extrabold">Admin</Link>
          )}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <span className="text-lg">{isDark ? '☀️' : '🌙'}</span>
          </button>

          {currentUser ? (
            <div className="hidden md:flex items-center gap-4">
              <span className="text-[10px] font-bold dark:text-slate-400 uppercase tracking-widest opacity-60">
                {currentUser.name}
              </span>
              <button
                onClick={() => { logout(); navigate('/'); }}
                className="text-xs font-bold text-slate-500 hover:text-red-500 transition-colors"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <Link to="/auth" className="hidden md:block text-xs font-extrabold hover:text-primary transition-colors px-3 py-1.5 dark:text-white">
              Log In
            </Link>
          )}

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex flex-col items-center justify-center gap-1 w-8 h-8"
            aria-label="Toggle menu"
          >
            <span className={`block w-4 h-0.5 bg-slate-700 dark:bg-white rounded-full transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-[3px]' : ''}`} />
            <span className={`block w-4 h-0.5 bg-slate-700 dark:bg-white rounded-full transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-4 h-0.5 bg-slate-700 dark:bg-white rounded-full transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-[3px]' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden ${mobileMenuOpen ? 'max-h-[300px] opacity-100 mt-2' : 'max-h-0 opacity-0'}`}>
        <div className="max-w-6xl mx-auto glass-card rounded-xl px-5 py-5 shadow-xl border border-slate-100 dark:border-slate-800 flex flex-col gap-3">
          <Link to="/" onClick={closeMobile} className="text-xs font-bold uppercase tracking-widest text-slate-700 dark:text-slate-300 hover:text-primary transition-colors py-1.5">Services</Link>
          <Link to="/" onClick={closeMobile} className="text-xs font-bold uppercase tracking-widest text-slate-700 dark:text-slate-300 hover:text-primary transition-colors py-1.5">Portfolio</Link>
          <Link to="/" onClick={closeMobile} className="text-xs font-bold uppercase tracking-widest text-slate-700 dark:text-slate-300 hover:text-primary transition-colors py-1.5">Pricing</Link>
          {currentUser?.role === 'admin' && (
            <Link to="/admin" onClick={closeMobile} className="text-xs font-bold text-primary py-1.5">Admin Panel</Link>
          )}
          <div className="border-t border-slate-100 dark:border-slate-800 pt-3 mt-1">
            {currentUser ? (
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold dark:text-slate-400 uppercase tracking-widest">{currentUser.name}</span>
                <button
                  onClick={() => { logout(); navigate('/'); closeMobile(); }}
                  className="text-xs font-bold text-red-500"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <Link to="/auth" onClick={closeMobile} className="block w-full text-center py-2.5 bg-primary text-white text-xs font-bold rounded-lg uppercase tracking-tight">
                Log In
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

