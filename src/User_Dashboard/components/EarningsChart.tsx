const EarningsChart = () => {
  return (
    <div className="wd-chart-card">

      <div className="wd-card-heading">
        <div>
          <h3>Earnings Overview</h3>
          <p>Stay updated on your earnings</p>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center text-center py-12 px-6">

        <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center mb-5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#2563EB"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M3 10h18" />
            <path d="M7 15h3" />
          </svg>
        </div>

        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Earnings Updates
        </h3>

        <p className="text-sm text-gray-500 leading-6 max-w-sm">
          You'll receive an update whenever a transaction is initiated.
          Stay tuned to track your earnings and payment progress.
        </p>

        <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-xs font-medium">
          <span className="w-2 h-2 rounded-full bg-blue-500"></span>
          Transaction notifications enabled
        </div>

      </div>

    </div>
  );
};

export default EarningsChart;