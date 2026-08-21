import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { DashboardOverview } from "@/components/dashboard/dashboard-overview";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Dashboard",
};

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Overview"
        description="Monitor campaign activity, internal analytics, brand profiles, and the latest AI-generated work."
        actions={
          <Button asChild>
            <Link href="/dashboard/campaigns/create">
              <PlusCircle className="size-4" />
              Create Campaign
            </Link>
          </Button>
        }
      />
      <DashboardOverview />
    </>
  );
}
