import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import ProductDashboard from './ProductDashboard';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section className="relative overflow-hidden pb-16 pt-32 sm:pt-36 lg:pb-24 lg:pt-44">
      <div
        className="pointer-events-none absolute left-1/2 top-[18%] h-[260px] w-[70%] max-w-[620px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/15 to-violet-500/15 blur-[110px]"
        aria-hidden="true"
      />

      <div className="container relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
              <span className="text-[11px] font-medium tracking-[0.14em] text-slate-300 uppercase sm:text-xs">
                AI ANALYTICS WORKSPACE
              </span>
            </div>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="max-w-[820px] text-[2.4rem] font-bold leading-[0.98] tracking-[-0.05em] text-slate-100 sm:text-[2.8rem] lg:text-[3.75rem]"
          >
            Turn your data into decisions.
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-[640px] text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            NEXORA transforms complex business data into clear insights, intelligent reports, and actions your team can understand.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-8 flex w-full max-w-[420px] flex-col items-stretch gap-3 sm:max-w-none sm:flex-row sm:justify-center"
          >
            <a
              href="#cta"
              className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-6 py-3.5 text-sm font-medium text-white transition-opacity hover:opacity-90 sm:px-7"
            >
              Start Building
            </a>
            <a
              href="#product"
              className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.02] px-6 py-3.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.04] sm:px-7"
            >
              Explore the Product
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          id="product"
          className="mt-14 w-full sm:mt-18 lg:mt-20"
        >
          <div className="mx-auto max-w-[1120px]">
            <div className="mb-4 text-center">
              <span className="text-xs font-medium tracking-wider text-slate-400">THE PRODUCT</span>
            </div>

            <div className="origin-top overflow-hidden rounded-[20px] border border-white/[0.06] bg-[#0D1118]/80 transition-transform duration-700 ease-out lg:[transform:perspective(1200px)_rotateX(8deg)] lg:hover:[transform:perspective(1200px)_rotateX(0deg)]">
              <ProductDashboard />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
