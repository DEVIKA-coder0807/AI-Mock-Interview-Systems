import { BarChart, Bar, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';

const ScoreChart = ({ data }) => (
  <div className="card-glass p-6">
    <div className="mb-5 flex items-center justify-between gap-3">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Score breakdown</p>
        <h2 className="text-xl font-semibold text-slate-100">Skill performance</h2>
      </div>
    </div>
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 10, right: 0, left: -15, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.2)" />
        <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
        <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155' }} />
        <Bar dataKey="value" fill="#38bdf8" radius={[12, 12, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

export default ScoreChart;
