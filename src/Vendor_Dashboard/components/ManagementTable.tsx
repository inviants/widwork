import { useMemo, useState } from "react";
import { Search, Download } from "lucide-react";

interface Column {
  key: string;
  label: string;
}

interface Props<T extends object> {
  title: string;
  description: string;
  data: T[];
  columns: Column[];
  searchKey?: string;
}

export default function ManagementTable<T extends object>({
  title,
  description,
  data,
  columns,
  searchKey = "name",
}: Props<T>) {
  const [search, setSearch] = useState("");

  const filteredData = useMemo(() => {
    return data.filter((item) => {
      const record = item as Record<string, unknown>;

      const value = String(
        record[searchKey] ?? record.name ?? record.id ?? ""
      );

      return value.toLowerCase().includes(search.toLowerCase());
    });
  }, [data, search, searchKey]);

  const statusStyle = (status: string) => {
    if (["Completed", "Active", "Verified", "Paid"].includes(status)) {
      return "bg-green-50 text-green-600";
    }

    if (["Pending", "Processing", "Under Review"].includes(status)) {
      return "bg-orange-50 text-orange-600";
    }

    if (["Rejected", "Cancelled", "Inactive"].includes(status)) {
      return "bg-red-50 text-red-600";
    }

    return "bg-blue-50 text-blue-600";
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[23px] font-semibold text-[#172033]">
            {title}
          </h1>
          <p className="mt-1 text-[11px] text-[#8a94a6]">
            {description}
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-md border border-[#e4e7ec] bg-white px-3 py-2.5 text-[11px] font-semibold text-[#344054]">
          <Download size={14} />
          Export
        </button>
      </div>

      <section className="overflow-hidden rounded-xl border border-[#edf0f4] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#edf0f4] p-5">
          <div>
            <h3 className="text-[13px] font-semibold text-[#344054]">
              All Records
            </h3>
            <p className="mt-1 text-[10px] text-[#98a2b3]">
              {filteredData.length} records found
            </p>
          </div>

          <div className="flex h-[37px] w-full items-center gap-2 rounded-md border border-[#edf0f4] px-3 sm:w-[220px]">
            <Search size={15} className="text-[#98a2b3]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search records..."
              className="w-full bg-transparent text-[11px] outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead className="bg-[#f9fafb] text-[9px] font-bold tracking-[.6px] text-[#98a2b3]">
              <tr>
                {columns.map((column) => (
                  <th key={column.key} className="px-5 py-4">
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-[#f1f3f6]">
              {filteredData.map((item, index) => {
                const record = item as Record<string, unknown>;

                return (
                  <tr
                    key={String(record.id ?? index)}
                    className="text-[11px] text-[#667085] hover:bg-[#fafbfc]"
                  >
                    {columns.map((column) => {
                      const value = String(record[column.key] ?? "—");

                      return (
                        <td key={column.key} className="px-5 py-4">
                          {column.key === "status" ? (
                            <span
                              className={`rounded-full px-2.5 py-1 text-[9px] font-semibold ${statusStyle(value)}`}
                            >
                              {value}
                            </span>
                          ) : (
                            value
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}

              {filteredData.length === 0 && (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="py-10 text-center text-xs text-[#98a2b3]"
                  >
                    No records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}