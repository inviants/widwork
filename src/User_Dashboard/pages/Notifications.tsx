import { useState } from "react";
import {
  Bell,
  CheckCheck,
  Briefcase,
  Wallet,
  Users,
  Clock,
  Info,
  Check,
  Settings,
} from "lucide-react";

// Notification Type
type Notification = {
  id: string;
  title: string;
  message: string;
  type: "lead" | "project" | "payment" | "system";
  date: string;
  read: boolean;
};

const Notifications = () => {
  const [filter, setFilter] = useState("All");

  // Actual notifications will come from backend
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Filter Notifications
  const filteredNotifications = notifications.filter((notification) => {
    if (filter === "Unread") return !notification.read;
    if (filter === "Read") return notification.read;
    return true;
  });

  // Unread Count
  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  // Mark Single Notification as Read
  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  // Mark All as Read
  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  // Notification Icons
  const getNotificationIcon = (type: Notification["type"]) => {
    switch (type) {
      case "lead":
        return <Users size={19} />;

      case "project":
        return <Briefcase size={19} />;

      case "payment":
        return <Wallet size={19} />;

      default:
        return <Info size={19} />;
    }
  };

  // Notification Icon Colors
  const getIconStyle = (type: Notification["type"]) => {
    switch (type) {
      case "lead":
        return "bg-blue-50 text-blue-600";

      case "project":
        return "bg-purple-50 text-purple-600";

      case "payment":
        return "bg-emerald-50 text-emerald-600";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="w-full space-y-6 pb-8 font-sans text-slate-800">

      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <h1 className="text-[24px] font-medium tracking-tight text-slate-900">
            Notifications
          </h1>

          <p className="mt-1 text-[13px] text-slate-400">
            Stay updated with your leads, projects and payments.
          </p>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-[12px] font-medium text-slate-600 transition hover:bg-slate-50"
        >
          <Settings size={15} />
          Notification Settings
        </button>

      </div>

      {/* Notification Summary */}
      <div className="rounded-xl border border-slate-200/80 bg-white p-5">

        <div className="flex items-center justify-between gap-4">

          <div className="flex items-center gap-4">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Bell size={23} />
            </div>

            <div>
              <h2 className="text-[15px] font-medium text-slate-800">
                Your Notifications
              </h2>

              <p className="mt-1 text-[12px] text-slate-400">
                {unreadCount > 0
                  ? `${unreadCount} unread notifications`
                  : "You're all caught up."}
              </p>
            </div>

          </div>

          {unreadCount > 0 && (
            <button
              type="button"
              onClick={markAllAsRead}
              className="hidden items-center gap-2 text-[12px] font-medium text-blue-600 transition hover:text-blue-700 sm:flex"
            >
              <CheckCheck size={16} />
              Mark all as read
            </button>
          )}

        </div>

      </div>

      {/* Notification List Card */}
      <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white">

        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:px-6">

          <div>
            <h2 className="text-[15px] font-medium text-slate-800">
              Recent Notifications
            </h2>

            <p className="mt-1 text-[12px] text-slate-400">
              All your important updates in one place.
            </p>
          </div>

          {unreadCount > 0 && (
            <button
              type="button"
              onClick={markAllAsRead}
              className="flex items-center gap-2 text-[12px] font-medium text-blue-600 sm:hidden"
            >
              <CheckCheck size={15} />
              Mark all as read
            </button>
          )}

        </div>

        {/* Filters */}
        <div className="flex gap-6 overflow-x-auto border-b border-slate-100 px-5 sm:px-6">

          {["All", "Unread", "Read"].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`whitespace-nowrap border-b-2 py-3 text-[12px] transition ${
                filter === item
                  ? "border-blue-600 font-medium text-blue-600"
                  : "border-transparent text-slate-400 hover:text-slate-700"
              }`}
            >
              {item}

              {item === "Unread" && unreadCount > 0 && (
                <span className="ml-2 rounded-full bg-blue-50 px-2 py-0.5 text-[10px] text-blue-600">
                  {unreadCount}
                </span>
              )}
            </button>
          ))}

        </div>

        {/* Notification Items */}
        <div className="divide-y divide-slate-100">

          {filteredNotifications.length > 0 ? (

            filteredNotifications.map((notification) => (

              <div
                key={notification.id}
                className={`flex items-start gap-4 px-5 py-5 transition hover:bg-slate-50/60 sm:px-6 ${
                  !notification.read ? "bg-blue-50/20" : ""
                }`}
              >

                {/* Icon */}
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${getIconStyle(
                    notification.type
                  )}`}
                >
                  {getNotificationIcon(notification.type)}
                </div>

                {/* Content */}
                <div className="min-w-0 flex-1">

                  <div className="flex flex-wrap items-center gap-2">

                    <h3 className="text-[13px] font-medium text-slate-800">
                      {notification.title}
                    </h3>

                    {!notification.read && (
                      <span className="h-2 w-2 rounded-full bg-blue-600" />
                    )}

                  </div>

                  <p className="mt-1.5 text-[12px] leading-6 text-slate-500">
                    {notification.message}
                  </p>

                  <div className="mt-3 flex items-center gap-2 text-[11px] text-slate-400">
                    <Clock size={13} />
                    {notification.date}
                  </div>

                </div>

                {/* Action */}
                {!notification.read && (
                  <button
                    type="button"
                    title="Mark as read"
                    onClick={() => markAsRead(notification.id)}
                    className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
                  >
                    <Check size={17} />
                  </button>
                )}

              </div>

            ))

          ) : (

            /* Empty State */
            <div className="flex flex-col items-center justify-center px-6 py-20 text-center">

              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-50 text-slate-400">
                <Bell size={28} strokeWidth={1.5} />
              </div>

              <h3 className="mt-5 text-[15px] font-medium text-slate-800">
                {filter === "Unread"
                  ? "No Unread Notifications"
                  : filter === "Read"
                  ? "No Read Notifications"
                  : "You're All Caught Up"}
              </h3>

              <p className="mt-2 max-w-sm text-[12px] leading-6 text-slate-400">
                {filter === "Unread"
                  ? "You don't have any unread notifications right now."
                  : filter === "Read"
                  ? "Your read notifications will appear here."
                  : "When you receive updates about leads, projects, payments or your account, they'll appear here."}
              </p>

            </div>

          )}

        </div>

        {/* Footer */}
        <div className="border-t border-slate-100 px-5 py-4 sm:px-6">
          <p className="text-[11px] text-slate-400">
            Showing {filteredNotifications.length} notifications
          </p>
        </div>

      </div>

    </div>
  );
};

export default Notifications;