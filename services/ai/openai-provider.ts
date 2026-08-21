import type { CampaignWizardValues } from "@/lib/validation/campaign";
import { generatedCampaignSchema } from "@/lib/validation/campaign";
import type { GeneratedCampaign } from "@/types/campaign";
import type { AiCampaignProvider } from "./provider";

function buildPrompt(input: CampaignWizardValues) {
  return [
    "You are CampaignPilot AI, a senior social media strategist.",
    "Return only valid JSON matching the requested schema.",
    "Create a complete campaign package from this input:",
    JSON.stringify(input, null, 2),
    "The JSON fields must be campaignTitle, campaignSummary, marketingAngle, targetAudienceInsight, captions, hashtags, callsToAction, contentIdeas, visualSuggestions, postingRecommendations, campaignTips.",
    "Keep recommendations practical, brand-safe, and specific to the selected platform.",
  ].join("\n\n");
}

function extractText(payload: unknown) {
  if (
    typeof payload === "object" &&
    payload !== null &&
    "output_text" in payload &&
    typeof payload.output_text === "string"
  ) {
    return payload.output_text;
  }

  const response = payload as {
    output?: Array<{
      content?: Array<{ text?: string; type?: string }>;
    }>;
  };

  return (
    response.output
      ?.flatMap((item) => item.content ?? [])
      .map((content) => content.text)
      .filter(Boolean)
      .join("\n") ?? ""
  );
}

export class OpenAiCampaignProvider implements AiCampaignProvider {
  async generateCampaign(
    input: CampaignWizardValues,
  ): Promise<GeneratedCampaign> {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      throw new Error("OPENAI_API_KEY is not configured.");
    }

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini",
        input: buildPrompt(input),
        text: {
          format: {
            type: "json_object",
          },
        },
      }),
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(`OpenAI generation failed: ${message}`);
    }

    const payload = await response.json();
    const rawText = extractText(payload);
    const parsedJson = JSON.parse(rawText);

    return generatedCampaignSchema.parse(parsedJson);
  }
}
