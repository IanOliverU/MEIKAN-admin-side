import { ChevronRight, UserRound } from "lucide-react";
import { DashboardPanel } from "@/components/admin/DashboardPanel";
import { Button } from "@/components/ui/button";
import { topSellingProducts } from "@/constants/dashboard";
import { cn } from "@/lib/utils";

function stockClass(stock: number) {
  if (stock === 0) {
    return "text-[#E08B86]";
  }

  if (stock <= 3) {
    return "text-[#E08B86]";
  }

  return "text-white";
}

export function TopSellingProductsTable() {
  return (
    <DashboardPanel
      title="Top selling products"
      headerContent={
        <Button variant="outline" size="sm">
          View all
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      }
    >
      <div className="admin-scrollbar overflow-x-auto">
        <table className="w-full min-w-[52rem] text-left">
          <thead className="border-b border-border text-sm font-bold uppercase tracking-[0.08em] text-[#AAA79E]">
            <tr>
              <th className="px-6 py-4">Product</th>
              <th className="px-6 py-4">Brand</th>
              <th className="px-6 py-4">Scale</th>
              <th className="px-6 py-4">Stock</th>
              <th className="px-6 py-4">Sold</th>
              <th className="px-6 py-4 text-right">Revenue</th>
            </tr>
          </thead>
          <tbody>
            {topSellingProducts.map((product) => (
              <tr key={product.name} className="border-b border-border last:border-b-0">
                <td className="px-6 py-5">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-border bg-[#22221F] text-[#77776F]">
                      <UserRound className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="max-w-[13rem] text-base font-bold leading-tight text-white">
                      {product.name}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-5 text-base font-semibold text-[#C9C6BC]">{product.brand}</td>
                <td className="px-6 py-5 text-base font-semibold text-white">{product.scale}</td>
                <td className={cn("px-6 py-5 text-base font-bold", stockClass(product.stock))}>
                  {product.stock}
                </td>
                <td className="px-6 py-5 text-base font-bold text-white">{product.sold}</td>
                <td className="px-6 py-5 text-right text-base font-bold text-white">{product.revenue}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardPanel>
  );
}
