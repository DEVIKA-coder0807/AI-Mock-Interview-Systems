import { Mic, MicOff } from 'lucide-react';

const VoiceRecorder = ({ listening, onStart, onStop, supported = true, error = '' }) => (
  <div className="card-glass p-6">
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Voice recording</p>
        <h3 className="mt-2 text-xl font-semibold text-slate-100">Speak naturally and capture your response.</h3>
      </div>
      <div className="flex items-center gap-2 rounded-3xl border border-slate-800/90 bg-slate-900/80 px-4 py-3 text-slate-100">
        {listening ? <Mic className="h-5 w-5 text-emerald-400" /> : <MicOff className="h-5 w-5 text-rose-400" />}
        <span>{listening ? 'Listening' : 'Idle'}</span>
      </div>
    </div>
    <div className="mt-5 flex flex-wrap gap-3">
      <button
        type="button"
        onClick={onStart}
        disabled={!supported || listening}
        className="rounded-3xl bg-brand-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-brand-400"
      >
        Start Recording
      </button>
      <button
        type="button"
        onClick={onStop}
        disabled={!listening}
        className="rounded-3xl border border-slate-700/90 bg-slate-900/80 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        Stop Recording
      </button>
    </div>
    {!supported ? (
      <p className="mt-4 text-sm text-amber-300">Speech recognition is not supported in this browser.</p>
    ) : null}
    {error ? <p className="mt-4 text-sm text-rose-300">{error}</p> : null}
  </div>
);

export default VoiceRecorder;
