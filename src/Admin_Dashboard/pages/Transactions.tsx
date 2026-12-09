import ManagementTable from "../components/ManagementTable";
import { transactionsData } from "../data/mockData";

const Transactions = () => {
  return (
    <ManagementTable
      title="Transactions"
      description="View all financial transactions on Widwork."
      data={transactionsData}
      columns={[
        { key: "id", label: "Transaction ID" },
        { key: "user", label: "User" },
        { key: "type", label: "Type" },
        { key: "amount", label: "Amount" },
        { key: "date", label: "Date" },
        { key: "status", label: "Status" },
      ]}
      searchKey="id"
    />
  );
};

export default Transactions;