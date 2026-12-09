import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import { ordersData } from "../data/mockData";

export default function RecentOrders() {
  const statusStyle = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-50 text-green-600";
      case "Processing":
        return "bg-blue-50 text-blue-600";
      default:
        return "bg-orange-50 text-orange-600";
    }
  };

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-[#172033]">
            Recent Orders
          </h3>
          <p className="mt-1 text-xs text-[#98a2b3]">
            Your latest customer orders
          </p>
        </div>

        <Link
          to="/vendor-dashboard/orders"
          className="flex items-center gap-1 text-xs font-semibold text-[#2563eb]"
        >
          View All <ArrowUpRight size={14} />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] text-left">
          <thead className="border-b border-[#edf0f4] text-[10px] font-semibold text-[#98a2b3]">
            <tr>
              <th className="pb-3">ORDER ID</th>
              <th className="pb-3">CUSTOMER</th>
              <th className="pb-3">SERVICE</th>
              <th className="pb-3">AMOUNT</th>
              <th className="pb-3">STATUS</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#f1f3f6]">
            {ordersData.slice(0, 5).map((order) => (
              <tr key={order.id} className="text-[11px] text-[#667085]">
                <td className="py-4 font-semibold text-[#2563eb]">
                  {order.id}
                </td>
                <td className="py-4 font-medium text-[#344054]">
                  {order.customer}
                </td>
                <td className="py-4">{order.service}</td>
                <td className="py-4 font-semibold text-[#172033]">
                  {order.amount}
                </td>
                <td className="py-4">
                  <span className={`rounded-full px-2.5 py-1 text-[9px] font-semibold ${statusStyle(order.status)}`}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}