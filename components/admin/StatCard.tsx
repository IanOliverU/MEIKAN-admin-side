import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { DashboardStat } from "@/types/admin";
import { cn } from "@/lib/utils";

const trendToneClass = {
  success: "text-[#8BCB5E]",
  danger: "text-[#E08B86]",
  neutral: "text-muted-foreground",
};

type StatCardProps = {
  stat: DashboardStat;
};

export function StatCard({ stat }: StatCardProps) {
  const Icon = stat.icon;
  const trendTone = stat.trendTone ?? "neutral";
  const TrendIcon = trendTone === "danger" ? ArrowDownRight : ArrowUpRight;

  return (
    <article className="min-h-44 rounded-2xl border border-border bg-card px-6 py-5">
      <div className="flex items-start justify-between gap-4">
        <p className="max-w-[10rem] text-base font-semibold leading-tight text-[#BDBDB5]">
          {stat.title}
        </p>
        {Icon ? <Icon className="h-5 w-5 text-[#7E7E76]" aria-hidden="true" /> : null}
      </div>
      <p className="mt-5 text-3xl font-semibold tracking-normal text-white sm:text-4xl">
        {stat.value}
      </p>
      {stat.trend ? (
        <p className={cn("mt-4 flex items-center gap-1.5 text-base font-semibold leading-tight", trendToneClass[trendTone])}>
          <TrendIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
          {stat.trend}
        </p>
      ) : null}
      {stat.extra ? (
        <p className="mt-4 max-w-[12rem] text-base font-semibold leading-tight text-[#C6C3B8]">
          {stat.extra}
        </p>
      ) : null}
    </article>
  );
}
