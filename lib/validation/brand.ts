import { z } from "zod";
import { brandVoices, languages, platforms } from "@/types/campaign";

export const brandSchema = z.object({
  name: z.string().min(2, "Brand name is required."),
  industry: z.string().min(2, "Industry is required."),
  website: z.string().url("Enter a valid URL.").or(z.literal("")),
  description: z.string().min(20, "Add at least 20 characters."),
  targetAudience: z.string().min(10, "Target audience is required."),
  voice: z.enum(brandVoices),
  primaryProduct: z.string().min(2, "Primary product is required."),
  usp: z.string().min(10, "Unique selling proposition is required."),
  preferredPlatforms: z.array(z.enum(platforms)).min(1),
  language: z.enum(languages),
});
