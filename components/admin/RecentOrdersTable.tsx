import { ChevronRight } from "lucide-react";
import { DashboardPanel } from "@/components/admin/DashboardPanel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { recentOrders } from "@/constants/dashboard";

const statusVariant = {
  Processing: "processing",
  Shipped: "shipped",
  Delivered: "delivered",
} as const;

export function RecentOrdersTable() {
  return (
    <DashboardPanel
      title="Recent orders"
      headerContent={
        <div className="flex items-center gap-5">
          <span className="hidden text-sm font-semibold text-[#C8C4BA] sm:inline">8 need action</span>
          <Button variant="outline" size="sm">
            View all
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      }
    >
      <div className="admin-scrollbar overflow-x-auto">
        <table className="w-full min-w-[54rem] text-left">
          <thead className="border-b border-border text-sm font-bold uppercase tracking-[0.08em] text-[#AAA79E]">
            <tr>
              <th className="px-6 py-4">Order ID</th>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Items</th>
              <th className="px-6 py-4">Total</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((order) => (
              <tr key={order.orderId} className="border-b border-border last:border-b-0">
                <td className="px-6 py-5 text-base font-bold text-white">{order.orderId}</td>
                <td className="px-6 py-5 text-base font-semibold text-white">{order.customer}</td>
                <td className="px-6 py-5 text-base font-semibold text-[#C9C6BC]">{order.items}</td>
                <td className="px-6 py-5 text-base font-bold text-white">{order.total}</td>
                <td className="px-6 py-5">
                  <Badge variant={statusVariant[order.status]}>{order.status}</Badge>
                </td>
                <td className="px-6 py-5 text-base font-semibold text-[#C9C6BC]">{order.date}</td>
                <td className="px-6 py-5 text-right">
                  <a href="#" className="text-sm font-semibold text-[#8DBAF5] hover:text-white">
                    View
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardPanel>
  );
}
