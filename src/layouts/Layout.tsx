import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, Menu, X, ArrowRight, ShieldCheck } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/50">
      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/80 backdrop-blur-md border-b border-slate-200/50 py-3 shadow-sm'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-600/10 transition-transform group-hover:scale-105">
              <Sparkles className="w-4.5 h-4.5" />
            </div>
            <span className="font-display font-extrabold text-xl tracking-tight text-slate-900">
              Optim<span className="text-indigo-600 font-medium">AI</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">
              How it works
            </a>
            <a href="#savings-examples" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">
              Savings Examples
            </a>
            <a href="#faq" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">
              FAQ
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => navigate('/audit')}
              className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-indigo-600 transition-colors"
            >
              Start Free Audit
            </button>
            <Link
              to="/audit"
              className="px-4.5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-sm transition-all duration-200 shadow-sm shadow-indigo-600/10 hover:shadow-indigo-600/20 inline-flex items-center gap-1.5 active:scale-[0.98]"
            >
              Analyze My Spend
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white pt-24 px-6 flex flex-col md:hidden animate-fade-in">
          <nav className="flex flex-col gap-6 text-lg font-medium text-slate-800 mb-8">
            <a
              href="#how-it-works"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-2 border-b border-slate-100"
            >
              How it works
            </a>
            <a
              href="#savings-examples"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-2 border-b border-slate-100"
            >
              Savings Examples
            </a>
            <a
              href="#faq"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-2 border-b border-slate-100"
            >
              FAQ
            </a>
          </nav>
          <div className="flex flex-col gap-4">
            <Link
              to="/audit"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white text-center font-semibold rounded-xl text-sm transition-all shadow-sm"
            >
              Analyze My Spend
            </Link>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                navigate('/audit');
              }}
              className="w-full py-3.5 bg-slate-50 text-slate-700 text-center font-semibold border border-slate-200 rounded-xl text-sm"
            >
              Start Free Audit
            </button>
          </div>
        </div>
      )}

      {/* Page Content */}
      <main className="flex-grow pt-24 pb-16">{children}</main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200/80 py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="font-display font-extrabold text-lg text-slate-900">OptimAI</span>
            </div>
            <p className="text-sm text-slate-500 max-w-sm">
              Deterministic, production-grade spending analysis. Safely audit team software licenses and API keys to cut operations bloat.
            </p>
            <div className="flex items-center gap-2 text-slate-400 mt-2 text-xs">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              100% Secure. No infrastructure connection required.
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wider">Product</h4>
            <ul className="flex flex-col gap-3 text-sm text-slate-500">
              <li>
                <Link to="/audit" className="hover:text-indigo-600 transition-colors">
                  Audit Form
                </Link>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-indigo-600 transition-colors">
                  How it works
                </a>
              </li>
              <li>
                <a href="#savings-examples" className="hover:text-indigo-600 transition-colors">
                  Savings Cases
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wider">Resources</h4>
            <ul className="flex flex-col gap-3 text-sm text-slate-500">
              <li>
                <a href="#faq" className="hover:text-indigo-600 transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <span className="text-slate-400">HN Launch (Mock)</span>
              </li>
              <li>
                <span className="text-slate-400">Product Hunt (Mock)</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-slate-100 mt-10 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400">
          <p>© {new Date().getFullYear()} OptimAI Technologies. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <span className="hover:text-indigo-600 transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-indigo-600 transition-colors cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
