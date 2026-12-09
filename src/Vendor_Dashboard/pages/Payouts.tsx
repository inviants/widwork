import ManagementTable from "../components/ManagementTable";
import { payoutsData } from "../data/mockData";

export default function Payouts() {
  return (
    <ManagementTable
      title="Payouts"
      description="Track payments transferred to your bank account."
      data={payoutsData}
      columns={[
        { key: "id", label: "PAYOUT ID" },
        { key: "name", label: "METHOD" },
        { key: "detail", label: "BANK" },
        { key: "date", label: "DATE" },
        { key: "amount", label: "AMOUNT" },
        { key: "status", label: "STATUS" },
      ]}
    />
  );
}