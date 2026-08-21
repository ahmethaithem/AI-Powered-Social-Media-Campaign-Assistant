import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BrainCircuit,
  CheckCircle2,
  Layers3,
  Lightbulb,
  Megaphone,
  PenLine,
  Sparkles,
} from "lucide-react";
import { DashboardPreview } from "@/components/marketing/dashboard-preview";
import { MarketingNav } from "@/components/marketing/marketing-nav";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function Home() {
  const features = [
    {
      icon: BrainCircuit,
      title: "AI Campaign Generation",
      copy: "Turn brand inputs into complete campaign packages with strategy, captions, hashtags, CTAs, and posting guidance.",
    },
    {
      icon: Layers3,
      title: "Brand-Aware Content",
      copy: "Reusable brand profiles keep campaigns aligned with your audience, voice, product position, and language.",
    },
    {
      icon: Megaphone,
      title: "Multi-Platform Support",
      copy: "Create platform-specific campaigns for Instagram, TikTok, Facebook, LinkedIn, and X / Twitter.",
    },
    {
      icon: PenLine,
      title: "Campaign History",
      copy: "Search, filter, duplicate, archive, and export generated campaigns from a clean workspace.",
    },
    {
      icon: Lightbulb,
      title: "Smart Content Suggestions",
      copy: "Get content ideas, visual concepts, target audience insights, and tactical campaign tips.",
    },
    {
      icon: BarChart3,
      title: "Campaign Analytics",
      copy: "Track internal workspace analytics across platforms, goals, brand activity, and monthly volume.",
    },
  ];

  const steps = [
    "Create your brand profile",
    "Define your campaign",
    "Generate with AI",
    "Review, save, and export",
  ];

  return (
    <div className="min-h-screen bg-background">
      <MarketingNav />
      <main>
        <section className="bg-grid border-b border-border">
          <div className="container-page grid min-h-[calc(100vh-64px)] items-center gap-10 py-12 lg:grid-cols-[0.92fr_1.08fr] lg:py-16">
            <div className="max-w-2xl">
              <Badge variant="secondary" className="mb-5">
                Built for marketers, creators, and growing brands.
              </Badge>
              <h1 className="text-balance text-4xl font-semibold tracking-normal text-foreground sm:text-5xl lg:text-6xl">
                Create smarter social campaigns with AI.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
                Plan, generate, and organize high-performing social media
                campaigns in minutes.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <Link href="/register">
                    Start Creating
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/login?demo=1">View Demo</Link>
                </Button>
              </div>
              <div className="mt-8 grid gap-3 text-sm text-muted-foreground sm:grid-cols-3">
                {["Strategy", "Captions", "Analytics"].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="size-4 text-success" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <DashboardPreview />
          </div>
        </section>

        <section id="features" className="container-page py-20">
          <div className="max-w-2xl">
            <Badge variant="outline" className="mb-4">
              Product
            </Badge>
            <h2 className="text-3xl font-semibold tracking-normal">
              Everything a lean marketing team needs to go from blank page to
              campaign package.
            </h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-lg border border-border bg-card p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <feature.icon className="mb-5 size-5 text-primary" />
                <h3 className="font-semibold">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {feature.copy}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="border-y border-border bg-card/55">
          <div className="container-page py-20">
            <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
              <div>
                <Badge variant="secondary" className="mb-4">
                  Workflow
                </Badge>
                <h2 className="text-3xl font-semibold tracking-normal">
                  A campaign workflow that feels fast without feeling thin.
                </h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {steps.map((step, index) => (
                  <div
                    key={step}
                    className="rounded-lg border border-border bg-background p-5"
                  >
                    <div className="mb-6 flex size-9 items-center justify-center rounded-md bg-primary text-sm font-semibold text-primary-foreground">
                      {index + 1}
                    </div>
                    <h3 className="font-semibold">{step}</h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="container-page py-20">
          <div className="rounded-lg border border-border bg-foreground p-8 text-background shadow-xl sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <Sparkles className="mb-4 size-6 text-primary" />
                <h2 className="text-3xl font-semibold tracking-normal">
                  Build your next campaign package in minutes.
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-background/70">
                  Use the demo workspace to explore brands, templates,
                  campaign generation, history, and internal analytics.
                </p>
              </div>
              <Button asChild size="lg" variant="secondary">
                <Link href="/register">Get Started</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-border">
        <div className="container-page flex flex-col gap-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>CampaignPilot AI. Portfolio SaaS project.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/features">Product</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="https://github.com/your-username/campaignpilot-ai">
              GitHub
            </Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
