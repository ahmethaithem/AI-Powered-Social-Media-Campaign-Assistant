import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { MarketingNav } from "@/components/marketing/marketing-nav";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Pricing",
};

const plans = [
  {
    name: "Starter",
    price: "$19",
    description: "For creators and solo operators testing campaign ideas.",
    features: ["25 AI generations", "3 brand profiles", "Campaign history", "TXT and JSON export"],
  },
  {
    name: "Growth",
    price: "$49",
    description: "For growing brands and small marketing teams.",
    features: ["150 AI generations", "Unlimited brands", "Templates", "Internal analytics"],
    featured: true,
  },
  {
    name: "Studio",
    price: "$129",
    description: "For agencies managing campaigns across multiple clients.",
    features: ["500 AI generations", "Client workspaces", "Advanced exports", "Priority support"],
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <MarketingNav />
      <main className="container-page py-16">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="secondary" className="mb-4">
            Pricing
          </Badge>
          <h1 className="text-balance text-4xl font-semibold tracking-normal sm:text-5xl">
            Simple pricing for campaign creation workflows.
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            Portfolio demo pricing that reflects how a commercial SaaS product
            could package CampaignPilot AI.
          </p>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`rounded-lg border bg-card p-6 shadow-sm ${
                plan.featured ? "border-primary shadow-primary/10" : "border-border"
              }`}
            >
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">{plan.name}</h2>
                {plan.featured ? <Badge>Popular</Badge> : null}
              </div>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {plan.description}
              </p>
              <div className="mt-6 flex items-end gap-1">
                <span className="text-4xl font-semibold">{plan.price}</span>
                <span className="pb-1 text-sm text-muted-foreground">/mo</span>
              </div>
              <Button asChild className="mt-6 w-full" variant={plan.featured ? "default" : "outline"}>
                <Link href="/register">Start Creating</Link>
              </Button>
              <ul className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
