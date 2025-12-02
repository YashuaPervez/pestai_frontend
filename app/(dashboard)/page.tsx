import { DashboardHeader } from "@/components/dashboard-header";
import { MetricsCards } from "@/components/metrics-cards";
import { CallsLineChart } from "@/components/charts/calls-line-chart";
import { AppointmentsBarChart } from "@/components/charts/appointments-bar-chart";
import { EngagementDonutChart } from "@/components/charts/engagement-donut-chart";
import { IntegrationBarChart } from "@/components/charts/integration-bar-chart";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Analytics Dashboard | Pest Pal",
  description: "View your pest control business analytics and metrics",
};

export default function Home() {
  return (
    <div className="p-8 space-y-8 max-w-[1240px] mx-auto">
      <DashboardHeader />
      <MetricsCards />
      <div className="grid gap-4 md:grid-cols-2">
        <CallsLineChart />
        <AppointmentsBarChart />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <EngagementDonutChart />
        <IntegrationBarChart />
      </div>
    </div>
  );
}
