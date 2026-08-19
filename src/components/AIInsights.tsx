import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export const AIInsights = () => {
  return (
    <section id="ai-insights" className="py-20 lg:py-28">
      <div className="container">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="min-w-0"
          >
            <h2 className="max-w-[480px] text-[2.1rem] font-bold leading-[1.04] tracking-[-0.05em] text-slate-100 sm:text-[2.6rem] lg:text-[3rem]">
              Ask better questions. Get clearer answers.
            </h2>
            <p className="mt-4 max-w-[440px] text-base leading-relaxed text-slate-400">
              NEXORA helps turn complex analytics into explanations your team can understand.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="min-w-0 overflow-hidden rounded-[28px] border border-white/[0.06] bg-[#0D1118] p-4 sm:p-5"
          >
            <div className="mb-5 flex h-28 items-end gap-1.5">
              {[40, 65, 45, 80, 55, 90, 70].map((height, i) => (
                <div key={i} className="relative min-w-0 flex-1 rounded-sm bg-[#111722]">
                  <div
                    className="absolute inset-x-0 bottom-0 rounded-sm bg-indigo-500/70"
                    style={{ height: `${height}%` }}
                  />
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-white/5 bg-[#111722] p-4">
              <div className="mb-3 flex items-center gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded-md border border-indigo-500/20 bg-indigo-500/10">
                  <Sparkles className="h-3 w-3 text-indigo-400" />
                </div>
                <span className="text-xs font-medium text-slate-300">AI Analysis</span>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" aria-label="Active" />
              </div>

              <div className="space-y-3">
                <div className="rounded-lg border border-white/5 bg-white/[0.03] p-3">
                  <p className="text-sm text-slate-300">Why did revenue change this month?</p>
                </div>
                <div className="border-l-2 border-indigo-500/30 pl-3 text-sm leading-relaxed text-slate-400">
                  Revenue increased during the selected period, with the strongest contribution coming from the highlighted segments.
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-lg border border-indigo-500/10 bg-indigo-500/[0.05] p-3">
                <span className="text-sm text-slate-300">Top Segment: Enterprise</span>
                <span className="text-sm font-semibold text-indigo-400">+24%</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
