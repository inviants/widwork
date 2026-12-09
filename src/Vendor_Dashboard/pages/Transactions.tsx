import ManagementTable from "../components/ManagementTable";
import { transactionsData } from "../data/mockData";

export default function Transactions() {
  return (
    <ManagementTable
      title="Transactions"
      description="Review all credits, debits and financial transactions."
      data={transactionsData}
      columns={[
        { key: "id", label: "TRANSACTION ID" },
        { key: "description", label: "DESCRIPTION" },
        { key: "date", label: "DATE" },
        { key: "amount", label: "AMOUNT" },
        { key: "type", label: "TYPE" },
        { key: "status", label: "STATUS" },
      ]}
    />
  );
}