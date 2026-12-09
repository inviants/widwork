import type {
  Order,
  Transaction,
  Service,
  VendorRecord,
} from "../types";

export const vendorStats = [
  {
    title: "Total Services",
    value: "24",
    change: "+12.5%",
    icon: "services",
  },
  {
    title: "Active Orders",
    value: "38",
    change: "+8.2%",
    icon: "orders",
  },
  {
    title: "Completed Orders",
    value: "186",
    change: "+14.8%",
    icon: "completed",
  },
  {
    title: "Total Earnings",
    value: "₹2,45,800",
    change: "+18.2%",
    icon: "earnings",
  },
  {
    title: "Pending Payouts",
    value: "₹18,500",
    change: "Pending",
    icon: "payouts",
  },
  {
    title: "Average Rating",
    value: "4.8/5",
    change: "+0.4",
    icon: "rating",
  },
];

export const earningsData = [
  { month: "Jan", earnings: 12000 },
  { month: "Feb", earnings: 18000 },
  { month: "Mar", earnings: 15000 },
  { month: "Apr", earnings: 25000 },
  { month: "May", earnings: 22000 },
  { month: "Jun", earnings: 32000 },
  { month: "Jul", earnings: 28000 },
  { month: "Aug", earnings: 38000 },
  { month: "Sep", earnings: 34000 },
  { month: "Oct", earnings: 42000 },
  { month: "Nov", earnings: 39000 },
  { month: "Dec", earnings: 48000 },
];

export const ordersChartData = [
  { name: "Completed", value: 186 },
  { name: "Processing", value: 38 },
  { name: "Pending", value: 24 },
  { name: "Cancelled", value: 12 },
];

export const ordersData: Order[] = [
  {
    id: "ORD-1001",
    customer: "Rahul Sharma",
    service: "Interior Design",
    date: "07 Dec 2026",
    amount: "₹12,500",
    status: "Completed",
  },
  {
    id: "ORD-1002",
    customer: "Aman Verma",
    service: "Home Painting",
    date: "06 Dec 2026",
    amount: "₹8,000",
    status: "Processing",
  },
  {
    id: "ORD-1003",
    customer: "Priya Singh",
    service: "Electrical Work",
    date: "05 Dec 2026",
    amount: "₹5,500",
    status: "Pending",
  },
  {
    id: "ORD-1004",
    customer: "Ankit Gupta",
    service: "Plumbing",
    date: "04 Dec 2026",
    amount: "₹3,500",
    status: "Completed",
  },
  {
    id: "ORD-1005",
    customer: "Neha Mishra",
    service: "Modular Kitchen",
    date: "03 Dec 2026",
    amount: "₹25,000",
    status: "Processing",
  },
];

export const transactionsData: Transaction[] = [
  {
    id: "TXN-1001",
    description: "Order Payment - ORD-1001",
    date: "07 Dec 2026",
    amount: "+₹12,500",
    status: "Completed",
    type: "Credit",
  },
  {
    id: "TXN-1002",
    description: "Platform Commission",
    date: "06 Dec 2026",
    amount: "-₹800",
    status: "Completed",
    type: "Debit",
  },
  {
    id: "TXN-1003",
    description: "Order Payment - ORD-1002",
    date: "06 Dec 2026",
    amount: "+₹8,000",
    status: "Pending",
    type: "Credit",
  },
  {
    id: "TXN-1004",
    description: "Bank Payout",
    date: "05 Dec 2026",
    amount: "-₹15,000",
    status: "Completed",
    type: "Debit",
  },
];

export const servicesData: Service[] = [
  {
    id: "SRV-001",
    name: "Interior Design",
    category: "Design",
    price: "₹12,500",
    orders: 42,
    status: "Active",
  },
  {
    id: "SRV-002",
    name: "Home Painting",
    category: "Painting",
    price: "₹8,000",
    orders: 28,
    status: "Active",
  },
  {
    id: "SRV-003",
    name: "Electrical Work",
    category: "Electrical",
    price: "₹5,500",
    orders: 16,
    status: "Under Review",
  },
  {
    id: "SRV-004",
    name: "Plumbing",
    category: "Maintenance",
    price: "₹3,500",
    orders: 35,
    status: "Active",
  },
];

export const customersData: VendorRecord[] = [
  {
    id: "CUS-001",
    name: "Rahul Sharma",
    detail: "rahul@example.com",
    date: "07 Dec 2026",
    status: "Active",
  },
  {
    id: "CUS-002",
    name: "Aman Verma",
    detail: "aman@example.com",
    date: "06 Dec 2026",
    status: "Active",
  },
  {
    id: "CUS-003",
    name: "Priya Singh",
    detail: "priya@example.com",
    date: "05 Dec 2026",
    status: "Active",
  },
];

export const payoutsData: VendorRecord[] = [
  {
    id: "PAY-001",
    name: "Bank Transfer",
    detail: "HDFC Bank",
    date: "07 Dec 2026",
    amount: "₹15,000",
    status: "Completed",
  },
  {
    id: "PAY-002",
    name: "Bank Transfer",
    detail: "HDFC Bank",
    date: "06 Dec 2026",
    amount: "₹18,500",
    status: "Pending",
  },
];

export const reviewsData: VendorRecord[] = [
  {
    id: "REV-001",
    name: "Rahul Sharma",
    detail: "Excellent service and professional work.",
    date: "07 Dec 2026",
    status: "Verified",
  },
  {
    id: "REV-002",
    name: "Aman Verma",
    detail: "Very good experience.",
    date: "06 Dec 2026",
    status: "Verified",
  },
];