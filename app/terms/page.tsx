import { MarketingNav } from "@/components/marketing/marketing-nav";

export const metadata = {
  title: "Terms",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <MarketingNav />
      <main className="container-page max-w-3xl py-16">
        <h1 className="text-4xl font-semibold tracking-normal">Terms</h1>
        <p className="mt-5 leading-7 text-muted-foreground">
          This demo is provided for portfolio evaluation and technical review.
          Commercial use should add billing, organization management, provider
          limits, legal review, and production monitoring.
        </p>
      </main>
    </div>
  );
}
