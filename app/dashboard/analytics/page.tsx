import { AnalyticsDashboard } from "@/components/analytics/analytics-dashboard";
import { PageHeader } from "@/components/dashboard/page-header";

export const metadata = {
  title: "Analytics",
};

export default function AnalyticsPage() {
  return (
    <>
      <PageHeader
        title="Analytics"
        description="Internal workspace analytics based on campaigns, brand profiles, objectives, and AI generation activity."
      />
      <AnalyticsDashboard />
    </>
  );
}
