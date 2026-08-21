import { z } from "zod";
import {
  brandVoices,
  campaignObjectives,
  contentLengths,
  genders,
  languages,
  platforms,
} from "@/types/campaign";

export const campaignWizardSchema = z.object({
  brandId: z.string().optional(),
  campaignName: z.string().min(2, "Campaign name is required."),
  productOrService: z.string().min(2, "Product or service is required."),
  productDescription: z
    .string()
    .min(20, "Describe the product in at least 20 characters."),
  platform: z.enum(platforms),
  objective: z.enum(campaignObjectives),
  targetAudience: z
    .string()
    .min(10, "Describe the target audience in at least 10 characters."),
  ageRange: z.string().min(2, "Age range is required."),
  gender: z.enum(genders),
  location: z.string().min(2, "Location is required."),
  interests: z.string().min(2, "Interests are required."),
  painPoints: z.string().min(5, "Pain points are required."),
  tone: z.enum(brandVoices),
  contentLength: z.enum(contentLengths),
  language: z.enum(languages),
  captionVariants: z.number().int().min(1).max(3),
  includeEmojis: z.boolean(),
});

export const generatedCampaignSchema = z.object({
  campaignTitle: z.string().min(1),
  campaignSummary: z.string().min(1),
  marketingAngle: z.string().min(1),
  targetAudienceInsight: z.string().min(1),
  captions: z.array(z.string().min(1)).min(1),
  hashtags: z.array(z.string().min(1)).min(1),
  callsToAction: z.array(z.string().min(1)).min(1),
  contentIdeas: z.array(z.string().min(1)).min(1),
  visualSuggestions: z.array(z.string().min(1)).min(1),
  postingRecommendations: z.array(z.string().min(1)).min(1),
  campaignTips: z.array(z.string().min(1)).min(1),
});

export type CampaignWizardValues = z.infer<typeof campaignWizardSchema>;
