'use client';

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import type { MetricSnapshot } from '@/lib/mockData';

interface MetricsChartProps {
  data: MetricSnapshot[];
  color?: string;
  label?: string;
  unit?: string;
  height?: number;
}

export default function MetricsChart({ data, color = '#D4AF37', label, unit = '%', height = 200 }: MetricsChartProps) {
  return (
    <div className="w-full">
      {label && (
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-medium text-text-muted">{label}</h4>
          <span className="text-xs text-text-secondary">
            Prom: {Math.round(data.reduce((sum, d) => sum + d.value, 0) / data.length)}{unit}
          </span>
        </div>
      )}
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
          <XAxis
            dataKey="timestamp"
            tick={{ fontSize: 10, fill: '#9CA3AF' }}
            tickLine={false}
            axisLine={false}
            interval={3}
          />
          <YAxis
            tick={{ fontSize: 10, fill: '#9CA3AF' }}
            tickLine={false}
            axisLine={false}
            domain={[0, 'auto']}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#252525',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '12px',
              fontSize: '12px',
              color: '#FFFFFF',
            }}
            formatter={(value) => [`${value}${unit}`, '']}
            labelFormatter={(label) => `${label}h`}
            cursor={{ fill: 'rgba(255,255,255,0.03)' }}
          />
          <Bar dataKey="value" fill={color} radius={[4, 4, 0, 0]} maxBarSize={24} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
