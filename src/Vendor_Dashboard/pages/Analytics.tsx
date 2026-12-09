import EarningsChart from "../components/EarningsChart";
import OrdersChart from "../components/OrdersChart";

export default function Analytics() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#172033]">Analytics</h1>
        <p className="mt-1 text-sm text-[#8a94a6]">
          Understand your business performance.
        </p>
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <div className="rounded-xl border border-[#edf0f4] bg-white p-5 xl:col-span-2">
          <EarningsChart />
        </div>
        <div className="rounded-xl border border-[#edf0f4] bg-white p-5">
          <OrdersChart />
        </div>
      </div>
    </div>
  );
}