import { motion } from 'framer-motion';

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 lg:py-20">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-[880px] text-center"
        >
          <h2 className="text-2xl font-bold tracking-[-0.02em] text-slate-100 sm:text-3xl lg:text-4xl">
            Designed for teams that want clearer answers from their data.
          </h2>
          <p className="mt-4 text-base text-slate-400">
            NEXORA is a demo product. If you’d like to explore a deployed workspace, use the demo or contact the project owner for access.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
