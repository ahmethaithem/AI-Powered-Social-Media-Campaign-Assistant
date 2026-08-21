import type {
  ActivityLogItem,
  BrandProfile,
  CampaignRecord,
  CampaignTemplate,
  GeneratedCampaign,
  UserPreference,
} from "@/types/campaign";

export const demoUser = {
  id: "demo-user",
  name: "Maya Chen",
  email: "demo@campaignpilot.ai",
  password: "demo-password",
};

const lumaGenerated: GeneratedCampaign = {
  campaignTitle: "The Luma Autumn Edit",
  campaignSummary:
    "A premium Instagram launch campaign highlighting versatile capsule pieces for modern workdays and weekend plans.",
  marketingAngle:
    "Position the collection as a polished wardrobe shortcut for customers who want fewer, better pieces.",
  targetAudienceInsight:
    "Busy style-conscious shoppers respond to confident outfit guidance, proof of quality, and clear reasons to buy now.",
  captions: [
    "Meet the autumn pieces designed to move from your morning meeting to late dinner plans. Refined textures, confident silhouettes, and easy styling in one capsule.",
    "A smaller wardrobe can still do more. Discover Luma's new autumn edit: versatile layers, elevated neutrals, and pieces made for repeat wear.",
    "Your weekly outfit plan just got easier. Build five polished looks from the Luma Autumn Edit and feel ready before the day starts.",
  ],
  hashtags: [
    "#LumaFashion",
    "#CapsuleWardrobe",
    "#AutumnStyle",
    "#SlowFashion",
    "#WorkwearEdit",
    "#ModernWardrobe",
  ],
  callsToAction: [
    "Shop the autumn edit",
    "Build your capsule",
    "Save this look for your next outfit plan",
  ],
  contentIdeas: [
    "Carousel: 5 ways to style one tailored blazer",
    "Reel: Desk-to-dinner outfit transition",
    "Story poll: Which autumn neutral would you wear most?",
  ],
  visualSuggestions: [
    "Soft studio lighting with clean monochrome backdrops",
    "Close-up texture shots for wool, cotton, and hardware details",
    "Split-screen styling changes to show versatility",
  ],
  postingRecommendations: [
    "Launch carousel on Tuesday at 10 AM",
    "Follow with a styling Reel within 24 hours",
    "Pin the best-performing outfit carousel for the launch week",
  ],
  campaignTips: [
    "Lead with utility before discounts",
    "Use product tags on every outfit frame",
    "Retarget saves and profile visitors with the best caption variant",
  ],
};

export const demoBrands: BrandProfile[] = [
  {
    id: "brand_luma",
    name: "Luma Fashion",
    industry: "Fashion retail",
    website: "https://lumafashion.example.com",
    description:
      "A modern fashion label focused on elevated capsule wardrobes and responsibly sourced everyday staples.",
    targetAudience:
      "Urban professionals, 24-38, who value quality, versatility, and understated style.",
    voice: "Luxury",
    primaryProduct: "Seasonal capsule wardrobe",
    usp: "Premium capsule pieces that simplify daily styling without sacrificing polish.",
    preferredPlatforms: ["Instagram", "TikTok"],
    language: "English",
    createdAt: "2026-08-01T10:00:00.000Z",
    updatedAt: "2026-08-10T10:00:00.000Z",
  },
  {
    id: "brand_urban_brew",
    name: "Urban Brew Coffee",
    industry: "Food and beverage",
    website: "https://urbanbrew.example.com",
    description:
      "A neighborhood coffee brand with small-batch roasting, seasonal drinks, and a loyal local community.",
    targetAudience:
      "Students, remote workers, and local professionals looking for warm spaces and quality coffee.",
    voice: "Friendly",
    primaryProduct: "Seasonal cold brew menu",
    usp: "Small-batch coffee with a welcoming community atmosphere.",
    preferredPlatforms: ["TikTok", "Instagram", "Facebook"],
    language: "English",
    createdAt: "2026-07-18T10:00:00.000Z",
    updatedAt: "2026-08-03T10:00:00.000Z",
  },
  {
    id: "brand_novatech",
    name: "NovaTech",
    industry: "B2B SaaS",
    website: "https://novatech.example.com",
    description:
      "A workflow automation platform helping growing operations teams reduce repetitive work.",
    targetAudience:
      "Operations leaders, founders, and process owners at companies with 20-250 employees.",
    voice: "Professional",
    primaryProduct: "Workflow automation suite",
    usp: "Launch useful automations quickly without adding another complex enterprise tool.",
    preferredPlatforms: ["LinkedIn", "X / Twitter"],
    language: "English",
    createdAt: "2026-07-01T10:00:00.000Z",
    updatedAt: "2026-08-12T10:00:00.000Z",
  },
];

