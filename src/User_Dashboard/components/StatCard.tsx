import {
  Target,
  Briefcase,
  Wallet,
  Clock,
} from "lucide-react";

import type { Stat } from "../types";

interface Props {
  stat: Stat;
}

const iconMap = {
  Target,
  Briefcase,
  Wallet,
  Clock,
};

const StatCard = ({ stat }: Props) => {
  const Icon = iconMap[stat.icon as keyof typeof iconMap] || Target;

  return (
    <div className="wd-stat-card">

      {/* Icon */}
      <div className="wd-stat-top">
        <div className="wd-stat-icon">
          <Icon size={21} />
        </div>
      </div>

      {/* Title */}
      <p>{stat.title}</p>

      {/* Actual API Value */}
      <h2>{stat.value}</h2>

      {/* Caption */}
      <span className="wd-stat-caption">
        Based on your lead activity
      </span>

    </div>
  );
};

export default StatCard;