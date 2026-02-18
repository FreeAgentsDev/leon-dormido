'use client';

import { ReactNode } from 'react';

interface Column {
  key: string;
  header: string;
  width?: string;
}

interface TableProps {
  columns: Column[];
  data: Record<string, ReactNode>[];
  onRowClick?: (row: Record<string, ReactNode>, index: number) => void;
  emptyMessage?: string;
}

export default function Table({ columns, data, onRowClick, emptyMessage = 'Sin datos.' }: TableProps) {
  if (data.length === 0) {
    return (
      <div className="text-center py-12 text-text-secondary text-sm">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border">
            {columns.map((col) => (
              <th
                key={col.key}
                className="text-left text-xs font-medium text-text-secondary uppercase tracking-wider py-3 px-4"
                style={col.width ? { width: col.width } : undefined}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr
              key={i}
              className={`border-b border-border/50 transition-colors ${
                onRowClick ? 'cursor-pointer hover:bg-white/[0.02]' : ''
              }`}
              onClick={() => onRowClick?.(row, i)}
            >
              {columns.map((col) => (
                <td key={col.key} className="py-3 px-4 text-sm text-text-muted">
                  {row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
