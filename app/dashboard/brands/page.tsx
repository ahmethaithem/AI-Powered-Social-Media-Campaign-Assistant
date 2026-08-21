import { BrandManager } from "@/components/brand/brand-manager";
import { PageHeader } from "@/components/dashboard/page-header";

export const metadata = {
  title: "Brand Profiles",
};

export default function BrandProfilesPage() {
  return (
    <>
      <PageHeader
        title="Brand Profiles"
        description="Create reusable brand profiles so CampaignPilot AI can generate more consistent, audience-aware campaigns."
      />
      <BrandManager />
    </>
  );
}
