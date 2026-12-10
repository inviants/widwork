import {
  Wallet,
  TrendingUp,
  Clock,
  Download,
} from "lucide-react";

import EarningsChart from "../components/EarningsChart";

// Transaction Type
type Transaction = {
  id: string;
  description: string;
  date: string;
  amount: number;
  status: "Paid" | "Pending" | "Failed";
};

const Earnings = () => {

  // No fake transactions
  // Actual transactions will come from backend
  const transactions: Transaction[] = [];

  // Earnings Statistics
  const totalEarnings = 0;
  const paidAmount = 0;
  const pendingAmount = 0;

  // Statistics Cards
  const stats = [
    {
      title: "Total Earnings",
      value: totalEarnings,
      icon: Wallet,
    },
    {
      title: "Paid Amount",
      value: paidAmount,
      icon: TrendingUp,
    },
    {
      title: "Pending Amount",
      value: pendingAmount,
      icon: Clock,
    },
  ];

  return (
    <div className="wd-page">

      {/* Page Header */}
      <div className="wd-page-header">
        <div>
          <h1>My Earnings</h1>
          <p>Track your commission and payment history.</p>
        </div>

        <button
          type="button"
          className="wd-secondary-btn"
        >
          <Download size={17} />
          Download Statement
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="wd-stats-grid">

        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div className="wd-stat-card" key={item.title}>

              <div className="wd-stat-icon">
                <Icon size={21} />
              </div>

              <p>{item.title}</p>

              <h2>
                ₹{item.value.toLocaleString("en-IN")}
              </h2>

            </div>
          );
        })}

      </div>

      {/* Earnings Chart */}
      <EarningsChart />

      {/* Recent Transactions */}
      <div className="wd-table-card">

        {/* Table Heading */}
        <div className="wd-card-heading">
          <div>
            <h3>Recent Transactions</h3>
            <p>Your commission payment history.</p>
          </div>
        </div>

        {/* Transactions Table */}
        <div className="wd-table-wrapper">

          <table className="wd-table">

            <thead>
              <tr>
                <th>TRANSACTION</th>
                <th>DATE</th>
                <th>AMOUNT</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>

              {transactions.length > 0 ? (

                transactions.map((transaction) => (
                  <tr key={transaction.id}>

                    {/* Transaction */}
                    <td>
                      <div className="wd-lead-name">
                        <strong>
                          {transaction.description}
                        </strong>

                        <span>
                          {transaction.id}
                        </span>
                      </div>
                    </td>

                    {/* Date */}
                    <td>
                      {transaction.date}
                    </td>

                    {/* Amount */}
                    <td>
                      ₹{transaction.amount.toLocaleString("en-IN")}
                    </td>

                    {/* Status */}
                    <td>
                      <span
                        className={`wd-status ${transaction.status.toLowerCase()}`}
                      >
                        {transaction.status}
                      </span>
                    </td>

                  </tr>
                ))

              ) : (

                /* Empty State */
                <tr>
                  <td colSpan={4}>

                    <div className="flex flex-col items-center justify-center py-12 text-center">

                      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-50 text-gray-400">
                        <Wallet size={23} />
                      </div>

                      <h4 className="text-sm font-medium text-gray-700">
                        No Transactions Yet
                      </h4>

                      <p className="mt-1 max-w-sm text-xs text-gray-400">
                        Your commission transactions will appear here
                        whenever a payment is initiated.
                      </p>

                    </div>

                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default Earnings;