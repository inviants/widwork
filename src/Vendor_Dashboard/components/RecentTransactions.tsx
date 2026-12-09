import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { transactionsData } from "../data/mockData";

export default function RecentTransactions() {
  return (
    <div>
      <div className="mb-5">
        <h3 className="text-sm font-semibold text-[#172033]">
          Recent Transactions
        </h3>
        <p className="mt-1 text-xs text-[#98a2b3]">
          Latest financial activity
        </p>
      </div>

      <div className="space-y-4">
        {transactionsData.slice(0, 4).map((transaction) => (
          <div
            key={transaction.id}
            className="flex items-center justify-between gap-3 border-b border-[#edf0f4] pb-4 last:border-0"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${
                  transaction.type === "Credit"
                    ? "bg-green-50 text-green-600"
                    : "bg-red-50 text-red-500"
                }`}
              >
                {transaction.type === "Credit" ? (
                  <ArrowDownLeft size={17} />
                ) : (
                  <ArrowUpRight size={17} />
                )}
              </div>

              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-[#344054]">
                  {transaction.description}
                </p>
                <p className="mt-1 text-[10px] text-[#98a2b3]">
                  {transaction.date}
                </p>
              </div>
            </div>

            <span
              className={`whitespace-nowrap text-xs font-bold ${
                transaction.type === "Credit"
                  ? "text-green-600"
                  : "text-red-500"
              }`}
            >
              {transaction.amount}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}