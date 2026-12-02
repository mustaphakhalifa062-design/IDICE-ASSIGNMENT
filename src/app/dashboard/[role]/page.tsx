import { notFound } from "next/navigation";
import { DashboardHeader } from "@/components/dashboard-header";
import { DashboardOverview } from "@/components/dashboard-overview";
import { Sidebar } from "@/components/sidebar";
import { isRole } from "@/lib/roles";

export default function DashboardPage({ params }: { params: { role: string } }) {
  if (!isRole(params.role)) notFound();

  return (
    <div className="min-h-screen bg-canvas">
      <DashboardHeader role={params.role} />
      <div className="lg:flex">
        <Sidebar role={params.role} />
        <main className="min-w-0 flex-1">
          <DashboardOverview role={params.role} />
        </main>
      </div>
    </div>
  );
}
