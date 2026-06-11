const PageHeader = ({ title, subtitle, actions }) => (
  <div className="flex flex-col gap-4 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-6 shadow-soft sm:flex-row sm:items-center sm:justify-between">
    <div>
      <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Overview</p>
      <h1 className="mt-2 text-3xl font-semibold text-slate-100 sm:text-4xl">{title}</h1>
      {subtitle && <p className="mt-2 max-w-2xl text-slate-400">{subtitle}</p>}
    </div>
    {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
  </div>
);

export default PageHeader;
