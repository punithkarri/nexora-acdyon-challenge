import { footerLinkGroups } from '../data/siteData';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-14 lg:py-16">
      <div className="container">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6 lg:gap-6">
          <div className="col-span-2 min-w-0 sm:col-span-3 lg:col-span-2">
            <div className="text-lg font-bold tracking-[-0.04em]">
              <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">N</span>
              <span className="text-slate-100">EXORA</span>
            </div>
            <p className="mt-2 max-w-[240px] text-sm text-slate-500">AI-powered analytics workspace</p>
          </div>

          {footerLinkGroups.map((group, index) => (
            <div key={index} className="min-w-0">
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-slate-300">{group.title}</h4>
              <ul className="space-y-2">
                {group.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a href={link.href} className="text-sm text-slate-500 transition-colors hover:text-slate-300">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-white/5 pt-6">
          <p className="text-xs text-slate-600">© 2025 NEXORA. This is a concept product created for demonstration purposes.</p>
        </div>
      </div>
    </footer>
  );
}
