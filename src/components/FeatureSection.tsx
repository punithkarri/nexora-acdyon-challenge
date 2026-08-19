import { motion } from 'framer-motion';
import { featureCards } from '../data/siteData';

export const FeatureSection = () => {
  return (
    <section id="features" className="py-20 lg:py-28">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-[720px] text-center"
        >
          <h2 className="text-[2.4rem] font-bold tracking-[-0.03em] text-slate-100 sm:text-[2.8rem] lg:text-[3.2rem]">
            From raw numbers to useful answers.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-400">
            Understand what changed, why it matters, and what deserves attention.
          </p>
        </motion.div>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-16">
          {featureCards.map((card, index) => (
            <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5, delay: index * 0.08 }} className="min-w-0">
              <div className="flex h-full items-start gap-4">
                <div className="flex-shrink-0 text-3xl font-bold text-indigo-400">{String(index + 1).padStart(2, '0')}</div>
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold text-slate-100">{card.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{card.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
