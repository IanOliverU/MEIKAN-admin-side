import { orderStatusBreakdown } from "@/constants/dashboard";
import { cn } from "@/lib/utils";

const barColors = {
  processing: "bg-primary",
  shipped: "bg-[#245A90]",
  delivered: "bg-[#1D651B]",
  cancelled: "bg-[#55554F]",
};

export function OrderStatusBreakdown() {
  const maxValue = Math.max(...orderStatusBreakdown.map((status) => status.value), 1);

  return (
    <div className="space-y-5 px-6 py-7">
      {orderStatusBreakdown.map((status) => (
        <div key={status.label} className="grid grid-cols-[7.5rem_minmax(7rem,1fr)_2rem] items-center gap-4">
          <span className="text-lg font-semibold text-[#C9C6BC]">{status.label}</span>
          <div className="h-2.5 overflow-hidden rounded-full bg-[#1F1F1D]">
            <div
              className={cn("h-full rounded-full", barColors[status.tone])}
              style={{ width: `${Math.max((status.value / maxValue) * 100, status.value ? 10 : 0)}%` }}
            />
          </div>
          <span className="text-right text-lg font-bold text-white">{status.value}</span>
        </div>
      ))}
    </div>
  );
}
