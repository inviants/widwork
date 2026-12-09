import ManagementTable from "../components/ManagementTable";
import { partnersData } from "../data/mockData";

const Partners = () => {
  return (
    <ManagementTable
      title="Partners Management"
      description="View and manage all registered platform partners."
      data={partnersData}
      columns={[
        { key: "name", label: "Partner" },
        { key: "email", label: "Email" },
        { key: "projects", label: "Projects" },
        { key: "earnings", label: "Earnings" },
        { key: "status", label: "Status" },
      ]}
      searchKey="name"
    />
  );
};

export default Partners;