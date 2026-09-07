import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems } from '../data/siteData';
import { AnimatePresence, motion } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isSignInOpen, setIsSignInOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isSignInOpen) setIsSignInOpen(false);
        if (isOpen) setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isSignInOpen, isOpen]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isSignInOpen) {
      document.body.classList.add('modal-open');
    } else {
      document.body.classList.remove('modal-open');
    }
    return () => document.body.classList.remove('modal-open');
  }, [isSignInOpen]);

  return (
    <>
      <nav
        className={`sticky top-0 w-full z-50 border-b transition-colors duration-200 ${
          scrolled
            ? 'border-white/5 bg-[#07090D]/80 backdrop-blur-lg'
            : 'border-transparent bg-transparent'
        }`}
        aria-label="Main navigation"
      >
        <div className="container">
          <div className="flex items-center justify-between gap-6 py-4">
            <a href="#" className="flex-shrink-0 text-lg font-bold tracking-[-0.04em] text-slate-100 sm:text-xl">
              <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">N</span>
              EXORA
            </a>
            <div className="hidden lg:flex lg:flex-1 lg:justify-center">
              <div className="flex items-center gap-8 xl:gap-10">
                {navItems.map((item) => (
                  <a key={item.label} href={item.href} className="text-sm font-medium text-slate-400 transition-colors hover:text-slate-100">
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="hidden lg:flex lg:items-center lg:gap-4">
              <button onClick={() => setIsSignInOpen(true)} className="text-sm font-medium text-slate-400 transition-colors hover:text-slate-100">
                Sign In
              </button>
              <a href="#cta" className="inline-flex items-center justify-center rounded-md bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90">
                Start Building
              </a>
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-slate-300 transition-colors hover:border-white/20 hover:text-slate-100 lg:hidden"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="border-t border-white/5 bg-[#0D1118]/95 backdrop-blur-xl lg:hidden"
            >
              <div className="container py-4">
                <div className="space-y-1">
                  {navItems.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="block rounded-lg px-3 py-3 text-base font-medium text-slate-400 transition-colors hover:bg-white/5 hover:text-slate-100"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>

                <div className="mt-4 space-y-3 border-t border-white/5 pt-4">
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      setIsSignInOpen(true);
                    }}
                    className="block w-full cursor-pointer rounded-lg px-3 py-2.5 text-left text-base font-medium text-slate-400 transition-colors hover:text-slate-100"
                  >
                    Sign In
                  </button>
                  <a
                    href="#cta"
                    onClick={() => setIsOpen(false)}
                    className="block w-full rounded-lg bg-gradient-to-r from-indigo-500 to-violet-500 px-4 py-3 text-center text-base font-medium text-white"
                  >
                    Start Building
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Sign-in Demo Modal */}
      <AnimatePresence>
        {isSignInOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sign-in-title"
          >
            <div className="absolute inset-0 bg-black/60" onClick={() => setIsSignInOpen(false)} aria-hidden="true" />
            <motion.div
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 8, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="relative z-[70] w-full max-w-md rounded-xl border border-white/6 bg-[#0D1118] p-6 shadow-xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 id="sign-in-title" className="text-lg font-semibold text-slate-100">Sign In (Demo)</h2>
                  <p className="mt-2 text-sm text-slate-400">This demo does not include authentication. Sign-in is outside the scope of this challenge.</p>
                </div>
                <button
                  onClick={() => setIsSignInOpen(false)}
                  className="flex-shrink-0 rounded-md p-1 text-slate-400 transition-colors hover:text-slate-100"
                  aria-label="Close dialog"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="mt-4 flex gap-3">
                <button
                  onClick={() => setIsSignInOpen(false)}
                  className="inline-flex items-center justify-center rounded-md border border-white/6 px-3 py-2 text-sm text-slate-100 transition-colors hover:bg-white/5"
                >
                  Continue as Demo
                </button>
                <a
                  href="#pricing"
                  onClick={() => setIsSignInOpen(false)}
                  className="inline-flex items-center justify-center rounded-md px-3 py-2 text-sm text-slate-300 transition-colors hover:text-slate-100"
                >
                  Learn More
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
