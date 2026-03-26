'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', revenue: 40000 },
  { name: 'Feb', revenue: 70000 },
  { name: 'Mar', revenue: 45000 },
  { name: 'Apr', revenue: 90000 },
  { name: 'May', revenue: 65000 },
  { name: 'Jun', revenue: 85000 },
  { name: 'Jul', revenue: 100000 },
  { name: 'Aug', revenue: 55000 },
  { name: 'Sep', revenue: 75000 },
  { name: 'Oct', revenue: 50000 },
  { name: 'Nov', revenue: 80000 },
  { name: 'Dec', revenue: 110000 },
];

export default function RevenueChart() {
  return (
    <div className="w-full h-full min-h-[300px] mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{
            top: 10,
            right: 10,
            left: -20,
            bottom: 0,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis 
            dataKey="name" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#94a3b8', fontSize: 12 }} 
            dy={10}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#94a3b8', fontSize: 12 }}
            tickFormatter={(value) => `${value / 1000}k`}
          />
          <Tooltip 
            cursor={{ fill: '#f8fafc' }}
            contentStyle={{ borderRadius: '12px', border: '1px solid #f1f5f9', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            formatter={(value: number) => [`Rp ${value.toLocaleString('id-ID')}`, 'Revenue']}
          />
          <Bar 
            dataKey="revenue" 
            fill="#81A6C6" 
            radius={[4, 4, 0, 0]} 
            maxBarSize={45}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
