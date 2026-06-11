const TextArea = ({ label, error, className = '', ...props }) => (
  <label className="space-y-2 text-sm text-slate-200">
    {label && <span className="font-medium text-slate-200">{label}</span>}
    <textarea
      className={`min-h-[140px] w-full rounded-3xl border border-slate-800/90 bg-slate-900/80 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20 ${className}`}
      {...props}
    />
    {error && <span className="text-xs text-rose-400">{error}</span>}
  </label>
);

export default TextArea;
