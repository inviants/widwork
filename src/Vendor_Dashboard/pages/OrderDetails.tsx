import { useParams, Link } from "react-router-dom";
import { ordersData } from "../data/mockData";
import { ArrowLeft, CheckCircle } from "lucide-react";

export default function OrderDetails() {
  const { id } = useParams();
  const order = ordersData.find((item) => item.id === id);

  if (!order) {
    return (
      <div className="rounded-xl border bg-white p-10 text-center">
        <h2 className="font-semibold">Order not found</h2>
        <Link to="/vendor-dashboard/orders" className="mt-3 inline-block text-sm text-blue-600">
          Back to Orders
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        to="/vendor-dashboard/orders"
        className="flex items-center gap-2 text-sm text-blue-600"
      >
        <ArrowLeft size={16} /> Back to Orders
      </Link>

      <div>
        <h1 className="text-2xl font-bold text-[#172033]">Order Details</h1>
        <p className="mt-1 text-sm text-[#8a94a6]">{order.id}</p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-xl border border-[#edf0f4] bg-white p-6">
          <h3 className="mb-5 font-semibold">Order Information</h3>

          {[
            ["Order ID", order.id],
            ["Customer", order.customer],
            ["Service", order.service],
            ["Order Date", order.date],
            ["Amount", order.amount],
            ["Status", order.status],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between gap-3 border-b py-4 text-sm">
              <span className="text-[#8a94a6]">{label}</span>
              <span className="font-semibold text-[#344054]">{value}</span>
            </div>
          ))}
        </section>

        <section className="rounded-xl border border-[#edf0f4] bg-white p-6">
          <h3 className="mb-5 font-semibold">Order Actions</h3>
          <div className="rounded-lg bg-green-50 p-4 text-sm text-green-700">
            <CheckCircle className="mb-2" size={20} />
            Order details loaded successfully.
          </div>
          <p className="mt-4 text-xs leading-6 text-[#8a94a6]">
            In production, order status updates will be validated by the backend.
            Vendors will only be allowed to update orders assigned to their account.
          </p>
        </section>
      </div>
    </div>
  );
}