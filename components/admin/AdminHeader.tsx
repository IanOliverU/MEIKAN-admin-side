import { Download, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AdminHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-[#2B2B29]/95 backdrop-blur lg:ml-0">
      <div className="mx-auto flex min-h-20 w-full max-w-[78rem] flex-col gap-4 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <h1 className="text-2xl font-bold tracking-normal text-white">Dashboard</h1>

        <div className="flex flex-wrap items-center gap-4">
          <p className="text-base font-semibold text-[#C8C4BA]">Wed, Jun 3, 2026</p>
          <Button variant="outline">
            <Download className="h-4 w-4" aria-hidden="true" />
            Export
          </Button>
          <Button>
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add Product
          </Button>
        </div>
      </div>
    </header>
  );
}
