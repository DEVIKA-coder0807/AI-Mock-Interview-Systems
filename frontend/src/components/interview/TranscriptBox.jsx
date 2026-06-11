const TranscriptBox = ({ transcript }) => (
  <div className="card-glass p-6">
    <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Transcript</p>
    <div className="mt-4 min-h-[140px] rounded-3xl border border-slate-800/90 bg-slate-900/80 p-4 text-slate-200">
      {transcript ? (
        <p className="whitespace-pre-wrap leading-7">{transcript}</p>
      ) : (
        <p className="text-slate-500">Your spoken answers will appear here as text.</p>
      )}
    </div>
  </div>
);

export default TranscriptBox;
