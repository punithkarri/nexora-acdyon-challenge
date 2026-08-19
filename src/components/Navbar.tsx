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
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.code === 'Escape' && isSignInOpen) setIsSignInOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isSignInOpen]);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 border-b border-white/5 transition-all duration-300 ${
        scrolled ? 'bg-[#070A0F]/80 backdrop-blur-xl' : 'bg-transparent'
      }`}
      aria-label="Main navigation"
    >
      <div className="container">
        <div className="flex h-20 items-center justify-between gap-4">
          <a href="#" className="flex-shrink-0 text-lg font-bold tracking-[-0.04em] text-slate-100 sm:text-xl">
            <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">N</span>
            EXORA
          </a>

          <div className="hidden flex-1 items-center justify-center lg:flex">
            <div className="flex items-center gap-8 xl:gap-10">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm font-medium text-slate-400 transition-colors hover:text-slate-100"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="hidden items-center gap-5 lg:flex">
            <button
              onClick={() => setIsSignInOpen(true)}
              className="text-sm font-medium text-slate-400 transition-colors hover:text-slate-100"
            >
              Sign In
            </button>
            <a
              href="#product"
              className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-indigo-500 to-violet-500 px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              Start Building
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition-colors hover:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 lg:hidden"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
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
                  href="#product"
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

      {/* Sign-in Demo Modal */}
      <AnimatePresence>
        {isSignInOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-60 flex items-center justify-center"
          >
            <div className="absolute inset-0 bg-black/60" onClick={() => setIsSignInOpen(false)} />
            <motion.div
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 8, opacity: 0 }}
              transition={{ duration: 0.18 }}
              role="dialog"
              aria-modal="true"
              className="z-70 w-full max-w-md rounded-xl bg-[#0D1118] p-6 shadow-xl border border-white/6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-100">Sign In (Demo)</h3>
                  <p className="mt-2 text-sm text-slate-400">This demo does not include authentication. Sign-in is outside the scope of this challenge.</p>
                </div>
                <button
                  onClick={() => setIsSignInOpen(false)}
                  className="text-slate-400 hover:text-slate-100 rounded-md p-1"
                  aria-label="Close dialog"
                >
                  Close
                </button>
              </div>
              <div className="mt-4 flex gap-3">
                <button
                  onClick={() => setIsSignInOpen(false)}
                  className="inline-flex items-center justify-center rounded-md border border-white/6 px-3 py-2 text-sm text-slate-100 hover:bg-white/3"
                >
                  Continue as Demo
                </button>
                <a
                  href="#pricing"
                  onClick={() => setIsSignInOpen(false)}
                  className="inline-flex items-center justify-center rounded-md px-3 py-2 text-sm text-slate-300 hover:text-slate-100"
                >
                  Learn More
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
