import type { ReactNode } from "react";

type DashboardPanelProps = {
  title: string;
  headerContent?: ReactNode;
  children: ReactNode;
};

export function DashboardPanel({ title, headerContent, children }: DashboardPanelProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="flex min-h-16 items-center justify-between gap-4 border-b border-border px-6 py-4">
        <h2 className="text-xl font-bold tracking-normal text-white">{title}</h2>
        {headerContent ? <div className="shrink-0">{headerContent}</div> : null}
      </div>
      <div>{children}</div>
    </section>
  );
}
