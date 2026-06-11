import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';

export const sampleBurnDownData = [
  { sprintDay: 'Day 1', ideal: 40, actual: 40 },
  { sprintDay: 'Day 2', ideal: 35, actual: 38 },
  { sprintDay: 'Day 3', ideal: 30, actual: 34 },
  { sprintDay: 'Day 4', ideal: 25, actual: 26 },
  { sprintDay: 'Day 5', ideal: 20, actual: 24 },
  { sprintDay: 'Day 6', ideal: 15, actual: 17 },
  { sprintDay: 'Day 7', ideal: 10, actual: 12 },
  { sprintDay: 'Day 8', ideal: 5, actual: 7 },
  { sprintDay: 'Day 9', ideal: 0, actual: 3 }
];

const tooltipStyle = {
  backgroundColor: '#0f172a',
  border: '1px solid #334155',
  borderRadius: '16px',
  color: '#e2e8f0'
};

const BurnDownChart = ({ data = sampleBurnDownData, title = 'Sprint burndown' }) => (
  <div className="card-glass p-6">
    <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Sprint progress</p>
        <h2 className="text-xl font-semibold text-slate-100">{title}</h2>
      </div>
      <p className="text-sm text-slate-400">Remaining effort in story points or hours</p>
    </div>

    <ResponsiveContainer width="100%" height={320}>
      <LineChart data={data} margin={{ top: 12, right: 12, left: -8, bottom: 8 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.18)" />
        <XAxis
          dataKey="sprintDay"
          tick={{ fill: '#94a3b8', fontSize: 12 }}
          axisLine={false}
          tickLine={false}
          label={{
            value: 'Sprint Days',
            position: 'insideBottom',
            offset: -4,
            fill: '#94a3b8',
            fontSize: 12
          }}
        />
        <YAxis
          tick={{ fill: '#94a3b8', fontSize: 12 }}
          axisLine={false}
          tickLine={false}
          label={{
            value: 'Remaining Effort (Story Points / Hours)',
            angle: -90,
            position: 'insideLeft',
            fill: '#94a3b8',
            fontSize: 12
          }}
        />
        <Tooltip
          contentStyle={tooltipStyle}
          cursor={{ stroke: '#475569', strokeWidth: 1 }}
          formatter={(value, name) => [
            `${value} remaining`,
            name === 'ideal' ? 'Ideal Burn Line' : 'Actual Burn Line'
          ]}
          labelStyle={{ color: '#bfdbfe' }}
        />
        <Legend
          verticalAlign="top"
          align="right"
          iconType="circle"
          wrapperStyle={{ color: '#cbd5e1', paddingBottom: 12 }}
          formatter={(value) => (value === 'ideal' ? 'Ideal Burn Line' : 'Actual Burn Line')}
        />
        <Line
          type="monotone"
          dataKey="ideal"
          stroke="#38bdf8"
          strokeWidth={3}
          strokeDasharray="8 6"
          dot={false}
          activeDot={{ r: 6, strokeWidth: 0 }}
          animationDuration={900}
        />
        <Line
          type="monotone"
          dataKey="actual"
          stroke="#22c55e"
          strokeWidth={3}
          dot={{ r: 4, fill: '#22c55e', strokeWidth: 0 }}
          activeDot={{ r: 7, strokeWidth: 0 }}
          animationDuration={1100}
        />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

export default BurnDownChart;
