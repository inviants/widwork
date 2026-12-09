export const usersData = [
  {
    id: "USR001",
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    phone: "+91 9876543210",
    joined: "12 Nov 2026",
    status: "Active",
  },
  {
    id: "USR002",
    name: "Amit Verma",
    email: "amit@gmail.com",
    phone: "+91 9876543211",
    joined: "15 Nov 2026",
    status: "Pending",
  },
];

export const partnersData = [
  {
    id: "PTR001",
    name: "Ankit Singh",
    email: "ankit@gmail.com",
    projects: 12,
    earnings: "₹45,000",
    status: "Active",
  },
];

export const vendorsData = [
  {
    id: "VND001",
    name: "Sharma Interiors",
    email: "sharma@gmail.com",
    category: "Interior Design",
    orders: 25,
    status: "Verified",
  },
];

export const leadsData = [
  {
    id: "LED001",
    name: "Priya Gupta",
    email: "priya@gmail.com",
    service: "Web Development",
    assignedTo: "Ankit Singh",
    status: "Pending",
  },
];

export const projectsData = [
  {
    id: "PRJ001",
    name: "E-Commerce Website",
    client: "ABC Company",
    partner: "Ankit Singh",
    budget: "₹75,000",
    status: "In Progress",
  },
];

export const tasksData = [
  {
    id: "TSK001",
    title: "Review new registrations",
    assignedTo: "Admin",
    priority: "High",
    dueDate: "10 Dec 2026",
    status: "Pending",
  },
];

export const transactionsData = [
  {
    id: "TXN001",
    user: "Rahul Sharma",
    type: "Payment",
    amount: "₹5,000",
    date: "07 Dec 2026",
    status: "Completed",
  },
];

export const paymentsData = [
  {
    id: "PAY001",
    recipient: "Ankit Singh",
    method: "UPI",
    amount: "₹12,000",
    date: "07 Dec 2026",
    status: "Pending",
  },
];

export const commissionsData = [
  {
    id: "COM001",
    partner: "Ankit Singh",
    project: "E-Commerce Website",
    projectValue: "₹75,000",
    rate: "10%",
    commission: "₹7,500",
    status: "Pending",
  },
];

export const kycData = [
  {
    id: "KYC001",
    name: "Rahul Sharma",
    type: "User",
    document: "Aadhaar",
    submitted: "06 Dec 2026",
    status: "Under Review",
  },
];

export const supportData = [
  {
    id: "TKT001",
    subject: "Payment issue",
    user: "Rahul Sharma",
    priority: "High",
    created: "07 Dec 2026",
    status: "Open",
  },
];

export const activityLogsData = [
  {
    id: "LOG001",
    user: "Admin",
    action: "Updated user profile",
    module: "Users",
    ip: "192.168.1.10",
    time: "07 Dec 2026, 10:30 AM",
  },
];

export const revenueData = [
  { month: "Jan", revenue: 25000 },
  { month: "Feb", revenue: 32000 },
  { month: "Mar", revenue: 28000 },
  { month: "Apr", revenue: 45000 },
  { month: "May", revenue: 52000 },
  { month: "Jun", revenue: 48000 },
  { month: "Jul", revenue: 65000 },
  { month: "Aug", revenue: 58000 },
  { month: "Sep", revenue: 72000 },
  { month: "Oct", revenue: 68000 },
  { month: "Nov", revenue: 85000 },
  { month: "Dec", revenue: 95000 },
];

export const activities = [
  {
    id: 1,
    user: "Rahul Sharma",
    action: "registered a new account",
    time: "2 minutes ago",
    type: "user",
  },
  {
    id: 2,
    user: "Ankit Singh",
    action: "completed a project",
    time: "15 minutes ago",
    type: "project",
  },
  {
    id: 3,
    user: "Sharma Interiors",
    action: "submitted KYC documents",
    time: "30 minutes ago",
    type: "kyc",
  },
  {
    id: 4,
    user: "Priya Gupta",
    action: "created a new support ticket",
    time: "1 hour ago",
    type: "support",
  },
  {
    id: 5,
    user: "Amit Verma",
    action: "made a payment",
    time: "2 hours ago",
    type: "payment",
  },
];