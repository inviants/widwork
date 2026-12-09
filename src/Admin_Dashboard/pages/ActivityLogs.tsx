import ManagementTable from "../components/ManagementTable";
import { activityLogsData } from "../data/mockData";

const ActivityLogs = () => {
  return (
    <ManagementTable
      title="Activity Logs"
      description="Monitor important activities performed across the platform."
      data={activityLogsData}
      columns={[
        { key: "user", label: "User" },
        { key: "action", label: "Activity" },
        { key: "module", label: "Module" },
        { key: "ip", label: "IP Address" },
        { key: "time", label: "Timestamp" },
      ]}
      searchKey="user"
    />
  );
};

export default ActivityLogs;