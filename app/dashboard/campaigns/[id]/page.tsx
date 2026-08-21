import { CampaignResultClient } from "@/components/campaign/campaign-result-client";

export const metadata = {
  title: "Campaign Details",
};

export default async function CampaignDetailsPage(
  props: PageProps<"/dashboard/campaigns/[id]">,
) {
  const { id } = await props.params;

  return <CampaignResultClient id={id} />;
}
