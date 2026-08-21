"use client";

import { useRouter } from "next/navigation";
import {
  Clipboard,
  Copy,
  Download,
  Heart,
  RefreshCcw,
  Save,
  Trash2,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { demoActivity, demoCampaigns } from "@/lib/demo-data";
import { storageKeys } from "@/lib/storage-keys";
import { formatDate, makeId } from "@/lib/utils";
import { useLocalStorage } from "@/hooks/use-local-storage";
import type {
  ActivityLogItem,
  CampaignRecord,
  GeneratedCampaign,
} from "@/types/campaign";

const emptyGenerated: GeneratedCampaign = {
  campaignTitle: "Campaign package",
  campaignSummary: "Generate or edit this campaign to fill the package.",
  marketingAngle: "",
  targetAudienceInsight: "",
  captions: [""],
  hashtags: [],
  callsToAction: [],
  contentIdeas: [],
  visualSuggestions: [],
  postingRecommendations: [],
  campaignTips: [],
};

function toTxt(record: CampaignRecord, generated: GeneratedCampaign) {
  return [
    `${record.campaignName}`,
    `${record.brandName ?? "No brand"} - ${record.platform} - ${record.objective}`,
    "",
    `Campaign Title: ${generated.campaignTitle}`,
    `Summary: ${generated.campaignSummary}`,
    `Marketing Angle: ${generated.marketingAngle}`,
    `Target Audience Insight: ${generated.targetAudienceInsight}`,
    "",
    "Captions:",
    ...generated.captions.map((caption, index) => `${index + 1}. ${caption}`),
    "",
    `Hashtags: ${generated.hashtags.join(" ")}`,
    "",
    "Calls to Action:",
    ...generated.callsToAction.map((item) => `- ${item}`),
    "",
    "Content Ideas:",
    ...generated.contentIdeas.map((item) => `- ${item}`),
    "",
    "Visual Suggestions:",
    ...generated.visualSuggestions.map((item) => `- ${item}`),
    "",
    "Posting Recommendations:",
    ...generated.postingRecommendations.map((item) => `- ${item}`),
    "",
    "Campaign Tips:",
    ...generated.campaignTips.map((item) => `- ${item}`),
  ].join("\n");
}

function downloadFile(filename: string, contents: string, type: string) {
  const blob = new Blob([contents], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function CampaignResultClient({ id }: { id: string }) {
  const router = useRouter();
  const [campaigns, setCampaigns] = useLocalStorage<CampaignRecord[]>(
    storageKeys.campaigns,
    demoCampaigns,
  );
  const [activity, setActivity] = useLocalStorage<ActivityLogItem[]>(
    storageKeys.activity,
    demoActivity,
  );
  const record = useMemo(
    () => campaigns.find((campaign) => campaign.id === id),
    [campaigns, id],
  );
  const [draftState, setDraftState] = useState<{
    campaignId: string;
    generated: GeneratedCampaign;
  } | null>(null);
  const [regenerating, setRegenerating] = useState(false);
  const draft =
    draftState?.campaignId === id
      ? draftState.generated
      : (record?.generated ?? emptyGenerated);

  if (!record) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="font-medium">Campaign not found</p>
          <p className="mt-2 text-sm text-muted-foreground">
            It may have been deleted from this demo workspace.
          </p>
          <Button className="mt-6" onClick={() => router.push("/dashboard/campaigns")}>
            Back to campaigns
          </Button>
        </CardContent>
      </Card>
    );
  }

  const campaign = record;

  function persist(nextGenerated = draft) {
    const now = new Date().toISOString();
    setCampaigns((current) =>
      current.map((campaign) =>
        campaign.id === id
          ? {
              ...campaign,
              generated: nextGenerated,
              status: "Generated",
              updatedAt: now,
            }
          : campaign,
      ),
    );
    setActivity([
      {
        id: makeId("activity"),
        action: "Campaign Updated",
        subject: campaign.campaignName,
        createdAt: now,
      },
      ...activity,
    ]);
  }

  async function copyText(text: string, label = "Copied") {
    await navigator.clipboard.writeText(text);
    toast.success(label);
  }

  async function regenerate() {
    setRegenerating(true);
    try {
      const response = await fetch("/api/campaigns/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brandId: campaign.brandId,
          campaignName: campaign.campaignName,
          productOrService: campaign.productOrService,
          productDescription: campaign.productDescription,
          platform: campaign.platform,
          objective: campaign.objective,
          targetAudience: campaign.targetAudience,
          ageRange: campaign.ageRange,
          gender: campaign.gender,
          location: campaign.location,
          interests: campaign.interests,
          painPoints: campaign.painPoints,
          tone: campaign.tone,
          contentLength: campaign.contentLength,
          language: campaign.language,
          captionVariants: campaign.captionVariants,
          includeEmojis: campaign.includeEmojis,
        }),
      });

      if (!response.ok) {
        throw new Error("Regeneration failed");
      }

      const payload = (await response.json()) as { result: GeneratedCampaign };
      setDraftState({ campaignId: id, generated: payload.result });
      persist(payload.result);
      toast.success("Campaign regenerated.");
    } catch {
      toast.error("Unable to regenerate this campaign.");
    } finally {
      setRegenerating(false);
    }
  }

  function duplicate() {
    const duplicateId = makeId("campaign");
    const now = new Date().toISOString();
    setCampaigns([
      {
        ...campaign,
        id: duplicateId,
        campaignName: `${campaign.campaignName} Copy`,
        createdAt: now,
        updatedAt: now,
      },
      ...campaigns,
    ]);
    setActivity([
      {
        id: makeId("activity"),
        action: "Campaign Duplicated",
        subject: `${campaign.campaignName} Copy`,
        createdAt: now,
      },
      ...activity,
    ]);
    toast.success("Campaign duplicated.");
    router.push(`/dashboard/campaigns/${duplicateId}`);
  }

  function deleteCampaign() {
    if (!window.confirm("Delete this campaign?")) {
      return;
    }

    setCampaigns((current) => current.filter((campaign) => campaign.id !== id));
    setActivity([
      {
        id: makeId("activity"),
        action: "Campaign Deleted",
        subject: campaign.campaignName,
        createdAt: new Date().toISOString(),
      },
      ...activity,
    ]);
    toast.success("Campaign deleted.");
    router.push("/dashboard/campaigns");
  }

  function toggleFavorite(caption: string) {
    const favorites = campaign.favoriteCaptions ?? [];
    const next = favorites.includes(caption)
      ? favorites.filter((item) => item !== caption)
      : [...favorites, caption];

    setCampaigns((current) =>
      current.map((campaign) =>
        campaign.id === id ? { ...campaign, favoriteCaptions: next } : campaign,
      ),
    );
  }

  const txt = toTxt(campaign, draft);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-start">
            <div>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">{campaign.platform}</Badge>
                <Badge variant="outline">{campaign.objective}</Badge>
                <Badge variant="success">{campaign.status}</Badge>
              </div>
              <CardTitle className="mt-4 text-2xl">{campaign.campaignName}</CardTitle>
              <CardDescription className="mt-2">
                {campaign.brandName ?? "No brand"} - Generated{" "}
                {formatDate(campaign.updatedAt)}
              </CardDescription>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" onClick={() => persist()}>
                <Save className="size-4" />
                Save
              </Button>
              <Button variant="outline" onClick={regenerate} disabled={regenerating}>
                <RefreshCcw className={regenerating ? "size-4 animate-spin" : "size-4"} />
                Regenerate
              </Button>
              <Button variant="outline" onClick={duplicate}>
                <Copy className="size-4" />
                Duplicate
              </Button>
              <Button
                variant="outline"
                onClick={() =>
                  downloadFile(`${campaign.campaignName}.txt`, txt, "text/plain")
                }
              >
                <Download className="size-4" />
                Export
              </Button>
              <Button variant="ghost" onClick={deleteCampaign}>
                <Trash2 className="size-4" />
                Delete
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[1fr_0.8fr]">
        <div className="space-y-6">
          <EditableText
            title="Campaign Overview"
            value={draft.campaignSummary}
            onChange={(value) =>
              setDraftState({
                campaignId: id,
                generated: { ...draft, campaignSummary: value },
              })
            }
          />
          <EditableText
            title="Marketing Angle"
            value={draft.marketingAngle}
            onChange={(value) =>
              setDraftState({
                campaignId: id,
                generated: { ...draft, marketingAngle: value },
              })
            }
          />
          <EditableText
            title="Target Audience Insight"
            value={draft.targetAudienceInsight}
            onChange={(value) =>
              setDraftState({
                campaignId: id,
                generated: { ...draft, targetAudienceInsight: value },
              })
            }
          />

          <Card>
            <CardHeader>
              <CardTitle>Caption Variants</CardTitle>
              <CardDescription>Edit, copy, or favorite each version.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {draft.captions.map((caption, index) => (
                <div key={`${caption}-${index}`} className="rounded-lg border border-border p-4">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <Badge variant="outline">Variant {index + 1}</Badge>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label="Copy caption"
                        onClick={() => copyText(caption, "Caption copied.")}
                      >
                        <Clipboard className="size-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label="Favorite caption"
                        onClick={() => toggleFavorite(caption)}
                      >
                        <Heart
                          className={
                            campaign.favoriteCaptions?.includes(caption)
                              ? "size-4 fill-destructive text-destructive"
                              : "size-4"
                          }
                        />
                      </Button>
                    </div>
                  </div>
                  <Textarea
                    value={caption}
                    onChange={(event) => {
                      const next = [...draft.captions];
                      next[index] = event.target.value;
                      setDraftState({
                        campaignId: id,
                        generated: { ...draft, captions: next },
                      });
                    }}
                  />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <aside className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <CardTitle>Hashtags</CardTitle>
                  <CardDescription>Copy all tags in one click.</CardDescription>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => copyText(draft.hashtags.join(" "), "Hashtags copied.")}
                >
                  Copy all
                </Button>
              </div>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {draft.hashtags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </CardContent>
          </Card>
          <ListCard title="CTA Suggestions" items={draft.callsToAction} />
          <ListCard title="Content Ideas" items={draft.contentIdeas} />
          <ListCard title="Visual Suggestions" items={draft.visualSuggestions} />
          <ListCard
            title="Posting Recommendations"
            items={draft.postingRecommendations}
          />
          <ListCard title="Campaign Tips" items={draft.campaignTips} />
          <Card>
            <CardHeader>
              <CardTitle>Download JSON</CardTitle>
              <CardDescription>Export the structured AI result.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                className="w-full"
                variant="outline"
                onClick={() =>
                  downloadFile(
                    `${campaign.campaignName}.json`,
                    JSON.stringify({ campaign, generated: draft }, null, 2),
                    "application/json",
                  )
                }
              >
                <Download className="size-4" />
                Download JSON
              </Button>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}

function EditableText({
  title,
  value,
  onChange,
}: {
  title: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <Textarea value={value} onChange={(event) => onChange(event.target.value)} />
      </CardContent>
    </Card>
  );
}

function ListCard({ title, items }: { title: string; items: string[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3 text-sm leading-6 text-muted-foreground">
          {items.map((item) => (
            <li key={item} className="rounded-md border border-border p-3">
              {item}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
