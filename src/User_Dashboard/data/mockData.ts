import type { Stat, Lead, Project, Transaction } from "../types";

export const stats: Stat[] = [
  {
    title: "Total Leads",
    value: "124",
    change: "+12.5%",
    icon: "Target",
    positive: true,
  },
  {
    title: "Active Projects",
    value: "08",
    change: "+8.2%",
    icon: "Briefcase",
    positive: true,
  },
  {
    title: "Total Earnings",
    value: "₹45,000",
    change: "+18.4%",
    icon: "Wallet",
    positive: true,
  },
  {
    title: "Pending Payments",
    value: "₹13,000",
    change: "-5.2%",
    icon: "Clock",
    positive: false,
  },
];

export const leads: Lead[] = [
  {
    id: "WD-1001",
    client: "ABC Technologies",
    category: "IT Infrastructure",
    date: "07 Dec 2026",
    amount: 50000,
    status: "Contacted",
  },
  {
    id: "WD-1002",
    client: "Rahul Sharma",
    category: "Website Development",
    date: "06 Dec 2026",
    amount: 30000,
    status: "Interested",
  },
  {
    id: "WD-1003",
    client: "XYZ Enterprises",
    category: "CCTV Installation",
    date: "05 Dec 2026",
    amount: 75000,
    status: "Converted",
  },
  {
    id: "WD-1004",
    client: "Modern Solutions",
    category: "Networking",
    date: "04 Dec 2026",
    amount: 40000,
    status: "Follow Up",
  },
  {
    id: "WD-1005",
    client: "Aarav Industries",
    category: "Digital Marketing",
    date: "03 Dec 2026",
    amount: 25000,
    status: "New",
  },
];

export const projects: Project[] = [
  {
    id: "PR-1001",
    name: "Office CCTV Installation",
    client: "ABC Technologies",
    category: "CCTV",
    budget: 50000,
    deadline: "15 Dec 2026",
    status: "In Progress",
  },
  {
    id: "PR-1002",
    name: "Business Website",
    client: "Rahul Sharma",
    category: "Web Development",
    budget: 30000,
    deadline: "20 Dec 2026",
    status: "Pending",
  },
  {
    id: "PR-1003",
    name: "Network Setup",
    client: "XYZ Enterprises",
    category: "Networking",
    budget: 40000,
    deadline: "12 Dec 2026",
    status: "Completed",
  },
];

export const transactions: Transaction[] = [
  {
    id: "TXN-1001",
    description: "CCTV Installation Commission",
    date: "06 Dec 2026",
    amount: 5000,
    status: "Paid",
  },
  {
    id: "TXN-1002",
    description: "Website Development Commission",
    date: "05 Dec 2026",
    amount: 3000,
    status: "Pending",
  },
  {
    id: "TXN-1003",
    description: "Networking Commission",
    date: "02 Dec 2026",
    amount: 4000,
    status: "Paid",
  },
];

export const earningsData = [
  { month: "Jan", earnings: 4000 },
  { month: "Feb", earnings: 6500 },
  { month: "Mar", earnings: 5000 },
  { month: "Apr", earnings: 8500 },
  { month: "May", earnings: 7000 },
  { month: "Jun", earnings: 11000 },
  { month: "Jul", earnings: 9500 },
  { month: "Aug", earnings: 13000 },
  { month: "Sep", earnings: 10500 },
  { month: "Oct", earnings: 15000 },
  { month: "Nov", earnings: 12500 },
  { month: "Dec", earnings: 18000 },
];

export const leadsChartData = [
  { month: "Jan", leads: 12 },
  { month: "Feb", leads: 18 },
  { month: "Mar", leads: 15 },
  { month: "Apr", leads: 25 },
  { month: "May", leads: 20 },
  { month: "Jun", leads: 32 },
];