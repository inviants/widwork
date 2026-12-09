import { Wallet, TrendingUp, Clock, Download } from "lucide-react";
import EarningsChart from "../components/EarningsChart";
import { transactions } from "../data/mockData";

const Earnings = () => {

  return (
    <div className="wd-page">

      <div className="wd-page-header">
        <div>
          <h1>My Earnings</h1>
          <p>Track your commission and payment history.</p>
        </div>

        <button className="wd-secondary-btn">
          <Download size={17} /> Download Statement
        </button>
      </div>

      <div className="wd-stats-grid">

        {[
          { title: "Total Earnings", value: "₹45,000", icon: Wallet },
          { title: "Paid Amount", value: "₹32,000", icon: TrendingUp },
          { title: "Pending Amount", value: "₹13,000", icon: Clock },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div className="wd-stat-card" key={item.title}>
              <div className="wd-stat-icon"><Icon size={21} /></div>
              <p>{item.title}</p>
              <h2>{item.value}</h2>
            </div>
          );
        })}

      </div>

      <EarningsChart />

      <div className="wd-table-card">
        <div className="wd-card-heading">
          <div>
            <h3>Recent Transactions</h3>
            <p>Your commission payment history.</p>
          </div>
        </div>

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
              {transactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td>
                    <div className="wd-lead-name">
                      <strong>{transaction.description}</strong>
                      <span>{transaction.id}</span>
                    </div>
                  </td>
                  <td>{transaction.date}</td>
                  <td>₹{transaction.amount.toLocaleString("en-IN")}</td>
                  <td>
                    <span className={`wd-status ${transaction.status.toLowerCase()}`}>
                      {transaction.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
};

export default Earnings;