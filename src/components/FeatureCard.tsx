import { motion } from 'framer-motion';
import { Sparkles, FileText, Activity, type LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
}

const iconMap: Record<string, LucideIcon> = {
  Sparkles,
  FileText,
  Activity,
};

export const FeatureCard = ({ icon, title, description }: FeatureCardProps) => {
  const Icon = iconMap[icon] || Sparkles;

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className="group h-full w-full rounded-2xl border border-white/[0.06] bg-[#0D1118] p-6 transition-colors duration-300 hover:border-white/[0.12]"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10 transition-transform duration-300 group-hover:-translate-y-0.5">
        <Icon className="h-5 w-5 text-indigo-400" />
      </div>
      <h3 className="mt-4 text-xl font-semibold tracking-[-0.03em] text-slate-100">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-400">{description}</p>
    </motion.div>
  );
};
