export interface NavItem {
  label: string;
  href: string;
}

export interface FeatureCard {
  icon: string; // lucide icon name
  title: string;
  description: string;
}

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
}

export interface MetricCard {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
}

export interface ActivityItem {
  action: string;
  time: string;
  icon: string;
}

export interface FooterLinkGroup {
  title: string;
  links: { label: string; href: string }[];
}

export const navItems: NavItem[] = [
  { label: 'Product', href: '#product' },
  { label: 'Features', href: '#features' },
  { label: 'How it Works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
];

export const featureCards: FeatureCard[] = [
  {
    icon: 'Sparkles',
    title: 'AI Insights',
    description: 'Surface meaningful patterns and explanations from your business data.',
  },
  {
    icon: 'FileText',
    title: 'Smart Reports',
    description: 'Turn recurring analysis into clear reports your team can actually use.',
  },
  {
    icon: 'Activity',
    title: 'Real-time Analytics',
    description: 'Keep important metrics visible without digging through disconnected tools.',
  },
];

export const howItWorksSteps: HowItWorksStep[] = [
  {
    step: '01',
    title: 'Connect your data',
    description: 'Bring the information your team already works with into one workspace.',
  },
  {
    step: '02',
    title: 'Ask questions',
    description: 'Explore trends, patterns, and performance through natural-language analysis.',
  },
  {
    step: '03',
    title: 'Act on insights',
    description: 'Turn findings into reports, decisions, and next steps.',
  },
];

export const metricCards: MetricCard[] = [
  { label: 'Revenue', value: '₹12.4M', change: '+18.4%', trend: 'up' },
  { label: 'Conversion', value: '7.8%', change: '+2.1%', trend: 'up' },
  { label: 'Engagement', value: '82%', change: '+5.3%', trend: 'up' },
  { label: 'Growth', value: '+18.4%', change: '+3.2%', trend: 'up' },
];

export const sidebarItems = [
  { icon: 'LayoutDashboard', label: 'Overview', active: false },
  { icon: 'BarChart3', label: 'Analytics', active: true },
  { icon: 'FileText', label: 'Reports', active: false },
  { icon: 'Sparkles', label: 'AI Insights', active: false },
  { icon: 'Settings', label: 'Settings', active: false },
];

export const recentActivity: ActivityItem[] = [
  { action: 'Report generated', time: '2 min ago', icon: 'FileText' },
  { action: 'Insight detected', time: '8 min ago', icon: 'Sparkles' },
  { action: 'Dataset updated', time: '15 min ago', icon: 'Database' },
];

export const footerLinkGroups: FooterLinkGroup[] = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'How it Works', href: '#how-it-works' },
      { label: 'Pricing', href: '#pricing' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', href: '#' },
      { label: 'Guides', href: '#' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', href: '#' },
      { label: 'Terms', href: '#' },
    ],
  },
];

// Sample chart data for dashboard visualization (demo data only)
export const chartData = [
  { month: 'Jan', value: 4200 },
  { month: 'Feb', value: 4800 },
  { month: 'Mar', value: 4600 },
  { month: 'Apr', value: 5400 },
  { month: 'May', value: 5100 },
  { month: 'Jun', value: 6200 },
  { month: 'Jul', value: 5900 },
  { month: 'Aug', value: 7100 },
  { month: 'Sep', value: 6800 },
  { month: 'Oct', value: 7600 },
  { month: 'Nov', value: 8200 },
  { month: 'Dec', value: 8800 },
];
