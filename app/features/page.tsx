import Link from "next/link";
import {
  Archive,
  BarChart3,
  BrainCircuit,
  ClipboardList,
  Globe2,
  Palette,
} from "lucide-react";
import { MarketingNav } from "@/components/marketing/marketing-nav";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Features",
};

const features = [
  {
    icon: BrainCircuit,
    title: "Structured AI output",
    copy: "Every generation returns validated JSON with strategy, captions, hashtags, CTAs, content ideas, visuals, posting guidance, and campaign tips.",
  },
  {
    icon: Palette,
    title: "Brand profiles",
    copy: "Capture industry, audience, tone, language, platforms, primary product, and USP once, then reuse it across campaigns.",
  },
  {
    icon: ClipboardList,
    title: "Guided campaign wizard",
    copy: "A five-step flow keeps campaign inputs focused while still collecting the context AI needs for better work.",
  },
  {
    icon: Archive,
    title: "Campaign workspace",
    copy: "Search, filter, sort, duplicate, archive, and delete campaigns in table or grid views.",
  },
  {
    icon: BarChart3,
    title: "Internal analytics",
    copy: "Track platform usage, objectives, monthly creation trends, and most active brands without claiming social engagement data.",
  },
  {
    icon: Globe2,
    title: "Multi-language preferences",
    copy: "Generate campaigns in English, Turkish, or Arabic and persist default tone, platform, language, length, and emoji preferences.",
  },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-background">
      <MarketingNav />
      <main className="container-page py-16">
        <Badge variant="secondary" className="mb-4">
          Features
        </Badge>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <h1 className="text-balance text-4xl font-semibold tracking-normal sm:text-5xl">
              A complete AI campaign workspace for small teams.
            </h1>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">
              CampaignPilot AI combines brand memory, campaign planning,
              generation, editing, export, and internal analytics in one polished
              SaaS experience.
            </p>
          </div>
          <Button asChild size="lg">
            <Link href="/login?demo=1">View demo</Link>
          </Button>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-lg border border-border bg-card p-6 shadow-sm"
            >
              <feature.icon className="mb-5 size-5 text-primary" />
              <h2 className="font-semibold">{feature.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {feature.copy}
              </p>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