export const demoCampaigns: CampaignRecord[] = [
  {
    id: "campaign_luma_autumn",
    brandId: "brand_luma",
    brandName: "Luma Fashion",
    campaignName: "Autumn Capsule Launch",
    productOrService: "Autumn capsule wardrobe",
    productDescription:
      "A curated collection of premium, easy-to-style pieces for workdays and weekends.",
    platform: "Instagram",
    objective: "Product Launch",
    targetAudience:
      "Urban professionals who want elegant outfit options without morning decision fatigue.",
    ageRange: "24-38",
    gender: "All",
    location: "United States, major cities",
    interests: "Fashion, capsule wardrobes, ethical shopping, productivity",
    painPoints: "Too many clothes but not enough polished outfits",
    tone: "Luxury",
    contentLength: "Medium",
    language: "English",
    captionVariants: 3,
    includeEmojis: false,
    status: "Generated",
    generated: lumaGenerated,
    favoriteCaptions: [lumaGenerated.captions[0]],
    createdAt: "2026-08-18T09:15:00.000Z",
    updatedAt: "2026-08-18T09:20:00.000Z",
  },
  {
    id: "campaign_brew_cold",
    brandId: "brand_urban_brew",
    brandName: "Urban Brew Coffee",
    campaignName: "Cold Brew Week",
    productOrService: "Seasonal cold brew flights",
    productDescription:
      "A limited-time tasting flight featuring three small-batch cold brew flavors.",
    platform: "TikTok",
    objective: "Engagement",
    targetAudience: "Local coffee lovers and students looking for summer drinks.",
    ageRange: "18-34",
    gender: "All",
    location: "Austin, TX",
    interests: "Coffee, food finds, local events, study spots",
    painPoints: "Want new local spots and affordable treats",
    tone: "Friendly",
    contentLength: "Short",
    language: "English",
    captionVariants: 2,
    includeEmojis: true,
    status: "Generated",
    generated: {
      campaignTitle: "Cold Brew Week at Urban Brew",
      campaignSummary:
        "A short-form engagement campaign built around tasting reactions, local discovery, and limited-time urgency.",
      marketingAngle:
        "Make the flight feel like a low-commitment local experience customers can try with friends.",
      targetAudienceInsight:
        "Local audiences engage when content feels candid, affordable, and easy to join this week.",
      captions: [
        "Three cold brews. One week. Bring a friend and pick your winner.",
        "Your new favorite study drink might be in this flight.",
      ],
      hashtags: [
        "#UrbanBrewCoffee",
        "#ColdBrewWeek",
        "#AustinCoffee",
        "#CoffeeTok",
      ],
      callsToAction: ["Try the flight this week", "Tag your coffee friend"],
      contentIdeas: [
        "Barista taste-test ranking",
        "Customer reaction montage",
        "Behind-the-scenes brew prep",
      ],
      visualSuggestions: [
        "Close-up pours over ice",
        "Handheld cafe footage",
        "Flavor cards beside each drink",
      ],
      postingRecommendations: [
        "Post the taste-test video Monday morning",
        "Use stories daily for flavor voting",
      ],
      campaignTips: [
        "Pin the location in captions",
        "Reply to comments with flavor recommendations",
      ],
    },
    createdAt: "2026-08-14T13:10:00.000Z",
    updatedAt: "2026-08-14T13:18:00.000Z",
  },
  {
    id: "campaign_nova_leads",
    brandId: "brand_novatech",
    brandName: "NovaTech",
    campaignName: "Ops Automation Webinar",
    productOrService: "Workflow automation webinar",
    productDescription:
      "A live webinar showing how operations teams can automate weekly reporting.",
    platform: "LinkedIn",
    objective: "Lead Generation",
    targetAudience: "Operations leaders at scaling B2B companies.",
    ageRange: "28-48",
    gender: "All",
    location: "United States",
    interests: "Operations, SaaS, productivity, automation",
    painPoints: "Manual reporting and fragmented internal processes",
    tone: "Professional",
    contentLength: "Long",
    language: "English",
    captionVariants: 1,
    includeEmojis: false,
    status: "Draft",
    createdAt: "2026-08-12T08:00:00.000Z",
    updatedAt: "2026-08-12T08:00:00.000Z",
  },
];

