import {
  Target,
  Briefcase,
  Wallet,
  Clock,
  TrendingUp,
  TrendingDown,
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

      <div className="wd-stat-top">
        <div className="wd-stat-icon">
          <Icon size={21} />
        </div>

        <span className={stat.positive ? "wd-positive" : "wd-negative"}>
          {stat.positive
            ? <TrendingUp size={14} />
            : <TrendingDown size={14} />}
          {stat.change}
        </span>
      </div>

      <p>{stat.title}</p>
      <h2>{stat.value}</h2>
      <span className="wd-stat-caption">Compared to last month</span>

    </div>
  );
};

export default StatCard;