import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

export const AIInsights = () => {
  const [query, setQuery] = useState('Why did revenue change this month?');
  const [answer, setAnswer] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleAsk = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setLoading(true);
    setAnswer(null);
    timerRef.current = setTimeout(() => {
      setAnswer('Revenue increased during the selected period, primarily driven by Enterprise segment growth and higher conversion in Q2. Top segment: Enterprise (+24%).');
      setLoading(false);
    }, 600);
  };

  return (
    <section id="ai-insights" className="section-lg">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="text-[2rem] font-bold leading-[1.02] text-slate-100">Ask your data anything.</h2>
            <p className="mt-4 text-lg text-slate-400 max-w-[560px]">Explore trends, compare performance, and understand what changed without digging through disconnected dashboards.</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.12 }} className="rounded-xl border border-white/6 bg-[#0D1118] p-4">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-7 w-7 items-center justify-center rounded-md border border-indigo-500/12 bg-indigo-500/8">
                <Sparkles className="h-4 w-4 text-[#4F46E5]" />
              </div>
              <div>
                <div className="text-xs font-medium text-slate-300">AI Query</div>
                <div className="text-sm text-slate-400">Try asking a question about your data</div>
              </div>
            </div>

            <div className="mt-3">
              <textarea value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Ask a question about your data" className="w-full resize-none rounded-md border border-white/6 bg-[#111722] p-3 text-sm text-slate-100 transition-colors focus:border-indigo-500/40" rows={3} />
              <div className="mt-3 flex items-center gap-3">
                <button onClick={handleAsk} disabled={loading} className="rounded-md bg-[#4F46E5] px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed">{loading ? 'Thinking…' : 'Ask'}</button>
                <button onClick={() => { setQuery('Why did revenue change this month?'); setAnswer(null); }} className="rounded-md bg-white/[0.03] px-3 py-2 text-sm text-slate-100 transition-colors hover:bg-white/[0.06]">Reset</button>
              </div>

              <motion.div initial={{ opacity: 0, height: 0 }} animate={answer ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }} transition={{ duration: 0.28 }} className="mt-4 overflow-hidden">
                {answer && (
                  <div className="rounded-md border border-white/5 bg-[#0D1118] p-3 text-sm text-slate-300">
                    <strong className="block mb-1">Answer (demo)</strong>
                    <div className="mb-2">{answer}</div>
                    <div className="flex items-center justify-between rounded-md bg-[#111722] p-3 text-sm">
                      <div className="text-slate-300">Top Segment: Enterprise</div>
                      <div className="text-emerald-400 font-semibold">+24%</div>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
