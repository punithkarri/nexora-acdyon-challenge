import {
  LayoutDashboard,
  BarChart3,
  FileText,
  Sparkles,
  Settings,
  Calendar,
  TrendingUp,
  Database,
  type LucideIcon,
} from 'lucide-react';
import { metricCards, sidebarItems, recentActivity, chartData } from '../data/siteData';
import { useState } from 'react';
import { motion } from 'framer-motion';

const iconMap: Record<string, LucideIcon> = {
  LayoutDashboard,
  BarChart3,
  FileText,
  Sparkles,
  Settings,
  Database,
};

const getActivityIcon = (iconName: string): LucideIcon => {
  return iconMap[iconName] || FileText;
};

export default function ProductDashboard() {
  const [insightOpen, setInsightOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Analytics');
  const maxValue = Math.max(...chartData.map((d) => d.value));
  const minValue = Math.min(...chartData.map((d) => d.value)) * 0.8;
  const chartWidth = 620;
  const chartHeight = 180;
  const padding = { top: 14, right: 16, bottom: 28, left: 18 };

  const points = chartData.map((d, i) => ({
    x: padding.left + (i / (chartData.length - 1)) * (chartWidth - padding.left - padding.right),
    y:
      padding.top +
      (1 - (d.value - minValue) / (maxValue - minValue)) *
        (chartHeight - padding.top - padding.bottom),
  }));

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${chartHeight - padding.bottom} L ${points[0].x} ${chartHeight - padding.bottom} Z`;

  return (
    <div className="flex w-full max-w-full flex-col overflow-hidden rounded-[28px] bg-[#0D1118] shadow-2xl shadow-indigo-500/5 lg:flex-row">
      <aside
        className="hidden w-52 shrink-0 border-r border-white/5 bg-[#0D1118] p-4 lg:flex lg:flex-col"
        aria-label="Dashboard navigation"
      >
        <div className="mb-8">
          <span className="bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-sm font-bold text-transparent">
            NEXORA
          </span>
        </div>
        <nav className="flex-1 space-y-1" aria-label="Dashboard sections">
          {sidebarItems.map((item, idx) => {
            const Icon = iconMap[item.icon] || LayoutDashboard;
            const isActive = item.label === activeTab;
            return (
              <button
                key={idx}
                onClick={() => setActiveTab(item.label)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                  isActive ? 'bg-white/[0.06] text-white' : 'text-slate-500 hover:text-slate-300'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon size={18} className="shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      <main className="flex min-w-0 flex-1 flex-col p-4 lg:p-6">
        <div className="mb-5 flex min-w-0 flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <h2 className="text-sm font-semibold text-slate-200">{activeTab} Overview</h2>
            <span className="whitespace-nowrap rounded border border-white/5 bg-white/5 px-1.5 py-0.5 text-[10px] text-slate-500">
              Sample Data
            </span>
          </div>
          <div className="flex items-center gap-2 whitespace-nowrap rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-400">
            <Calendar size={14} className="shrink-0" />
            <span>Jan 2025 — Dec 2025</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {metricCards.map((card, idx) => (
            <div key={idx} className="min-w-0 rounded-xl border border-white/5 bg-[#111722]/80 p-3 lg:p-4">
              <span className="block truncate text-[11px] uppercase tracking-[0.12em] text-slate-500">{card.label}</span>
              <div className="mt-1 truncate text-lg font-bold text-white lg:text-xl">{card.value}</div>
              <div className="mt-1 flex items-center gap-1 whitespace-nowrap text-xs text-emerald-400">
                <TrendingUp size={12} className="shrink-0" />
                <span>{card.change}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 min-w-0 rounded-xl border border-white/5 bg-[#111722]/50 p-3 lg:p-4">
          <h3 className="mb-3 text-xs uppercase tracking-[0.14em] text-slate-400">Revenue Trend</h3>
          <div className="w-full overflow-hidden">
            <svg
              viewBox={`0 0 ${chartWidth} ${chartHeight}`}
              className="h-auto w-full max-w-full"
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label="Revenue trend chart showing upward growth across the year (sample data)"
            >
              <defs>
                <linearGradient id="dashboardAreaGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366F1" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
                </linearGradient>
              </defs>

              {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => (
                <line
                  key={i}
                  x1={padding.left}
                  y1={padding.top + ratio * (chartHeight - padding.top - padding.bottom)}
                  x2={chartWidth - padding.right}
                  y2={padding.top + ratio * (chartHeight - padding.top - padding.bottom)}
                  stroke="rgba(255,255,255,0.04)"
                  strokeWidth="1"
                />
              ))}

              <path d={areaPath} fill="url(#dashboardAreaGradient)" />
              <path d={linePath} fill="none" stroke="#818CF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

              {points.map((p, i) => (
                <circle key={i} cx={p.x} cy={p.y} r="2.5" fill="#818CF8" opacity="0.6" />
              ))}

              {chartData.map((d, i) => (
                <text
                  key={i}
                  x={points[i].x}
                  y={chartHeight - 5}
                  fontSize="9"
                  fill="#64748B"
                  textAnchor="middle"
                >
                  {d.month}
                </text>
              ))}
            </svg>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-2">
          <div className="min-w-0 rounded-xl border border-white/5 bg-[#111722]/80 p-3 lg:p-4">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2">
                <Sparkles size={14} className="shrink-0 text-indigo-400" />
                <h3 className="truncate text-xs font-medium text-slate-300">AI Insight</h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setInsightOpen((s) => !s)}
                  aria-expanded={insightOpen}
                  className="rounded-md bg-white/[0.03] px-2 py-1 text-xs text-slate-100 transition-colors hover:bg-white/[0.06]"
                >
                  Explain this trend
                </button>
                <div className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 animate-pulse" aria-label="Active" />
              </div>
            </div>

            <p className="text-xs leading-relaxed text-slate-400">
              Revenue is trending upward across the selected period. NEXORA identified the strongest contributing segments and highlighted areas that may need attention.
            </p>

            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={insightOpen ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-3 overflow-hidden"
            >
              {insightOpen && (
                <div className="rounded-md border border-white/5 bg-[#0D1118] p-3 text-sm text-slate-300">
                  <strong className="block mb-1">AI Explanation (demo)</strong>
                  Revenue increased during the selected period, with the strongest contribution coming from the highlighted enterprise segments. Consider investigating channel mix and campaign lift for March–June.
                </div>
              )}
            </motion.div>
          </div>

          <div className="min-w-0 rounded-xl border border-white/5 bg-[#111722]/80 p-3 lg:p-4">
            <h3 className="mb-3 truncate text-xs font-medium text-slate-300">Recent Activity</h3>
            <div className="flex flex-col gap-2.5">
              {recentActivity.map((activity, idx) => {
                const ActivityIcon = getActivityIcon(activity.icon);
                return (
                  <div key={idx} className="flex min-w-0 items-center gap-3">
                    <ActivityIcon size={14} className="shrink-0 text-slate-500" />
                    <span className="flex-1 truncate text-xs text-slate-400">{activity.action}</span>
                    <span className="shrink-0 text-[10px] text-slate-600">{activity.time}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
