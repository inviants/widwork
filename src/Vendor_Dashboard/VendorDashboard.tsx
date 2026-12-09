import { Routes, Route, Navigate } from "react-router-dom";

import VendorLayout from "./VendorLayout";

import Dashboard from "./pages/Dashboard";
import MyServices from "./pages/MyServices";
import AddService from "./pages/AddService";
import Orders from "./pages/Orders";
import OrderDetails from "./pages/OrderDetails";
import Customers from "./pages/Customers";
import Earnings from "./pages/Earnings";
import Payouts from "./pages/Payouts";
import Transactions from "./pages/Transactions";
import Invoices from "./pages/Invoices";
import Analytics from "./pages/Analytics";
import Reviews from "./pages/Reviews";
import BusinessProfile from "./pages/BusinessProfile";
import KYC from "./pages/KYC";
import BankDetails from "./pages/BankDetails";
import Notifications from "./pages/Notifications";
import Support from "./pages/Support";
import Settings from "./pages/Settings";

export default function VendorDashboard() {
  return (
    <Routes>
      <Route element={<VendorLayout />}>
        <Route index element={<Navigate to="overview" replace />} />

        <Route path="overview" element={<Dashboard />} />

        <Route path="services" element={<MyServices />} />
        <Route path="add-service" element={<AddService />} />

        <Route path="orders" element={<Orders />} />
        <Route path="orders/:id" element={<OrderDetails />} />

        <Route path="customers" element={<Customers />} />

        <Route path="earnings" element={<Earnings />} />
        <Route path="payouts" element={<Payouts />} />
        <Route path="transactions" element={<Transactions />} />
        <Route path="invoices" element={<Invoices />} />

        <Route path="analytics" element={<Analytics />} />
        <Route path="reviews" element={<Reviews />} />

        <Route path="business-profile" element={<BusinessProfile />} />
        <Route path="kyc" element={<KYC />} />
        <Route path="bank-details" element={<BankDetails />} />

        <Route path="notifications" element={<Notifications />} />
        <Route path="support" element={<Support />} />
        <Route path="settings" element={<Settings />} />

        <Route path="*" element={<Navigate to="overview" replace />} />
      </Route>
    </Routes>
  );
}