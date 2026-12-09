import ManagementTable from "../components/ManagementTable";
import { paymentsData } from "../data/mockData";

const Payments = () => {
  return (
    <ManagementTable
      title="Payments Management"
      description="Monitor payments and payout requests."
      data={paymentsData}
      columns={[
        { key: "id", label: "Payment ID" },
        { key: "recipient", label: "Recipient" },
        { key: "method", label: "Method" },
        { key: "amount", label: "Amount" },
        { key: "date", label: "Date" },
        { key: "status", label: "Status" },
      ]}
      searchKey="recipient"
    />
  );
};

export default Payments;