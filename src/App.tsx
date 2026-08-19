import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductDashboard from './components/ProductDashboard';
import { FeatureSection } from './components/FeatureSection';
import { AIInsights } from './components/AIInsights';
import HowItWorks from './components/HowItWorks';
import Pricing from './components/Pricing';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import { useEasterEgg } from './hooks/useEasterEgg';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const { show } = useEasterEgg();

  return (
    <div className="min-h-screen bg-[#070A0F] text-slate-100 overflow-x-hidden">
      <Navbar />

      <main className="overflow-hidden">
        <Hero />

        <section id="product" className="section-xxl">
          <div className="container">
            <div className="mx-auto max-w-[1160px]">
              <div className="mb-6 text-center">
                <span className="text-xs font-medium tracking-wider text-slate-400">THE WORKSPACE</span>
                <h2 className="mt-3 text-[2.6rem] font-bold text-slate-100">Everything your team needs to understand performance.</h2>
              </div>

              <div className="rounded-[20px] border border-white/6 bg-[#0D1118]/80 p-4">
                <ProductDashboard />
              </div>
            </div>
          </div>
        </section>

        <FeatureSection />
        <AIInsights />
        <HowItWorks />
        <Pricing />
        <FinalCTA />
      </main>

      <Footer />

      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100]"
          >
            <div className="flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-500/20 to-violet-500/20 border border-indigo-500/30 backdrop-blur-xl shadow-2xl shadow-indigo-500/10">
              <span className="text-lg">✨</span>
              <span className="text-sm font-medium text-white whitespace-nowrap">NEXORA mode unlocked</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
