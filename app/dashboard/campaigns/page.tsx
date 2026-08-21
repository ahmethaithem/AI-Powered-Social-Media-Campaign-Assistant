import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { CampaignHistoryClient } from "@/components/campaign/campaign-history-client";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Campaign History",
};

export default function CampaignHistoryPage() {
  return (
    <>
      <PageHeader
        title="Campaign History"
        description="Search, filter, sort, duplicate, rename, archive, and delete campaigns from the demo workspace."
        actions={
          <Button asChild>
            <Link href="/dashboard/campaigns/create">
              <PlusCircle className="size-4" />
              Create Campaign
            </Link>
          </Button>
        }
      />
      <CampaignHistoryClient />
    </>
  );
}
