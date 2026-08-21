import type { CampaignWizardValues } from "@/lib/validation/campaign";
import type { GeneratedCampaign } from "@/types/campaign";

export interface AiCampaignProvider {
  generateCampaign(input: CampaignWizardValues): Promise<GeneratedCampaign>;
}
