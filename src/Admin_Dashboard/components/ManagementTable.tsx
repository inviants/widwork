import { useMemo, useState } from "react";
import { Search, Plus, Download, Eye } from "lucide-react";

import type { RecordItem } from "../types";

interface Column {
  key: string;
  label: string;
}

interface Props {
  title: string;
  description: string;
  records?: RecordItem[];
  data?: Record<string, unknown>[];
  columns?: Column[];
  searchKey?: string;
  actionLabel?: string;
  viewLabel?: string;
  onView?: (record: Record<string, unknown>) => void;
}

export default function ManagementTable({
  title,
  description,
  records,
  data,
  columns,
  searchKey = "name",
  actionLabel = "Add New",
  viewLabel = "View Details",
  onView,
}: Props) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const rows: Record<string, unknown>[] = data
    ? data
    : (records ?? []).map((record) => ({
        ...record,
      }));

  const tableColumns: Column[] = columns ?? [
    { key: "id", label: "ID" },
    { key: "name", label: "NAME" },
    { key: "detail", label: "DETAIL" },
    { key: "date", label: "DATE" },
    { key: "amount", label: "AMOUNT" },
    { key: "status", label: "STATUS" },
  ];

  const filteredRecords = useMemo(() => {
    return rows.filter((record) => {
      const searchValue = String(record[searchKey] ?? "");
      const idValue = String(record.id ?? "");

      const matchesSearch =
        searchValue.toLowerCase().includes(search.toLowerCase()) ||
        idValue.toLowerCase().includes(search.toLowerCase());

      const recordStatus = String(record.status ?? "");

      const matchesStatus =
        status === "All" ||
        !record.status ||
        recordStatus === status;

      return matchesSearch && matchesStatus;
    });
  }, [rows, search, status, searchKey]);

  const statuses = [
    ...new Set(
      rows
        .map((record) => String(record.status ?? ""))
        .filter(Boolean)
    ),
  ];

  const statusStyle = (value: string) => {
    if (
      ["ACTIVE", "Active", "Paid", "Verified", "Completed"].includes(value)
    ) {
      return "bg-[#e8f8ef] text-[#16a36a]";
    }

    if (
      ["PENDING", "UNDER_REVIEW", "Pending", "Under Review"].includes(value)
    ) {
      return "bg-[#fff5e8] text-[#d97706]";
    }

    if (
      ["REJECTED", "Rejected", "Inactive"].includes(value)
    ) {
      return "bg-[#fef0f0] text-[#dc2626]";
    }

    return "bg-[#edf4ff] text-[#2563eb]";
  };

  return (
    <div className="space-y-5">

      {/* HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[23px] font-semibold tracking-[-.6px] text-[#172033]">
            {title}
          </h1>

          <p className="mt-1 text-[11px] text-[#8a94a6]">
            {description}
          </p>
        </div>

        <div className="flex gap-2">
          <button className="flex items-center gap-2 rounded-md border border-[#e4e7ec] bg-white px-3 py-2.5 text-[11px] font-semibold text-[#344054]">
            <Download size={14} />
            Export
          </button>

          {actionLabel && (
            <button className="flex items-center gap-2 rounded-md bg-[#2563eb] px-3 py-2.5 text-[11px] font-semibold text-white">
              <Plus size={14} />
              {actionLabel}
            </button>
          )}
        </div>
      </div>

      {/* TABLE */}
      <section className="overflow-hidden rounded-[10px] border border-[#edf0f4] bg-white">

        {/* TABLE FILTERS */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#edf0f4] p-5">
          <div>
            <h3 className="text-[13px] font-semibold text-[#344054]">
              All Records
            </h3>

            <p className="mt-1 text-[10px] text-[#98a2b3]">
              {filteredRecords.length} records found
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <div className="flex h-[37px] w-full items-center gap-2 rounded-md border border-[#edf0f4] px-3 sm:w-[220px]">
              <Search size={15} className="text-[#98a2b3]" />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search records..."
                className="w-full bg-transparent text-[11px] outline-none"
              />
            </div>

            {statuses.length > 0 && (
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="h-[37px] rounded-md border border-[#edf0f4] bg-white px-3 text-[11px] outline-none"
              >
                <option value="All">All Status</option>

                {statuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>

        {/* TABLE CONTENT */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">

            <thead className="bg-[#f9fafb] text-[9px] font-bold tracking-[.6px] text-[#98a2b3]">
              <tr>
                {tableColumns.map((column) => (
                  <th key={column.key} className="px-5 py-4">
                    {column.label}
                  </th>
                ))}

                {onView && (
                  <th className="px-5 py-4">
                    ACTION
                  </th>
                )}
              </tr>
            </thead>

            <tbody className="divide-y divide-[#f1f3f6]">
              {filteredRecords.map((record, index) => (
                <tr
                  key={String(record.id ?? index)}
                  className="text-[11px] text-[#667085] hover:bg-[#fafbfc]"
                >
                  {tableColumns.map((column) => {
                    const value = record[column.key];

                    return (
                      <td
                        key={column.key}
                        className="px-5 py-4"
                      >
                        {column.key === "status" ? (
                          <span
                            className={`rounded-full px-2.5 py-1 text-[9px] font-semibold ${statusStyle(String(value ?? ""))}`}
                          >
                            {String(value ?? "—")}
                          </span>
                        ) : (
                          String(value ?? "—")
                        )}
                      </td>
                    );
                  })}

                  {onView && (
                    <td className="px-5 py-4">
                      <button
                        onClick={() => onView(record)}
                        className="inline-flex items-center gap-2 rounded-md border border-[#dbeafe] bg-[#eff6ff] px-3 py-2 text-[10px] font-semibold text-[#2563eb] transition hover:bg-[#dbeafe]"
                      >
                        <Eye size={13} />
                        {viewLabel}
                      </button>
                    </td>
                  )}
                </tr>
              ))}

              {filteredRecords.length === 0 && (
                <tr>
                  <td
                    colSpan={tableColumns.length + (onView ? 1 : 0)}
                    className="py-10 text-center text-[11px] text-[#98a2b3]"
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