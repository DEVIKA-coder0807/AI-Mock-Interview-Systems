import { PieChart, Pie, ResponsiveContainer, Cell, Tooltip } from 'recharts';

const COLORS = ['#38bdf8', '#7c3aed', '#22c55e', '#f97316'];

const ActivityChart = ({ data }) => (
  <div className="card-glass p-6">
    <div className="mb-5 flex items-center justify-between gap-3">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Weekly activity</p>
        <h2 className="text-xl font-semibold text-slate-100">Session distribution</h2>
      </div>
    </div>
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie data={data} dataKey="count" nameKey="name" innerRadius={70} outerRadius={110} paddingAngle={4}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155' }} />
      </PieChart>
    </ResponsiveContainer>
  </div>
);

export default ActivityChart;
