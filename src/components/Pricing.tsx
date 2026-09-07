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
          <h2 className="text-[2rem] font-bold text-slate-100">Explore NEXORA</h2>
          <p className="mt-4 text-lg text-slate-400">Experience the product concept. This project is a demo — it does not represent an actual subscription or pricing plan.</p>
          <div className="mt-6">
            <a href="#product" className="inline-flex items-center gap-2 rounded-md bg-[#4F46E5] px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90">Explore the Product</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
