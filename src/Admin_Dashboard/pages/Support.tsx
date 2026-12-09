import ManagementTable from "../components/ManagementTable";
import { supportData } from "../data/mockData";

const Support = () => {
  return (
    <ManagementTable
      title="Support Tickets"
      description="Handle customer queries and support requests."
      data={supportData}
      columns={[
        { key: "id", label: "Ticket ID" },
        { key: "subject", label: "Subject" },
        { key: "user", label: "User" },
        { key: "priority", label: "Priority" },
        { key: "created", label: "Created On" },
        { key: "status", label: "Status" },
      ]}
      searchKey="subject"
    />
  );
};

export default Support;