import ManagementTable from "../components/ManagementTable";
import { commissionsData } from "../data/mockData";

const Commissions = () => {
  return (
    <ManagementTable
      title="Commission Management"
      description="Manage partner commissions and platform fees."
      data={commissionsData}
      columns={[
        { key: "partner", label: "Partner" },
        { key: "project", label: "Project" },
        { key: "projectValue", label: "Project Value" },
        { key: "rate", label: "Commission Rate" },
        { key: "commission", label: "Commission" },
        { key: "status", label: "Status" },
      ]}
      searchKey="partner"
    />
  );
};

export default Commissions;