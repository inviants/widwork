import ManagementTable from "../components/ManagementTable";
import { reviewsData } from "../data/mockData";

export default function Reviews() {
  return (
    <ManagementTable
      title="Reviews & Ratings"
      description="See feedback and ratings received from customers."
      data={reviewsData}
      columns={[
        { key: "id", label: "REVIEW ID" },
        { key: "name", label: "CUSTOMER" },
        { key: "detail", label: "REVIEW" },
        { key: "date", label: "DATE" },
        { key: "status", label: "STATUS" },
      ]}
    />
  );
}