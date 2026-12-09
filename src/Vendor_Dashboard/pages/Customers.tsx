import ManagementTable from "../components/ManagementTable";
import { customersData } from "../data/mockData";

export default function Customers() {
  return (
    <ManagementTable
      title="My Customers"
      description="View customers who have placed orders with you."
      data={customersData}
      columns={[
        { key: "id", label: "CUSTOMER ID" },
        { key: "name", label: "CUSTOMER NAME" },
        { key: "detail", label: "EMAIL" },
        { key: "date", label: "LAST ORDER" },
        { key: "status", label: "STATUS" },
      ]}
    />
  );
}