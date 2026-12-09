import ManagementTable from "../components/ManagementTable";
import { tasksData } from "../data/mockData";

const MyTasks = () => {
  return (
    <ManagementTable
      title="Task Management"
      description="Track administrative tasks and assignments."
      data={tasksData}
      columns={[
        { key: "title", label: "Task" },
        { key: "assignedTo", label: "Assigned To" },
        { key: "priority", label: "Priority" },
        { key: "dueDate", label: "Due Date" },
        { key: "status", label: "Status" },
      ]}
      searchKey="title"
    />
  );
};

export default MyTasks;