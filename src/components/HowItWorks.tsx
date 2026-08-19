import { motion } from 'framer-motion';
import { howItWorksSteps } from '../data/siteData';

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-28">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 text-center text-[2.1rem] font-bold tracking-[-0.05em] text-slate-100 sm:text-[2.5rem] lg:mb-16 lg:text-[3rem]"
        >
          Three steps from data to action.
        </motion.h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {howItWorksSteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="min-w-0"
            >
              <div className="h-full rounded-2xl border border-white/[0.06] bg-[#0D1118] p-6">
                <div className="text-xs font-mono uppercase tracking-[0.18em] text-indigo-400">Step {step.step}</div>
                <h3 className="mt-3 text-xl font-semibold tracking-[-0.03em] text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
