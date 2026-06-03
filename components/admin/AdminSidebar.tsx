import {
  BadgePercent,
  BarChart3,
  Boxes,
  Gauge,
  LayoutDashboard,
  Package,
  ScrollText,
  Settings,
  ShoppingCart,
  UserRound,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navGroups = [
  {
    label: "Main",
    items: [
      { label: "Dashboard", icon: LayoutDashboard, active: true },
      { label: "Products", icon: Package },
      { label: "Orders", icon: ShoppingCart, badge: "8" },
      { label: "Inventory", icon: Boxes },
    ],
  },
  {
    label: "Marketing",
    items: [
      { label: "Promotions", icon: BadgePercent },
      { label: "Pre-orders", icon: ScrollText },
    ],
  },
  {
    label: "Customers",
    items: [
      { label: "Customers", icon: Users },
      { label: "Analytics", icon: BarChart3 },
    ],
  },
  {
    label: "System",
    items: [{ label: "Settings", icon: Settings }],
  },
];

export function AdminSidebar() {
  return (
    <aside className="border-border bg-[#2B2B29] lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:w-[21.25rem] lg:flex-col lg:border-r">
      <div className="flex items-center gap-3 border-b border-border px-7 py-7">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#3C2B14] text-primary">
          <UserRound className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <p className="text-2xl font-bold leading-none tracking-normal">MEIKAN</p>
          <p className="mt-1 text-base font-semibold text-muted-foreground">Admin</p>
        </div>
      </div>

      <nav className="flex-1 space-y-6 px-4 py-7">
        {navGroups.map((group) => (
          <div key={group.label}>
            <p className="px-3 text-xs font-bold uppercase tracking-[0.14em] text-[#96968E]">
              {group.label}
            </p>
            <div className="mt-3 space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.label}
                    href="#"
                    className={cn(
                      "flex h-12 items-center gap-4 rounded-xl px-4 text-lg font-semibold transition-colors",
                      item.active
                        ? "bg-[#242421] text-white"
                        : "text-[#BDBDB5] hover:bg-[#333330] hover:text-white",
                    )}
                  >
                    <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span className="min-w-0 flex-1 truncate">{item.label}</span>
                    {item.badge ? (
                      <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-[#8D3734] px-2 text-sm font-bold text-[#F0A19D]">
                        {item.badge}
                      </span>
                    ) : null}
                  </a>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-border px-7 py-6">
        <div className="flex items-center gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25214C] text-base font-bold text-[#B8ACFF]">
            A
          </div>
          <div className="min-w-0">
            <p className="text-base font-bold leading-tight text-white">Admin</p>
            <p className="truncate text-sm font-medium text-muted-foreground">admin@meikan.ph</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
