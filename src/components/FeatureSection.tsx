import { motion } from 'framer-motion';
import { FeatureCard } from './FeatureCard';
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
          className="mx-auto max-w-[680px] text-center"
        >
          <h2 className="text-[2.1rem] font-bold tracking-[-0.05em] text-slate-100 sm:text-[2.5rem] lg:text-[3rem]">
            From raw numbers to clear answers.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            Understand what changed, why it matters, and what deserves attention.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3 lg:mt-16">
          {featureCards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="min-w-0"
            >
              <FeatureCard {...card} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
