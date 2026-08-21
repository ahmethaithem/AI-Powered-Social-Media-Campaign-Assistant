"use client";

import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="container-page flex min-h-screen items-center justify-center py-16">
      <div className="max-w-md rounded-lg border border-border bg-card p-8 text-center shadow-sm">
        <p className="text-sm font-medium text-destructive">Something went wrong</p>
        <h1 className="mt-3 text-2xl font-semibold tracking-normal">
          CampaignPilot AI hit an unexpected error.
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          {error.message || "Try refreshing the current view."}
        </p>
        <Button className="mt-6" onClick={reset}>
          Try again
        </Button>
      </div>
    </main>
  );
}
