export interface AdminStat {
  title: string;
  value: string;
  change: string;
  positive?: boolean;
  icon: string;
}

export interface RecordItem {
  id: string;
  name: string;
  detail: string;
  date: string;
  amount?: string;
  status: string;
}