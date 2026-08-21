import { MarketingNav } from "@/components/marketing/marketing-nav";

export const metadata = {
  title: "Privacy",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <MarketingNav />
      <main className="container-page max-w-3xl py-16">
        <h1 className="text-4xl font-semibold tracking-normal">Privacy</h1>
        <p className="mt-5 leading-7 text-muted-foreground">
          CampaignPilot AI is a portfolio project. Demo workspace data is stored
          locally in your browser. Production deployments should configure
          database, authentication, retention, and AI provider policies before
          handling real customer data.
        </p>
      </main>
    </div>
  );
}
