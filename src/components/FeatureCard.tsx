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
    <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2 }} className="group h-full w-full rounded-xl border border-white/[0.06] bg-[#0D1118] p-6 transition-colors duration-300 hover:border-white/[0.12]">
      <div className="flex h-10 w-10 items-center justify-center rounded-md border border-indigo-500/16 bg-indigo-500/8 transition-transform duration-300">
        <Icon className="h-4 w-4 text-indigo-400" />
      </div>
      <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-slate-100">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-400">{description}</p>
    </motion.div>
  );
};
