import ManagementTable from "../components/ManagementTable";
import { projectsData } from "../data/mockData";

const Projects = () => {
  return (
    <ManagementTable
      title="Projects Management"
      description="Monitor and manage all platform projects."
      data={projectsData}
      columns={[
        { key: "name", label: "Project" },
        { key: "client", label: "Client" },
        { key: "partner", label: "Partner" },
        { key: "budget", label: "Budget" },
        { key: "status", label: "Status" },
      ]}
      searchKey="name"
    />
  );
};

export default Projects;