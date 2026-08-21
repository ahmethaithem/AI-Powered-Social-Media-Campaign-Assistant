"use client";

import Link from "next/link";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ArrowRight, BarChart3, Bot, Megaphone, PlusCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { demoActivity, demoBrands, demoCampaigns } from "@/lib/demo-data";
import { storageKeys } from "@/lib/storage-keys";
import { formatDate } from "@/lib/utils";
import { useLocalStorage } from "@/hooks/use-local-storage";
import type { ActivityLogItem, BrandProfile, CampaignRecord } from "@/types/campaign";

const chartColors = ["#2557d6", "#12b76a", "#f79009", "#7c3aed", "#0ea5e9"];

function countBy<T extends string>(items: T[]) {
  return items.reduce<Record<string, number>>((acc, item) => {
    acc[item] = (acc[item] ?? 0) + 1;
    return acc;
  }, {});
}

function toChartData(source: Record<string, number>) {
  return Object.entries(source).map(([name, value]) => ({ name, value }));
}

export function DashboardOverview() {
  const [brands] = useLocalStorage<BrandProfile[]>(storageKeys.brands, demoBrands);
  const [campaigns] = useLocalStorage<CampaignRecord[]>(
    storageKeys.campaigns,
    demoCampaigns,
  );
  const [activity] = useLocalStorage<ActivityLogItem[]>(
    storageKeys.activity,
    demoActivity,
  );

  const generated = campaigns.filter((campaign) => campaign.generated).length;
  const currentMonth = campaigns.filter((campaign) => {
    const date = new Date(campaign.createdAt);
    return date.getMonth() === 7 && date.getFullYear() === 2026;
  }).length;

  const platformData = toChartData(countBy(campaigns.map((item) => item.platform)));
  const goalData = toChartData(countBy(campaigns.map((item) => item.objective)));
  const monthlyData = [
    { month: "Mar", campaigns: 4 },
    { month: "Apr", campaigns: 7 },
    { month: "May", campaigns: 6 },
    { month: "Jun", campaigns: 10 },
    { month: "Jul", campaigns: 12 },
    { month: "Aug", campaigns: campaigns.length },
  ];

  const metrics = [
    {
      label: "Total Campaigns",
      value: campaigns.length,
      icon: Megaphone,
      helper: "All workspace campaigns",
    },
    {
      label: "Campaigns This Month",
      value: currentMonth,
      icon: PlusCircle,
      helper: "Created in August 2026",
    },
    {
      label: "Platforms Used",
      value: new Set(campaigns.map((item) => item.platform)).size,
      icon: BarChart3,
      helper: "Across social channels",
    },
    {
      label: "AI Generations",
      value: generated,
      icon: Bot,
      helper: "Generated campaign packages",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <Card key={metric.label}>
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
              <div>
                <CardDescription>{metric.label}</CardDescription>
                <CardTitle className="mt-2 text-3xl">{metric.value}</CardTitle>
              </div>
              <div className="rounded-md bg-secondary p-2 text-primary">
                <metric.icon className="size-4" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">{metric.helper}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card className="overflow-hidden">
          <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>Recent campaigns</CardTitle>
              <CardDescription>Latest generated and drafted work.</CardDescription>
            </div>
            <Button asChild size="sm">
              <Link href="/dashboard/campaigns/create">
                Create Campaign
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="w-full max-w-full overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="border-b border-border text-xs uppercase text-muted-foreground">
                  <tr>
                    <th className="py-3 pr-4 font-medium">Campaign</th>
                    <th className="py-3 pr-4 font-medium">Brand</th>
                    <th className="py-3 pr-4 font-medium">Platform</th>
                    <th className="py-3 pr-4 font-medium">Objective</th>
                    <th className="py-3 pr-4 font-medium">Created At</th>
                    <th className="py-3 pr-4 font-medium">Status</th>
                    <th className="py-3 text-right font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {campaigns.slice(0, 5).map((campaign) => (
                    <tr key={campaign.id} className="border-b border-border/70">
                      <td className="py-3 pr-4 font-medium">{campaign.campaignName}</td>
                      <td className="py-3 pr-4 text-muted-foreground">
                        {campaign.brandName ?? "No brand"}
                      </td>
                      <td className="py-3 pr-4">{campaign.platform}</td>
                      <td className="py-3 pr-4">{campaign.objective}</td>
                      <td className="py-3 pr-4 text-muted-foreground">
                        {formatDate(campaign.createdAt)}
                      </td>
                      <td className="py-3 pr-4">
                        <Badge
                          variant={
                            campaign.status === "Generated"
                              ? "success"
                              : campaign.status === "Archived"
                                ? "secondary"
                                : "warning"
                          }
                        >
                          {campaign.status}
                        </Badge>
                      </td>
                      <td className="py-3 text-right">
                        <Button asChild variant="ghost" size="sm">
                          <Link href={`/dashboard/campaigns/${campaign.id}`}>
                            Open
                          </Link>
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent activity</CardTitle>
            <CardDescription>Workspace actions tracked locally.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {activity.slice(0, 6).map((item) => (
              <div key={item.id} className="flex gap-3">
                <span className="mt-1 size-2 rounded-full bg-primary" />
                <div>
                  <p className="text-sm font-medium">{item.action}</p>
                  <p className="text-sm text-muted-foreground">{item.subject}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {formatDate(item.createdAt)}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-1">
          <CardHeader>
            <CardTitle>Platform Distribution</CardTitle>
            <CardDescription>Campaigns by selected channel.</CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={platformData} dataKey="value" nameKey="name" outerRadius={92}>
                  {platformData.map((entry, index) => (
                    <Cell key={entry.name} fill={chartColors[index % chartColors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Campaign Goal Chart</CardTitle>
            <CardDescription>Objective mix across saved work.</CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={goalData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" radius={[4, 4, 0, 0]} fill="#2557d6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Campaigns per Month</CardTitle>
            <CardDescription>Internal workspace analytics.</CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="campaigns"
                  stroke="#2557d6"
                  fill="#2557d6"
                  fillOpacity={0.16}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Brand profiles</CardTitle>
          <CardDescription>{brands.length} reusable brand profiles.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-3">
          {brands.map((brand) => (
            <div key={brand.id} className="rounded-lg border border-border p-4">
              <p className="font-medium">{brand.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">{brand.industry}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {brand.preferredPlatforms.slice(0, 2).map((platform) => (
                  <Badge key={platform} variant="outline">
                    {platform}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
