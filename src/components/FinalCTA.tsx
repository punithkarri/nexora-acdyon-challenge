import { motion } from 'framer-motion';

export default function FinalCTA() {
  return (
    <section id="cta" className="relative overflow-hidden py-20 lg:py-28">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[220px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-indigo-500/10 blur-[90px]"
        aria-hidden="true"
      />

      <div className="container relative z-10">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }} className="mx-auto max-w-[760px] text-center">
          <h2 className="text-[2.4rem] font-bold leading-[1.02] text-slate-100">Your data already has the answer.</h2>
          <p className="mt-4 text-lg text-slate-400">NEXORA helps you find it, understand it, and act on it.</p>
          <div className="mt-8">
            <a href="#product" className="inline-flex items-center gap-2 rounded-md bg-[#4F46E5] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90">Start Building</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
