const Tooltip = ({ label, children }) => (
  <div className="group relative inline-flex">
    {children}
    <div className="pointer-events-none absolute left-1/2 top-full z-10 mt-2 hidden -translate-x-1/2 rounded-2xl bg-slate-900/95 px-3 py-2 text-xs text-slate-100 shadow-soft group-hover:block">
      {label}
    </div>
  </div>
);

export default Tooltip;
