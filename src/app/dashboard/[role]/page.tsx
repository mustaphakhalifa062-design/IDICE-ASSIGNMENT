import { notFound } from "next/navigation";
import { DashboardHeader } from "@/components/dashboard-header";
import { DashboardOverview } from "@/components/dashboard-overview";
import { Sidebar } from "@/components/sidebar";
import { isRole } from "@/lib/roles";

type DashboardPageProps = {
  params: { role: string };
};

export default function DashboardPage({ params }: DashboardPageProps) {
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
