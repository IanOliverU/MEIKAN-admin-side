import { CircleDollarSign, PackageCheck, ShoppingBag, UserPlus } from "lucide-react";
import type { DashboardStat, OrderStatus, RecentOrder, TopProduct } from "@/types/admin";

export const dashboardStats: DashboardStat[] = [
  {
    title: "Total revenue",
    value: "₱284,500",
    trend: "+12% vs last month",
    trendTone: "success",
    icon: CircleDollarSign,
  },
  {
    title: "Orders this month",
    value: "47",
    trend: "+8 vs last month",
    trendTone: "success",
    icon: ShoppingBag,
  },
  {
    title: "Active products",
    value: "36",
    extra: "4 pre-order · 3 low stock",
    trendTone: "neutral",
    icon: PackageCheck,
  },
  {
    title: "New customers",
    value: "18",
    trend: "-2 vs last month",
    trendTone: "danger",
    icon: UserPlus,
  },
];

export const orderStatusBreakdown: OrderStatus[] = [
  { label: "Processing", value: 8, tone: "processing" },
  { label: "Shipped", value: 12, tone: "shipped" },
  { label: "Delivered", value: 27, tone: "delivered" },
  { label: "Cancelled", value: 0, tone: "cancelled" },
];

export const recentOrders: RecentOrder[] = [
  {
    orderId: "MKN-65527",
    customer: "Juan dela Cruz",
    items: "3 items",
    total: "₱39,650",
    status: "Processing",
    date: "Jun 3",
  },
  {
    orderId: "MKN-65520",
    customer: "Maria Santos",
    items: "1 item",
    total: "₱16,200",
    status: "Shipped",
    date: "Jun 2",
  },
  {
    orderId: "MKN-65511",
    customer: "Carlo Reyes",
    items: "2 items",
    total: "₱26,700",
    status: "Processing",
    date: "Jun 1",
  },
  {
    orderId: "MKN-65499",
    customer: "Ana Villanueva",
    items: "1 item",
    total: "₱8,900",
    status: "Delivered",
    date: "May 31",
  },
  {
    orderId: "MKN-65488",
    customer: "Rico Manalo",
    items: "4 items",
    total: "₱58,200",
    status: "Delivered",
    date: "May 30",
  },
];

export const topSellingProducts: TopProduct[] = [
  {
    name: "Rem — Winter Maid",
    brand: "GSC",
    scale: "1/7",
    stock: 12,
    sold: 34,
    revenue: "₱302,600",
  },
  {
    name: "Hu Tao — Fantasy Ver.",
    brand: "Myethos",
    scale: "1/7",
    stock: 3,
    sold: 28,
    revenue: "₱453,600",
  },
  {
    name: "Asuna — ALO Ver.",
    brand: "Alter",
    scale: "1/8",
    stock: 0,
    sold: 22,
    revenue: "₱275,000",
  },
  {
    name: "Fischl — Prinzessin",
    brand: "Apex",
    scale: "1/7",
    stock: 7,
    sold: 18,
    revenue: "₱261,000",
  },
];
