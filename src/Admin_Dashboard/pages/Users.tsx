import ManagementTable from "../components/ManagementTable";
import { usersData } from "../data/mockData";

const Users = () => {
  return (
    <ManagementTable
      title="Users Management"
      description="Manage all registered users on the platform."
      data={usersData}
      columns={[
        { key: "name", label: "User" },
        { key: "email", label: "Email" },
        { key: "phone", label: "Phone" },
        { key: "joined", label: "Joined Date" },
        { key: "status", label: "Status" },
      ]}
      searchKey="name"
    />
  );
};

export default Users;