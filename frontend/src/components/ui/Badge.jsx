const Badge = ({ children, variant = 'primary', className = '' }) => {
  const variants = {
    primary: 'bg-brand-500/15 text-brand-200 ring-1 ring-brand-500/20',
    neutral: 'bg-slate-800 text-slate-200 ring-1 ring-slate-700',
    success: 'bg-emerald-500/15 text-emerald-200 ring-1 ring-emerald-500/20'
  };

  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
