import ManagementTable from "../components/ManagementTable";
import { kycData } from "../data/mockData";

const KYC = () => {
  return (
    <ManagementTable
      title="KYC Verification"
      description="Review and manage user and vendor verification requests."
      data={kycData}
      columns={[
        { key: "name", label: "Applicant" },
        { key: "type", label: "Account Type" },
        { key: "document", label: "Document" },
        { key: "submitted", label: "Submitted On" },
        { key: "status", label: "Verification Status" },
      ]}
      searchKey="name"
    />
  );
};

export default KYC;