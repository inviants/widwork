import ManagementTable from "../components/ManagementTable";
import { servicesData } from "../data/mockData";

export default function MyServices() {
  return (
    <ManagementTable
      title="My Services"
      description="Manage and monitor all your listed services."
      data={servicesData}
      columns={[
        { key: "id", label: "SERVICE ID" },
        { key: "name", label: "SERVICE NAME" },
        { key: "category", label: "CATEGORY" },
        { key: "price", label: "PRICE" },
        { key: "orders", label: "ORDERS" },
        { key: "status", label: "STATUS" },
      ]}
    />
  );
}