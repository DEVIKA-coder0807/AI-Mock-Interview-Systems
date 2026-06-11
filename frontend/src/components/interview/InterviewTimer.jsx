const InterviewTimer = ({ seconds }) => {
  const minutes = Math.floor(seconds / 60);
  const remaining = seconds % 60;

  return (
    <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-5 text-center">
      <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Time elapsed</p>
      <p className="mt-3 text-4xl font-semibold text-brand-400">{String(minutes).padStart(2, '0')}:{String(remaining).padStart(2, '0')}</p>
    </div>
  );
};

export default InterviewTimer;
