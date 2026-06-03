import type { LucideIcon } from "lucide-react";

export type StatTone = "success" | "danger" | "neutral";

export type DashboardStat = {
  title: string;
  value: string;
  trend?: string;
  trendTone?: StatTone;
  extra?: string;
  icon?: LucideIcon;
};

export type OrderStatusTone = "processing" | "shipped" | "delivered" | "cancelled";

export type OrderStatus = {
  label: string;
  value: number;
  tone: OrderStatusTone;
};

export type RecentOrderStatus = "Processing" | "Shipped" | "Delivered";

export type RecentOrder = {
  orderId: string;
  customer: string;
  items: string;
  total: string;
  status: RecentOrderStatus;
  date: string;
};

export type TopProduct = {
  name: string;
  brand: string;
  scale: string;
  stock: number;
  sold: number;
  revenue: string;
};
