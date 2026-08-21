import type { CampaignWizardValues } from "@/lib/validation/campaign";
import type { GeneratedCampaign } from "@/types/campaign";
import type { AiCampaignProvider } from "./provider";

export class DemoCampaignProvider implements AiCampaignProvider {
  async generateCampaign(
    input: CampaignWizardValues,
  ): Promise<GeneratedCampaign> {
    const emoji = input.includeEmojis ? " ." : ".";
    const audience = input.targetAudience.toLowerCase();

    return {
      campaignTitle: `${input.campaignName}: ${input.objective} Sprint`,
      campaignSummary: `A ${input.contentLength.toLowerCase()} ${input.platform} campaign for ${input.productOrService}, built to drive ${input.objective.toLowerCase()} among ${audience}${emoji}`,
      marketingAngle: `Position ${input.productOrService} as the practical next step for customers dealing with ${input.painPoints.toLowerCase()}.`,
      targetAudienceInsight: `The audience is likely to respond to ${input.tone.toLowerCase()} proof, concrete outcomes, and content that speaks directly to their interests: ${input.interests}.`,
      captions: Array.from({ length: input.captionVariants }, (_, index) => {
        const variants = [
          `Stop planning from a blank page. ${input.productOrService} helps ${input.targetAudience} move from interest to action with a clearer, easier path.`,
          `For people in ${input.location}, ${input.productOrService} is built around one promise: solve ${input.painPoints.toLowerCase()} without adding extra friction.`,
          `Your next ${input.objective.toLowerCase()} campaign needs a sharper reason to care. Start with ${input.productOrService}, show the outcome, and make the next click obvious.`,
        ];

        return variants[index] ?? variants[0];
      }),
      hashtags: [
        `#${input.platform.replace(/[^A-Za-z]/g, "")}Marketing`,
        "#CampaignPilotAI",
        `#${input.objective.replace(/\s/g, "")}`,
        "#ContentStrategy",
        "#SocialMediaCampaign",
      ],
      callsToAction: [
        "Start today",
        "Learn more",
        "Save this campaign idea",
        "Share with your team",
      ],
      contentIdeas: [
        "Problem-solution carousel with a clear before and after",
        "Short founder or team video explaining the campaign promise",
        "Audience poll that surfaces the pain point before the offer",
      ],
      visualSuggestions: [
        "Use clean product close-ups with a single benefit per frame",
        "Show the target customer context instead of generic stock visuals",
        "Create a consistent title treatment for every campaign asset",
      ],
      postingRecommendations: [
        "Publish the strongest caption early in the week",
        "Follow with a proof-focused post within 48 hours",
        "Repurpose the best-performing idea into a short video",
      ],
      campaignTips: [
        "Keep the first sentence specific to the audience",
        "Use one primary CTA per post",
        "Review saved posts and comments before creating the next variant",
      ],
    };
  }
}
