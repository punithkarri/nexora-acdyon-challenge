import { motion } from 'framer-motion';

export default function FinalCTA() {
  return (
    <section id="cta" className="relative overflow-hidden py-20 lg:py-28">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[220px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-indigo-500/10 blur-[90px]"
        aria-hidden="true"
      />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-[700px] text-center"
        >
          <h2 className="text-[2.15rem] font-bold leading-[1.04] tracking-[-0.05em] text-slate-100 sm:text-[2.8rem] lg:text-[3.4rem]">
            Make your data easier to understand.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg">
            Bring analytics, reports, and decisions into one intelligent workspace.
          </p>
          <div className="mt-8">
            <a
              href="#product"
              className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-8 py-3.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              Start Building
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
