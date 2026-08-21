import { generatedCampaignSchema } from "@/lib/validation/campaign";
import type { CampaignWizardValues } from "@/lib/validation/campaign";
import { DemoCampaignProvider } from "./demo-provider";
import { OpenAiCampaignProvider } from "./openai-provider";

function getProvider() {
  return process.env.OPENAI_API_KEY
    ? new OpenAiCampaignProvider()
    : new DemoCampaignProvider();
}

export async function generateCampaignPackage(input: CampaignWizardValues) {
  const provider = getProvider();
  const result = await provider.generateCampaign(input);

  return generatedCampaignSchema.parse(result);
}
