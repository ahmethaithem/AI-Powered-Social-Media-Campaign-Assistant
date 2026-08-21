export const platforms = [
  "Instagram",
  "TikTok",
  "Facebook",
  "LinkedIn",
  "X / Twitter",
] as const;

export const campaignObjectives = [
  "Brand Awareness",
  "Engagement",
  "Lead Generation",
  "Sales",
  "Website Traffic",
  "Product Launch",
  "Event Promotion",
] as const;

export const brandVoices = [
  "Professional",
  "Friendly",
  "Luxury",
  "Casual",
  "Bold",
  "Educational",
  "Inspirational",
  "Humorous",
] as const;

export const contentLengths = ["Short", "Medium", "Long"] as const;
export const languages = ["English", "Turkish", "Arabic"] as const;
export const campaignStatuses = ["Draft", "Generated", "Archived"] as const;
export const genders = ["All", "Male", "Female"] as const;

export type Platform = (typeof platforms)[number];
export type CampaignObjective = (typeof campaignObjectives)[number];
export type BrandVoice = (typeof brandVoices)[number];
export type ContentLength = (typeof contentLengths)[number];
export type CampaignLanguage = (typeof languages)[number];
export type CampaignStatus = (typeof campaignStatuses)[number];
export type Gender = (typeof genders)[number];

export interface BrandProfile {
  id: string;
  name: string;
  industry: string;
  website: string;
  description: string;
  targetAudience: string;
  voice: BrandVoice;
  primaryProduct: string;
  usp: string;
  preferredPlatforms: Platform[];
  language: CampaignLanguage;
  createdAt: string;
  updatedAt: string;
}

export interface CampaignInput {
  brandId?: string;
  campaignName: string;
  productOrService: string;
  productDescription: string;
  platform: Platform;
  objective: CampaignObjective;
  targetAudience: string;
  ageRange: string;
  gender: Gender;
  location: string;
  interests: string;
  painPoints: string;
  tone: BrandVoice;
  contentLength: ContentLength;
  language: CampaignLanguage;
  captionVariants: 1 | 2 | 3;
  includeEmojis: boolean;
}

export interface GeneratedCampaign {
  campaignTitle: string;
  campaignSummary: string;
  marketingAngle: string;
  targetAudienceInsight: string;
  captions: string[];
  hashtags: string[];
  callsToAction: string[];
  contentIdeas: string[];
  visualSuggestions: string[];
  postingRecommendations: string[];
  campaignTips: string[];
}

export interface CampaignRecord extends CampaignInput {
  id: string;
  brandName?: string;
  status: CampaignStatus;
  generated?: GeneratedCampaign;
  favoriteCaptions?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface CampaignTemplate {
  id: string;
  name: string;
  category: string;
  description: string;
  platform: Platform;
  objective: CampaignObjective;
  tone: BrandVoice;
  contentLength: ContentLength;
  suggestedProduct: string;
}

export interface ActivityLogItem {
  id: string;
  action: string;
  subject: string;
  createdAt: string;
}

export interface UserPreference {
  defaultPlatform: Platform;
  defaultTone: BrandVoice;
  defaultLanguage: CampaignLanguage;
  defaultCaptionLength: ContentLength;
  includeEmojis: boolean;
}
