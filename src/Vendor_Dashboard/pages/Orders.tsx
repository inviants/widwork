import ManagementTable from "../components/ManagementTable";
import { ordersData } from "../data/mockData";

export default function Orders() {
  const data = ordersData.map((order) => ({
    id: order.id,
    customer: order.customer,
    service: order.service,
    date: order.date,
    amount: order.amount,
    status: order.status,
  }));

  return (
    <ManagementTable
      title="Orders"
      description="Manage all orders received from customers."
      data={data}
      searchKey="customer"
      columns={[
        { key: "id", label: "ORDER ID" },
        { key: "customer", label: "CUSTOMER" },
        { key: "service", label: "SERVICE" },
        { key: "date", label: "DATE" },
        { key: "amount", label: "AMOUNT" },
        { key: "status", label: "STATUS" },
      ]}
    />
  );
}