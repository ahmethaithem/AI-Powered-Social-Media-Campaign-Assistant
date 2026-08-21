import Link from "next/link";
import { Navigation } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2 text-sm font-semibold tracking-normal text-foreground",
        className,
      )}
    >
      <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-sm">
        <Navigation className="size-4" />
      </span>
      <span>CampaignPilot AI</span>
    </Link>
  );
}
