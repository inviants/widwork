import { activities } from "../data/mockData";

const RecentActivity = () => {
  return (
    <div>
      <div className="mb-5">
        <h3 className="text-base font-semibold text-[#172033]">
          Recent Activity
        </h3>
        <p className="mt-1 text-xs text-[#8a94a6]">
          Latest activities across Widwork
        </p>
      </div>

      <div className="space-y-4">
        {activities.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-4 border-b border-[#edf0f4] pb-4 last:border-0 last:pb-0"
          >
            <div className="min-w-0">
              <p className="text-sm font-medium text-[#172033]">
                {item.action}
              </p>
              <p className="mt-1 text-xs text-[#8a94a6]">
                {item.user}
              </p>
            </div>

            <span className="whitespace-nowrap text-xs text-[#98a2b3]">
              {item.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivity;