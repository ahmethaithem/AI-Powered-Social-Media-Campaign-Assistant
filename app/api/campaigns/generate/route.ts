import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/config";
import { campaignWizardSchema } from "@/lib/validation/campaign";
import { generateCampaignPackage } from "@/services/ai/campaign-generator";

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = campaignWizardSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      { error: "Invalid campaign input", issues: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const result = await generateCampaignPackage(parsed.data);

  return Response.json({ result });
}
