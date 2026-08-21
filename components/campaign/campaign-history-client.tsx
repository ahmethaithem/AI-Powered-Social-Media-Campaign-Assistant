"use client";

import Link from "next/link";
import {
  Archive,
  Copy,
  Grid2X2,
  List,
  MoreHorizontal,
  PencilLine,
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
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { demoActivity, demoBrands, demoCampaigns } from "@/lib/demo-data";
import { storageKeys } from "@/lib/storage-keys";
import { formatDate, makeId } from "@/lib/utils";
import { useLocalStorage } from "@/hooks/use-local-storage";
import {
  campaignObjectives,
  platforms,
  type ActivityLogItem,
  type BrandProfile,
  type CampaignRecord,
  type CampaignStatus,
} from "@/types/campaign";

const pageSize = 6;

export function CampaignHistoryClient() {
  const [campaigns, setCampaigns] = useLocalStorage<CampaignRecord[]>(
    storageKeys.campaigns,
    demoCampaigns,
  );
  const [activity, setActivity] = useLocalStorage<ActivityLogItem[]>(
    storageKeys.activity,
    demoActivity,
  );
  const [brands] = useLocalStorage<BrandProfile[]>(storageKeys.brands, demoBrands);
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("All");
  const [platform, setPlatform] = useState("All");
  const [objective, setObjective] = useState("All");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState("Newest");
  const [view, setView] = useState<"table" | "grid">("table");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const normalized = query.toLowerCase();

    return campaigns
      .filter((campaign) =>
        [campaign.campaignName, campaign.brandName, campaign.platform, campaign.objective]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(normalized),
      )
      .filter((campaign) => brand === "All" || campaign.brandId === brand)
      .filter((campaign) => platform === "All" || campaign.platform === platform)
      .filter((campaign) => objective === "All" || campaign.objective === objective)
      .filter((campaign) => status === "All" || campaign.status === status)
      .sort((a, b) => {
        if (sort === "Oldest") {
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        }

        if (sort === "Campaign Name") {
          return a.campaignName.localeCompare(b.campaignName);
        }

        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
  }, [brand, campaigns, objective, platform, query, sort, status]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  function duplicateCampaign(campaign: CampaignRecord) {
    const now = new Date().toISOString();
    const copyRecord = {
      ...campaign,
      id: makeId("campaign"),
      campaignName: `${campaign.campaignName} Copy`,
      createdAt: now,
      updatedAt: now,
    };

    setCampaigns([copyRecord, ...campaigns]);
    setActivity([
      {
        id: makeId("activity"),
        action: "Campaign Duplicated",
        subject: copyRecord.campaignName,
        createdAt: now,
      },
      ...activity,
    ]);
    toast.success("Campaign duplicated.");
  }

  function renameCampaign(campaign: CampaignRecord) {
    const nextName = window.prompt("Rename campaign", campaign.campaignName);

    if (!nextName?.trim()) {
      return;
    }

    setCampaigns((current) =>
      current.map((item) =>
        item.id === campaign.id
          ? { ...item, campaignName: nextName.trim(), updatedAt: new Date().toISOString() }
          : item,
      ),
    );
    setActivity([
      {
        id: makeId("activity"),
        action: "Campaign Updated",
        subject: nextName.trim(),
        createdAt: new Date().toISOString(),
      },
      ...activity,
    ]);
    toast.success("Campaign renamed.");
  }

  function archiveCampaign(campaign: CampaignRecord) {
    const nextStatus: CampaignStatus =
      campaign.status === "Archived" ? "Generated" : "Archived";

    setCampaigns((current) =>
      current.map((item) =>
        item.id === campaign.id
          ? { ...item, status: nextStatus, updatedAt: new Date().toISOString() }
          : item,
      ),
    );
    setActivity([
      {
        id: makeId("activity"),
        action: nextStatus === "Archived" ? "Campaign Archived" : "Campaign Updated",
        subject: campaign.campaignName,
        createdAt: new Date().toISOString(),
      },
      ...activity,
    ]);
    toast.success(nextStatus === "Archived" ? "Campaign archived." : "Campaign restored.");
  }

  function deleteCampaign(campaign: CampaignRecord) {
    if (!window.confirm("Delete this campaign?")) {
      return;
    }

    setCampaigns((current) => current.filter((item) => item.id !== campaign.id));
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
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="grid gap-3 py-4 md:grid-cols-2 xl:grid-cols-[1.2fr_repeat(5,0.7fr)_auto]">
          <Input
            placeholder="Search campaigns..."
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
          />
          <Select value={brand} onChange={(event) => setBrand(event.target.value)}>
            <option>All</option>
            {brands.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </Select>
          <Select value={platform} onChange={(event) => setPlatform(event.target.value)}>
            <option>All</option>
            {platforms.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </Select>
          <Select value={objective} onChange={(event) => setObjective(event.target.value)}>
            <option>All</option>
            {campaignObjectives.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </Select>
          <Select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option>All</option>
            {["Draft", "Generated", "Archived"].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </Select>
          <Select value={sort} onChange={(event) => setSort(event.target.value)}>
            {["Newest", "Oldest", "Campaign Name"].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </Select>
          <div className="flex rounded-md border border-border p-1">
            <Button
              variant={view === "table" ? "secondary" : "ghost"}
              size="icon"
              aria-label="Table view"
              onClick={() => setView("table")}
            >
              <List className="size-4" />
            </Button>
            <Button
              variant={view === "grid" ? "secondary" : "ghost"}
              size="icon"
              aria-label="Grid view"
              onClick={() => setView("grid")}
            >
              <Grid2X2 className="size-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {paginated.length ? (
        view === "table" ? (
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <div className="w-full max-w-full overflow-x-auto">
                <table className="w-full min-w-[820px] text-left text-sm">
                  <thead className="border-b border-border bg-muted/45 text-xs uppercase text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3 font-medium">Campaign</th>
                      <th className="px-4 py-3 font-medium">Brand</th>
                      <th className="px-4 py-3 font-medium">Platform</th>
                      <th className="px-4 py-3 font-medium">Objective</th>
                      <th className="px-4 py-3 font-medium">Date</th>
                      <th className="px-4 py-3 font-medium">Status</th>
                      <th className="px-4 py-3 text-right font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginated.map((campaign) => (
                      <CampaignRow
                        key={campaign.id}
                        campaign={campaign}
                        onDuplicate={duplicateCampaign}
                        onRename={renameCampaign}
                        onArchive={archiveCampaign}
                        onDelete={deleteCampaign}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {paginated.map((campaign) => (
              <CampaignCard
                key={campaign.id}
                campaign={campaign}
                onDuplicate={duplicateCampaign}
                onRename={renameCampaign}
                onArchive={archiveCampaign}
                onDelete={deleteCampaign}
              />
            ))}
          </div>
        )
      ) : (
        <Card>
          <CardContent className="py-12 text-center">
            <MoreHorizontal className="mx-auto mb-4 size-8 text-muted-foreground" />
            <p className="font-medium">No campaigns match these filters.</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Clear filters or create a new campaign package.
            </p>
          </CardContent>
        </Card>
      )}

      <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          Showing {paginated.length} of {filtered.length} campaigns
        </p>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            disabled={page === 1}
            onClick={() => setPage((current) => Math.max(1, current - 1))}
          >
            Previous
          </Button>
          <span className="text-sm text-muted-foreground">
            Page {page} of {totalPages}
          </span>
          <Button
            variant="outline"
            disabled={page === totalPages}
            onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: CampaignStatus }) {
  return (
    <Badge
      variant={
        status === "Generated" ? "success" : status === "Archived" ? "secondary" : "warning"
      }
    >
      {status}
    </Badge>
  );
}

function CampaignActions({
  campaign,
  onDuplicate,
  onRename,
  onArchive,
  onDelete,
}: {
  campaign: CampaignRecord;
  onDuplicate: (campaign: CampaignRecord) => void;
  onRename: (campaign: CampaignRecord) => void;
  onArchive: (campaign: CampaignRecord) => void;
  onDelete: (campaign: CampaignRecord) => void;
}) {
  return (
    <div className="flex flex-wrap justify-end gap-1">
      <Button asChild variant="ghost" size="sm">
        <Link href={`/dashboard/campaigns/${campaign.id}`}>Open</Link>
      </Button>
      <Button variant="ghost" size="icon" aria-label="Duplicate" onClick={() => onDuplicate(campaign)}>
        <Copy className="size-4" />
      </Button>
      <Button variant="ghost" size="icon" aria-label="Rename" onClick={() => onRename(campaign)}>
        <PencilLine className="size-4" />
      </Button>
      <Button variant="ghost" size="icon" aria-label="Archive" onClick={() => onArchive(campaign)}>
        <Archive className="size-4" />
      </Button>
      <Button variant="ghost" size="icon" aria-label="Delete" onClick={() => onDelete(campaign)}>
        <Trash2 className="size-4" />
      </Button>
    </div>
  );
}

function CampaignRow(props: {
  campaign: CampaignRecord;
  onDuplicate: (campaign: CampaignRecord) => void;
  onRename: (campaign: CampaignRecord) => void;
  onArchive: (campaign: CampaignRecord) => void;
  onDelete: (campaign: CampaignRecord) => void;
}) {
  const { campaign } = props;

  return (
    <tr className="border-b border-border/70">
      <td className="px-4 py-3 font-medium">{campaign.campaignName}</td>
      <td className="px-4 py-3 text-muted-foreground">
        {campaign.brandName ?? "No brand"}
      </td>
      <td className="px-4 py-3">{campaign.platform}</td>
      <td className="px-4 py-3">{campaign.objective}</td>
      <td className="px-4 py-3 text-muted-foreground">
        {formatDate(campaign.createdAt)}
      </td>
      <td className="px-4 py-3">
        <StatusBadge status={campaign.status} />
      </td>
      <td className="px-4 py-3">
        <CampaignActions {...props} />
      </td>
    </tr>
  );
}

function CampaignCard(props: {
  campaign: CampaignRecord;
  onDuplicate: (campaign: CampaignRecord) => void;
  onRename: (campaign: CampaignRecord) => void;
  onArchive: (campaign: CampaignRecord) => void;
  onDelete: (campaign: CampaignRecord) => void;
}) {
  const { campaign } = props;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle>{campaign.campaignName}</CardTitle>
            <CardDescription>{campaign.brandName ?? "No brand"}</CardDescription>
          </div>
          <StatusBadge status={campaign.status} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">{campaign.platform}</Badge>
          <Badge variant="outline">{campaign.objective}</Badge>
        </div>
        <p className="mt-4 line-clamp-3 text-sm leading-6 text-muted-foreground">
          {campaign.productDescription}
        </p>
        <div className="mt-5">
          <CampaignActions {...props} />
        </div>
      </CardContent>
    </Card>
  );
}
