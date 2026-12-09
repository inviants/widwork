import { useState } from "react";
import {
  ListTodo,
  Clock3,
  CheckCircle2,
  CalendarDays,
  Search,
  Download,
  ArrowUpRight,
  Circle,
} from "lucide-react";

const tasks = [
  {
    id: "TSK-1001",
    title: "Contact potential client",
    description: "Discuss project requirements with the client.",
    project: "Website Development",
    dueDate: "08 Dec 2026",
    priority: "High",
    status: "In Progress",
    progress: 65,
  },
  {
    id: "TSK-1002",
    title: "Submit project proposal",
    description: "Prepare and share the final project proposal.",
    project: "E-commerce Platform",
    dueDate: "09 Dec 2026",
    priority: "High",
    status: "Pending",
    progress: 0,
  },
  {
    id: "TSK-1003",
    title: "Follow up with new lead",
    description: "Schedule a follow-up call regarding the inquiry.",
    project: "Lead Generation",
    dueDate: "10 Dec 2026",
    priority: "Medium",
    status: "In Progress",
    progress: 40,
  },
  {
    id: "TSK-1004",
    title: "Collect client feedback",
    description: "Get feedback on the recently delivered project.",
    project: "Brand Identity",
    dueDate: "06 Dec 2026",
    priority: "Medium",
    status: "Completed",
    progress: 100,
  },
  {
    id: "TSK-1005",
    title: "Update project documentation",
    description: "Update project notes and documentation.",
    project: "Mobile Application",
    dueDate: "12 Dec 2026",
    priority: "Low",
    status: "Pending",
    progress: 0,
  },
];

const MyTasks = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const totalTasks = tasks.length;

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const inProgress = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

