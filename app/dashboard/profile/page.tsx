import { getServerSession } from "next-auth";
import { PageHeader } from "@/components/dashboard/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { authOptions } from "@/lib/auth/config";

export const metadata = {
  title: "Profile",
};

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);
  const initials =
    session?.user?.name
      ?.split(" ")
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() ?? "CP";

  return (
    <>
      <PageHeader
        title="Profile"
        description="Current authenticated workspace user."
      />
      <Card className="max-w-2xl">
        <CardHeader>
          <div className="flex items-center gap-4">
            <span className="flex size-14 items-center justify-center rounded-lg bg-primary text-lg font-semibold text-primary-foreground">
              {initials}
            </span>
            <div>
              <CardTitle>{session?.user?.name ?? "CampaignPilot User"}</CardTitle>
              <CardDescription>{session?.user?.email ?? "No email"}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-border p-4">
            <p className="text-xs font-medium uppercase text-muted-foreground">
              Role
            </p>
            <p className="mt-2 text-sm font-medium">Workspace admin</p>
          </div>
          <div className="rounded-lg border border-border p-4">
            <p className="text-xs font-medium uppercase text-muted-foreground">
              Mode
            </p>
            <p className="mt-2 text-sm font-medium">Demo workspace</p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
