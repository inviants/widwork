import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  icon: LucideIcon;
}

export default function StatCard({
  title,
  value,
  change,
  icon: Icon,
}: StatCardProps) {
  return (
    <div className="rounded-xl border border-[#edf0f4] bg-white p-5 transition-all hover:shadow-md">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-[#8a94a6]">{title}</p>

        <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
          <Icon size={20} />
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-2">
        <h3 className="text-2xl font-bold text-[#172033]">{value}</h3>

        <span
          className={`flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ${
            change.startsWith("+")
              ? "bg-green-50 text-green-600"
              : "bg-orange-50 text-orange-600"
          }`}
        >
          {change.startsWith("+") && <ArrowUpRight size={14} />}
          {change}
        </span>
      </div>
    </div>
  );
}