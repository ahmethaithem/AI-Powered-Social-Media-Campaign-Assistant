import { Suspense } from "react";
import { CampaignWizard } from "@/components/campaign/campaign-wizard";
import { PageHeader } from "@/components/dashboard/page-header";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata = {
  title: "Create Campaign",
};

export default function CreateCampaignPage() {
  return (
    <>
      <PageHeader
        title="Create Campaign"
        description="Use a guided multi-step flow to create a campaign brief and generate a structured campaign package with AI."
      />
      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <CampaignWizard />
      </Suspense>
    </>
  );
}
