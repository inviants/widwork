export interface Stat {
  title: string;
  value: string | number;
  change: string;
  icon: string;
  positive: boolean;
}

export interface Lead {
  id: string;
  client: string;
  category: string;
  date: string;
  amount: number;
  status: string;
}

export interface Project {
  id: string;
  name: string;
  client: string;
  category: string;
  budget: number;
  deadline: string;
  status: string;
}

export interface Transaction {
  id: string;
  description: string;
  date: string;
  amount: number;
  status: string;
}