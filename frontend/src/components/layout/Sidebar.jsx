import { Link } from 'react-router-dom';
import { Briefcase, BarChart3, FileText, Mic, UserCircle2 } from 'lucide-react';

const sections = [
  { label: 'Overview', path: '/dashboard', icon: BarChart3 },
  { label: 'Interviews', path: '/interview', icon: Mic },
  { label: 'Resume Analyzer', path: '/resume-analyzer', icon: FileText },
  { label: 'Results', path: '/results', icon: Briefcase },
  { label: 'Profile', path: '/profile', icon: UserCircle2 }
];

const Sidebar = () => (
  <aside className="hidden w-72 flex-col gap-4 border-r border-slate-800/70 bg-slate-950/80 p-5 backdrop-blur-xl lg:flex">
    <div className="space-y-2">
      <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Workspace</p>
      <h2 className="text-2xl font-semibold text-slate-100">Interview Studio</h2>
    </div>
    <div className="flex flex-1 flex-col gap-2">
      {sections.map((item) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.path}
            to={item.path}
            className="group flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-slate-900/90 hover:text-white"
          >
            <Icon className="h-5 w-5 text-slate-400 transition group-hover:text-brand-400" />
            {item.label}
          </Link>
        );
      })}
    </div>
  </aside>
);

export default Sidebar;
