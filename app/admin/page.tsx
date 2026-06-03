import { DashboardPanel } from "@/components/admin/DashboardPanel";
import { OrderStatusBreakdown } from "@/components/admin/OrderStatusBreakdown";
import { RecentOrdersTable } from "@/components/admin/RecentOrdersTable";
import { RevenuePlaceholder } from "@/components/admin/RevenuePlaceholder";
import { StatCard } from "@/components/admin/StatCard";
import { TopSellingProductsTable } from "@/components/admin/TopSellingProductsTable";
import { dashboardStats } from "@/constants/dashboard";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((stat) => (
          <StatCard key={stat.title} stat={stat} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_25.5rem]">
        <DashboardPanel
          title="Revenue — last 7 days"
          headerContent={<span className="text-sm font-semibold text-muted-foreground">₱67,200 total</span>}
        >
          <RevenuePlaceholder />
        </DashboardPanel>

        <DashboardPanel title="Order status breakdown">
          <OrderStatusBreakdown />
        </DashboardPanel>
      </section>

      <RecentOrdersTable />
      <TopSellingProductsTable />
    </div>
  );
}
