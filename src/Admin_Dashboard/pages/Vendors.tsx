import ManagementTable from "../components/ManagementTable";
import { vendorsData } from "../data/mockData";

const Vendors = () => {
  return (
    <ManagementTable
      title="Vendors Management"
      description="Manage vendor accounts and their platform activity."
      data={vendorsData}
      columns={[
        { key: "name", label: "Vendor" },
        { key: "email", label: "Email" },
        { key: "category", label: "Category" },
        { key: "orders", label: "Orders" },
        { key: "status", label: "Status" },
      ]}
      searchKey="name"
    />
  );
};

export default Vendors;