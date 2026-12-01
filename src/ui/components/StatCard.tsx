import React from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  subtitle?: string;
  color?: string;
  onClick?: () => void;
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  icon,
  subtitle,
  color = '#00f2fe',
  onClick
}) => {
  return (
    <div
      onClick={onClick}
      className={`glass-card p-4 rounded-xl border border-white/5 relative overflow-hidden group ${
        onClick ? 'cursor-pointer' : ''
      }`}
    >
      {/* Background Glow */}
      <div
        className="absolute -top-10 -right-10 w-24 h-24 rounded-full blur-2xl opacity-15 pointer-events-none transition-opacity group-hover:opacity-30"
        style={{ backgroundColor: color }}
      />

      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-slate-400">{label}</span>
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/[0.04] border border-white/10"
          style={{ color }}
        >
          {icon}
        </div>
      </div>

      <div className="mt-3">
        <span className="text-2xl font-black text-white tracking-tight font-mono">{value}</span>
        {subtitle && <p className="text-[11px] text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
    </div>
  );
};
