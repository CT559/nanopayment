'use client';

import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, Legend,
} from 'recharts';
import { MOCK_ANALYTICS, MOCK_PAYMENTS, MOCK_AGENTS } from '@/lib/mockData';

const CATEGORY_COLORS = ['#4a6ef5', '#34d399', '#fbbf24', '#f87171', '#a78bfa', '#fb923c'];

// Spend by category
const categoryData = (() => {
  const map: Record<string, number> = {};
  MOCK_PAYMENTS.forEach((p) => {
    const agent = MOCK_AGENTS.find((a) => a.id === p.agentId);
    if (!agent) return;
    const ethAmt = Number(p.amount) / 1e18;
    map[agent.category] = (map[agent.category] ?? 0) + ethAmt;
  });
  return Object.entries(map).map(([name, value]) => ({ name, value: +value.toFixed(4) }));
})();

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="bg-dark-600 border border-dark-400 rounded-xl p-3 text-sm shadow-xl">
        <p className="font-medium mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }}>
            {p.name}: {p.value} {p.name === 'spent' ? 'ETH' : ''}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function AnalyticsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Analytics</h1>
        <p className="text-gray-400">Spending and usage trends across all agents.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Spend over time */}
        <div className="col-span-full p-6 rounded-2xl bg-dark-700 border border-dark-500">
          <h2 className="font-semibold mb-6">Monthly Spending (ETH)</h2>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={MOCK_ANALYTICS}>
              <defs>
                <linearGradient id="spendGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#4a6ef5" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#4a6ef5" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#262a3a" />
              <XAxis dataKey="date" tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="spent" stroke="#4a6ef5" strokeWidth={2} fill="url(#spendGrad)" name="spent" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Calls per month */}
        <div className="p-6 rounded-2xl bg-dark-700 border border-dark-500">
          <h2 className="font-semibold mb-6">Calls per Month</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={MOCK_ANALYTICS}>
              <CartesianGrid strokeDasharray="3 3" stroke="#262a3a" />
              <XAxis dataKey="date" tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="calls" fill="#34d399" radius={[4, 4, 0, 0]} name="calls" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Spend by category */}
        <div className="p-6 rounded-2xl bg-dark-700 border border-dark-500">
          <h2 className="font-semibold mb-6">Spending by Category</h2>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={4} dataKey="value">
                {categoryData.map((_, i) => (
                  <Cell key={i} fill={CATEGORY_COLORS[i % CATEGORY_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(v: number) => `${v} ETH`} contentStyle={{ background: '#181b24', border: '1px solid #262a3a', borderRadius: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12, color: '#9ca3af' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
