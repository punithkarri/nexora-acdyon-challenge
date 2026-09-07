import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useState } from 'react';

export default function Hero() {
  const [briefOpen, setBriefOpen] = useState(false);

  return (
    <section className="section-xxl">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-[640px]"
          >
            <div className="mb-4 inline-flex items-center gap-3 rounded-md bg-white/[0.02] px-3 py-1.5">
              <Sparkles className="h-4 w-4 text-[#4F46E5]" />
              <span className="text-xs font-medium tracking-[0.14em] text-slate-400 uppercase">AI analytics workspace</span>
            </div>

            <h1 className="hero-heading mb-6 text-slate-100">
              Turn complex data
              <br />
              into clear decisions.
            </h1>

            <p className="mb-8 text-lg text-slate-400 max-w-[520px]">
              NEXORA helps teams understand what changed, why it matters, and what to do next.
            </p>

            <div className="flex flex-wrap gap-3">
              <a href="#cta" className="inline-flex items-center gap-2 rounded-md bg-[#4F46E5] px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90">Start Building</a>
              <a href="#product" className="inline-flex items-center gap-2 rounded-md border border-white/6 px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-white/12 hover:text-white">Explore Product</a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="order-first -mt-6 lg:order-none lg:mt-0"
          >
            <div className="mx-auto max-w-sm rounded-xl border border-white/6 bg-[#0D1118] p-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-medium text-slate-400">Revenue</div>
                  <div className="mt-1 text-2xl font-bold text-slate-100">$1.24M</div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-medium text-slate-400">Conversion</div>
                  <div className="mt-1 text-lg font-semibold text-emerald-400">7.8%</div>
                </div>
              </div>

              <div className="mt-4 rounded-md bg-[#111722] p-3">
                <div className="text-sm font-medium text-slate-200">AI Insight</div>
                <div className="mt-2 text-sm text-slate-400">Revenue is trending upward, driven by the strongest-performing segments.</div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <button onClick={() => setBriefOpen((s) => !s)} aria-expanded={briefOpen} className="rounded-md bg-white/[0.03] px-3 py-2 text-sm font-medium text-slate-100 transition-colors hover:bg-white/[0.06]">Explain trend</button>
                <a href="#product" className="text-sm font-medium text-slate-400 transition-colors hover:text-slate-200">Open Workspace →</a>
              </div>

              <motion.div initial={{ height: 0, opacity: 0 }} animate={briefOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }} transition={{ duration: 0.28 }} className="mt-3 overflow-hidden">
                <div className="rounded-md border border-white/5 bg-[#0D1118] p-3 text-sm text-slate-300">
                  Revenue increased during the selected period, with the strongest contribution coming from enterprise customers. Top segment: Enterprise (+24%).
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
