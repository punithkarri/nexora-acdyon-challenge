import { motion } from 'framer-motion';
import { howItWorksSteps } from '../data/siteData';

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-lg">
      <div className="container">
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }} className="mb-10 text-center text-[2rem] font-bold text-slate-100">
          Three steps from data to action.
        </motion.h2>

        <div className="hidden lg:block">
          <div className="relative mx-auto max-w-[960px]">
            <div className="absolute left-6 right-6 top-6 h-px bg-white/6" />
            <div className="flex items-center justify-between">
              {howItWorksSteps.map((step, idx) => (
                <div key={idx} className="relative w-1/3 px-6 text-center">
                  <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-white/6 bg-[#0D1118] text-xl font-semibold text-indigo-400">{step.step}</div>
                  <h3 className="text-lg font-semibold text-slate-100">{step.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:hidden mt-6 grid grid-cols-1 gap-4">
          {howItWorksSteps.map((step, index) => (
            <div key={index} className="rounded-xl border border-white/6 bg-[#0D1118] p-4">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-white/6 bg-[#0D1118] text-indigo-400 font-semibold flex">{step.step}</div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-100">{step.title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
