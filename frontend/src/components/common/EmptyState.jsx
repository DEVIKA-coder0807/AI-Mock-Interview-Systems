const EmptyState = ({ title = 'No data available', description = 'Complete an action to reveal insightful results.' }) => (
  <div className="flex min-h-[240px] flex-col items-center justify-center rounded-3xl border border-slate-800/80 bg-slate-950/70 p-8 text-center text-slate-200">
    <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Empty</p>
    <h3 className="mt-3 text-2xl font-semibold text-slate-100">{title}</h3>
    <p className="mt-2 max-w-md text-sm leading-6 text-slate-400">{description}</p>
  </div>
);

export default EmptyState;
