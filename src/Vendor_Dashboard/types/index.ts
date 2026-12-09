export interface VendorStat {
  title: string;
  value: string;
  change: string;
  icon: string;
}

export interface VendorRecord {
  id: string;
  name: string;
  detail?: string;
  date?: string;
  amount?: string;
  status: string;
}

export interface Order {
  id: string;
  customer: string;
  service: string;
  date: string;
  amount: string;
  status: string;
}

export interface Transaction {
  id: string;
  description: string;
  date: string;
  amount: string;
  status: string;
  type: string;
}

export interface Service {
  id: string;
  name: string;
  category: string;
  price: string;
  orders: number;
  status: string;
}