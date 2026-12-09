import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  icon: LucideIcon;
}

const StatCard = ({
  title,
  value,
  change,
  icon: Icon,
}: StatCardProps) => {
  return (
    <div className="rounded-xl border border-[#edf0f4] bg-white p-5 transition hover:shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-[#8a94a6]">
          {title}
        </p>

        <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
          <Icon size={20} />
        </div>
      </div>

      <div className="mt-5 flex items-end justify-between">
        <h3 className="text-2xl font-bold text-[#172033]">
          {value}
        </h3>

        <span className="flex items-center gap-1 text-xs font-semibold text-green-600">
          <ArrowUpRight size={14} />
          {change}
        </span>
      </div>
    </div>
  );
};

export default StatCard;