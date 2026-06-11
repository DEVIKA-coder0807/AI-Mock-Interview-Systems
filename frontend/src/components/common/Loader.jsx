const Loader = ({ message = 'Loading...' }) => (
  <div className="flex min-h-[240px] items-center justify-center rounded-3xl border border-slate-800/80 bg-slate-950/70 p-8 text-slate-300">
    <div className="flex items-center gap-3">
      <div className="h-4 w-4 animate-pulse rounded-full bg-brand-400" />
      <span>{message}</span>
    </div>
  </div>
);

export default Loader;