//   const pending = tasks.filter(
//     (task) => task.status === "Pending"
//   ).length;

  const completionRate = Math.round(
    (completed / totalTasks) * 100
  );

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.project.toLowerCase().includes(search.toLowerCase()) ||
      task.id.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || task.status === filter;

    return matchesSearch && matchesFilter;
  });

  const summaryCards = [
    {
      title: "Total Tasks",
      value: totalTasks,
      icon: ListTodo,
      description: "All assigned tasks",
    },
    {
      title: "In Progress",
      value: inProgress,
      icon: Clock3,
      description: "Currently working",
    },
    {
      title: "Completed Tasks",
      value: completed,
      icon: CheckCircle2,
      description: "Successfully completed",
    },
  ];

  const statusStyle = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-emerald-50 text-emerald-700";
      case "In Progress":
        return "bg-blue-50 text-blue-700";
      default:
        return "bg-amber-50 text-amber-700";
    }
  };

  const priorityStyle = (priority: string) => {
    switch (priority) {
      case "High":
        return "text-red-600";
      case "Medium":
        return "text-amber-600";
      default:
        return "text-slate-500";
    }
  };

  return (
    <div className="w-full min-w-0 space-y-5 pb-8 font-sans text-slate-800">

      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <h1 className="text-[24px] font-medium tracking-tight text-slate-900">
            My Tasks
          </h1>

          <p className="mt-1 text-[13px] text-slate-400">
            Manage your assigned tasks and track your progress.
          </p>
        </div>

        <button
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-[13px] font-medium text-slate-600 transition hover:bg-slate-50"
        >
          <Download size={16} />
          Download Report
        </button>

      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

        {summaryCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-xl border border-slate-200/80 bg-white p-5 transition hover:border-slate-300"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <Icon size={20} strokeWidth={1.8} />
              </div>

              <p className="text-[12px] font-normal text-slate-400">
                {card.title}
              </p>

              <h2 className="mt-2 text-[26px] font-medium tracking-tight text-slate-900">
                {card.value}
              </h2>

              <p className="mt-1 text-[11px] text-slate-400">
                {card.description}
              </p>
            </div>
          );
        })}

      </div>

      {/* Task Progress */}
      <div className="rounded-xl border border-slate-200/80 bg-white p-5 sm:p-6">

        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

          <div>
            <h2 className="text-[15px] font-medium text-slate-800">
              Task Overview
            </h2>

            <p className="mt-1 text-[12px] text-slate-400">
              Your overall task completion progress.
            </p>
          </div>

          <span className="text-[22px] font-medium text-blue-600">
            {completionRate}%
          </span>

        </div>

        <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-blue-600 transition-all duration-500"
            style={{ width: `${completionRate}%` }}
          />
        </div>

        <div className="mt-3 flex justify-between text-[11px] text-slate-400">
          <span>{completed} of {totalTasks} tasks completed</span>
          <span>{totalTasks - completed} remaining</span>
        </div>

      </div>

      {/* Tasks Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white">

        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:px-6">

          <div>
            <h2 className="text-[15px] font-medium text-slate-800">
              Assigned Tasks
            </h2>

            <p className="mt-1 text-[12px] text-slate-400">
              View and manage all your assigned tasks.
            </p>
          </div>

          <div className="relative w-full sm:max-w-[250px]">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-[12px] text-slate-700 outline-none placeholder:text-slate-400 focus:border-blue-400"
            />
          </div>

        </div>

        {/* Filters */}
        <div className="flex gap-5 overflow-x-auto border-b border-slate-100 px-5 sm:px-6">

          {["All", "Pending", "In Progress", "Completed"].map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`whitespace-nowrap border-b-2 py-3 text-[12px] transition ${
                filter === item
                  ? "border-blue-600 font-medium text-blue-600"
                  : "border-transparent text-slate-400 hover:text-slate-700"
              }`}
            >
              {item}
              {item === "All" && (
                <span className="ml-1.5 text-[10px]">
                  ({totalTasks})
                </span>
              )}
            </button>
          ))}

        </div>

        {/* Table */}
        <div className="w-full overflow-x-auto">

          <table className="w-full min-w-[850px] text-left">

            <thead>
              <tr className="bg-slate-50/70">

                {[
                  "TASK",
                  "PROJECT",
                  "DUE DATE",
                  "PRIORITY",
                  "PROGRESS",
                  "STATUS",
                  "",
                ].map((heading, index) => (
                  <th
                    key={index}
                    className="px-5 py-4 text-[10px] font-semibold tracking-wider text-slate-400 sm:px-6"
                  >
                    {heading}
                  </th>
                ))}

              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">

              {filteredTasks.map((task) => (

                <tr
                  key={task.id}
                  className="transition hover:bg-slate-50/60"
                >

                  {/* Task */}
                  <td className="px-5 py-4 sm:px-6">
                    <div className="flex items-start gap-3">

                      {task.status === "Completed" ? (
                        <CheckCircle2
                          size={17}
                          className="mt-0.5 shrink-0 text-emerald-500"
                        />
                      ) : (
                        <Circle
                          size={17}
                          className="mt-0.5 shrink-0 text-slate-300"
                        />
                      )}

                      <div>
                        <p className="text-[12px] font-medium text-slate-800">
                          {task.title}
                        </p>

                        <p className="mt-1 text-[10px] text-slate-400">
                          {task.id}
                        </p>
                      </div>

                    </div>
                  </td>

                  {/* Project */}
                  <td className="px-5 py-4 text-[12px] text-slate-500 sm:px-6">
                    {task.project}
                  </td>

                  {/* Due Date */}
                  <td className="px-5 py-4 sm:px-6">
                    <div className="flex items-center gap-2 text-[11px] text-slate-500">
                      <CalendarDays size={14} className="text-slate-400" />
                      {task.dueDate}
                    </div>
                  </td>

                  {/* Priority */}
                  <td className="px-5 py-4 sm:px-6">
                    <span className={`text-[11px] font-medium ${priorityStyle(task.priority)}`}>
                      {task.priority}
                    </span>
                  </td>

                  {/* Progress */}
                  <td className="px-5 py-4 sm:px-6">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-blue-600"
                          style={{ width: `${task.progress}%` }}
                        />
                      </div>

                      <span className="text-[10px] text-slate-500">
                        {task.progress}%
                      </span>
                    </div>
                  </td>

                  {/* Status */}
                  <td className="px-5 py-4 sm:px-6">
                    <span className={`inline-flex rounded-md px-2.5 py-1 text-[10px] font-medium ${statusStyle(task.status)}`}>
                      {task.status}
                    </span>
                  </td>

                  {/* Action */}
                  <td className="px-5 py-4 sm:px-6">
                    <button
                      title="View task"
                      className="rounded-md p-1.5 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
                    >
                      <ArrowUpRight size={16} />
                    </button>
                  </td>

                </tr>

              ))}

              {filteredTasks.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-16 text-center">
                    <ListTodo
                      size={25}
                      className="mx-auto mb-3 text-slate-300"
                    />

                    <p className="text-[13px] font-medium text-slate-600">
                      No tasks found
                    </p>

                    <p className="mt-1 text-[11px] text-slate-400">
                      Try another search or filter.
                    </p>
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

        {/* Footer */}
        <div className="border-t border-slate-100 px-5 py-4 sm:px-6">
          <p className="text-[11px] text-slate-400">
            Showing {filteredTasks.length} of {totalTasks} tasks
          </p>
        </div>

      </div>

    </div>
  );
};

export default MyTasks;