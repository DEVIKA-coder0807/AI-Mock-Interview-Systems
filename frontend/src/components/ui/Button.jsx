const Button = ({ type = 'button', children, className = '', variant = 'primary', ...props }) => {
  const variants = {
    primary: 'bg-brand-500 text-slate-950 hover:bg-brand-400',
    secondary: 'bg-slate-800 text-slate-100 hover:bg-slate-700',
    ghost: 'bg-transparent border border-slate-700 text-slate-100 hover:bg-slate-800/70'
  };

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