export const demoTemplates: CampaignTemplate[] = [
  {
    id: "template_product_launch",
    name: "Product Launch",
    category: "Launch",
    description:
      "Introduce a new product with a clear positioning angle, rollout captions, and visual direction.",
    platform: "Instagram",
    objective: "Product Launch",
    tone: "Bold",
    contentLength: "Medium",
    suggestedProduct: "New product collection",
  },
  {
    id: "template_fashion",
    name: "Instagram Fashion Campaign",
    category: "Retail",
    description:
      "Showcase looks, styling guidance, product details, and save-friendly captions.",
    platform: "Instagram",
    objective: "Brand Awareness",
    tone: "Luxury",
    contentLength: "Medium",
    suggestedProduct: "Seasonal collection",
  },
  {
    id: "template_restaurant",
    name: "Restaurant Promotion",
    category: "Local",
    description:
      "Drive local visits with offer-led messaging, craveable visuals, and timing recommendations.",
    platform: "Facebook",
    objective: "Sales",
    tone: "Friendly",
    contentLength: "Short",
    suggestedProduct: "Limited-time menu",
  },
  {
    id: "template_black_friday",
    name: "Black Friday Sale",
    category: "Promotion",
    description:
      "Create urgency, highlight value, and prepare alternate captions for offer testing.",
    platform: "Instagram",
    objective: "Sales",
    tone: "Bold",
    contentLength: "Short",
    suggestedProduct: "Holiday sale",
  },
  {
    id: "template_awareness",
    name: "Brand Awareness",
    category: "Growth",
    description:
      "Clarify positioning and attract the right audience with education-first content.",
    platform: "LinkedIn",
    objective: "Brand Awareness",
    tone: "Educational",
    contentLength: "Long",
    suggestedProduct: "Core offer",
  },
  {
    id: "template_event",
    name: "Event Promotion",
    category: "Event",
    description:
      "Promote registrations with timeline-based copy, audience fit, and reminder content.",
    platform: "LinkedIn",
    objective: "Event Promotion",
    tone: "Professional",
    contentLength: "Medium",
    suggestedProduct: "Upcoming event",
  },
  {
    id: "template_lead_gen",
    name: "Lead Generation",
    category: "B2B",
    description:
      "Turn a lead magnet or offer into a clear acquisition campaign.",
    platform: "LinkedIn",
    objective: "Lead Generation",
    tone: "Professional",
    contentLength: "Long",
    suggestedProduct: "Lead magnet",
  },
  {
    id: "template_service",
    name: "New Service Announcement",
    category: "Service",
    description:
      "Announce a new service with benefit-led messaging and audience pain-point framing.",
    platform: "X / Twitter",
    objective: "Website Traffic",
    tone: "Educational",
    contentLength: "Medium",
    suggestedProduct: "New service",
  },
];

export const demoActivity: ActivityLogItem[] = [
  {
    id: "activity_1",
    action: "Campaign Generated",
    subject: "Autumn Capsule Launch",
    createdAt: "2026-08-18T09:20:00.000Z",
  },
  {
    id: "activity_2",
    action: "Brand Updated",
    subject: "Luma Fashion",
    createdAt: "2026-08-17T16:40:00.000Z",
  },
  {
    id: "activity_3",
    action: "Template Used",
    subject: "Instagram Fashion Campaign",
    createdAt: "2026-08-16T11:05:00.000Z",
  },
  {
    id: "activity_4",
    action: "Campaign Created",
    subject: "Ops Automation Webinar",
    createdAt: "2026-08-12T08:00:00.000Z",
  },
];

export const defaultPreferences: UserPreference = {
  defaultPlatform: "Instagram",
  defaultTone: "Professional",
  defaultLanguage: "English",
  defaultCaptionLength: "Medium",
  includeEmojis: false,
};
