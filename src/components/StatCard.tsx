import type { ReactNode } from "react";

type Props = {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down";
  icon: ReactNode;
  iconBg: string;
};

export default function StatCard({
  label,
  value,
  change,
  trend,
  icon,
  iconBg,
}: Props) {
  const trendColor = trend === "up" ? "text-emerald-600" : "text-rose-600";
  const trendBg = trend === "up" ? "bg-emerald-50" : "bg-rose-50";

  return (
    <div className="bg-white rounded-xl p-5 border border-slate-200 hover:shadow-sm transition-shadow">
      <div className="flex items-start justify-between">
        <div className={`w-11 h-11 rounded-lg flex items-center justify-center ${iconBg}`}>
          {icon}
        </div>
        <span className={`text-xs font-semibold px-2 py-1 rounded-md ${trendBg} ${trendColor}`}>
          {trend === "up" ? "↑" : "↓"} {change}
        </span>
      </div>
      <p className="mt-4 text-sm text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
    </div>
  );
}
