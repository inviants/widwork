import { useState } from "react";
import { Search, Download } from "lucide-react";

// Transaction Type
type Transaction = {
  id: string;
  description: string;
  reference: string;
  date: string;
  amount: number;
  status: "Paid" | "Pending" | "Failed";
};

const Transactions = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // No fake transactions
  // Actual transactions will come from backend
  const transactions: Transaction[] = [];

  // Search and Filter
  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch =
      transaction.description.toLowerCase().includes(search.toLowerCase()) ||
      transaction.id.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || transaction.status === filter;

    return matchesSearch && matchesFilter;
  });

  // Transaction Statistics
  const totalAmount = transactions
    .filter((item) => item.status === "Paid")
    .reduce((sum, item) => sum + item.amount, 0);

  const pendingCount = transactions.filter(
    (item) => item.status === "Pending"
  ).length;

  // Format Amount
  const formatAmount = (amount: number) =>
    `₹${amount.toLocaleString("en-IN")}`;

  // Status Styling
  const statusStyle = (status: Transaction["status"]) => {
    switch (status) {
      case "Paid":
        return "bg-[#e8f7ef] text-[#279764]";

      case "Pending":
        return "bg-[#fff5e6] text-[#d99532]";

      default:
        return "bg-[#fdecec] text-[#dc5555]";
    }
  };

  return (
    <div className="w-full space-y-6 pb-6 font-sans text-slate-800">

      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <h1 className="text-[23px] font-medium tracking-tight text-[#263449]">
            My Transactions
          </h1>

          <p className="mt-1 text-[12px] text-[#9aa3b2]">
            Track your commission payments and transaction history.
          </p>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#e8ebef] bg-white px-4 py-2.5 text-[12px] font-medium text-[#536174] transition hover:bg-slate-50"
        >
          <Download size={15} />
          Download Statement
        </button>

      </div>

      {/* Transaction Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="rounded-xl border border-[#edf0f3] bg-white px-5 py-4">
          <p className="text-[11px] text-[#9aa3b2]">
            Total Transactions
          </p>

          <h2 className="mt-2 text-[23px] font-medium text-[#263449]">
            {transactions.length}
          </h2>
        </div>

        <div className="rounded-xl border border-[#edf0f3] bg-white px-5 py-4">
          <p className="text-[11px] text-[#9aa3b2]">
            Total Received
          </p>

          <h2 className="mt-2 text-[23px] font-medium text-[#263449]">
            {formatAmount(totalAmount)}
          </h2>
        </div>

        <div className="rounded-xl border border-[#edf0f3] bg-white px-5 py-4">
          <p className="text-[11px] text-[#9aa3b2]">
            Pending Transactions
          </p>

          <h2 className="mt-2 text-[23px] font-medium text-[#263449]">
            {pendingCount}
          </h2>
        </div>

      </div>

      {/* Transactions Table */}
      <div className="overflow-hidden rounded-xl border border-[#e9edf1] bg-white">

        {/* Card Header */}
        <div className="flex flex-col justify-between gap-4 px-5 py-5 sm:flex-row sm:items-center sm:px-6">

          <div>
            <h2 className="text-[14px] font-medium text-[#344054]">
              Recent Transactions
            </h2>

            <p className="mt-1 text-[11px] text-[#9aa3b2]">
              Your commission payment history.
            </p>
          </div>

          <div className="relative w-full sm:w-[230px]">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a0a8b5]"
            />

            <input
              type="text"
              placeholder="Search transactions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-[#e9edf1] bg-white py-2 pl-9 pr-3 text-[11px] text-slate-700 outline-none placeholder:text-[#a0a8b5] focus:border-blue-400"
            />
          </div>

        </div>

        {/* Filters */}
        <div className="flex gap-5 overflow-x-auto border-t border-[#f0f2f5] px-5 sm:px-6">

          {["All", "Paid", "Pending", "Failed"].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`whitespace-nowrap border-b-2 py-3 text-[11px] transition ${
                filter === item
                  ? "border-blue-600 font-medium text-blue-600"
                  : "border-transparent text-[#929baa] hover:text-slate-700"
              }`}
            >
              {item}
            </button>
          ))}

        </div>

        {/* Table */}
        <div className="w-full overflow-x-auto">

          <table className="w-full min-w-[650px] text-left">

            <thead>
              <tr className="bg-[#f8f9fb]">

                <th className="px-5 py-3.5 text-[9px] font-semibold tracking-wider text-[#9ba4b2] sm:px-6">
                  TRANSACTION
                </th>

                <th className="px-5 py-3.5 text-[9px] font-semibold tracking-wider text-[#9ba4b2]">
                  DATE
                </th>

                <th className="px-5 py-3.5 text-[9px] font-semibold tracking-wider text-[#9ba4b2]">
                  AMOUNT
                </th>

                <th className="px-5 py-3.5 text-[9px] font-semibold tracking-wider text-[#9ba4b2]">
                  STATUS
                </th>

              </tr>
            </thead>

            <tbody className="divide-y divide-[#f0f2f5]">

              {filteredTransactions.map((transaction) => (

                <tr
                  key={transaction.id}
                  className="transition hover:bg-[#fafbfd]"
                >

                  {/* Transaction */}
                  <td className="px-5 py-[17px] sm:px-6">
                    <p className="text-[11px] font-semibold text-[#475467]">
                      {transaction.description}
                    </p>

                    <p className="mt-1 text-[10px] text-[#a0a8b5]">
                      {transaction.id}
                    </p>
                  </td>

                  {/* Date */}
                  <td className="px-5 py-[17px] text-[10px] text-[#7f8998]">
                    {transaction.date}
                  </td>

                  {/* Amount */}
                  <td className="px-5 py-[17px] text-[10px] font-medium text-[#667085]">
                    {formatAmount(transaction.amount)}
                  </td>

                  {/* Status */}
                  <td className="px-5 py-[17px]">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-[9px] font-medium ${statusStyle(transaction.status)}`}
                    >
                      {transaction.status}
                    </span>
                  </td>

                </tr>

              ))}

              {/* Empty State */}
              {filteredTransactions.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="px-5 py-14 text-center"
                  >
                    <div className="flex flex-col items-center">

                      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-50 text-slate-400">
                        <Search size={21} />
                      </div>

                      <p className="text-[12px] font-medium text-[#536174]">
                        No Transactions Yet
                      </p>

                      <p className="mt-1 text-[11px] text-[#9aa3b2]">
                        Your commission payment history will appear here.
                      </p>

                    </div>
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

        {/* Footer */}
        <div className="border-t border-[#edf0f3] px-5 py-4 sm:px-6">
          <p className="text-[10px] text-[#9aa3b2]">
            Showing {filteredTransactions.length} of {transactions.length} transactions
          </p>
        </div>

      </div>

    </div>
  );
};

export default Transactions;