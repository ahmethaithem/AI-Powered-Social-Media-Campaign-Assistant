"use client";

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
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { demoBrands, demoCampaigns } from "@/lib/demo-data";
import { storageKeys } from "@/lib/storage-keys";
import { useLocalStorage } from "@/hooks/use-local-storage";
import type { BrandProfile, CampaignRecord } from "@/types/campaign";

const colors = ["#2557d6", "#12b76a", "#f79009", "#7c3aed", "#0ea5e9"];

function aggregate(values: string[]) {
  return Object.entries(
    values.reduce<Record<string, number>>((acc, value) => {
      acc[value] = (acc[value] ?? 0) + 1;
      return acc;
    }, {}),
  ).map(([name, value]) => ({ name, value }));
}

function topValue(data: Array<{ name: string; value: number }>) {
  return data.sort((a, b) => b.value - a.value)[0]?.name ?? "None";
}

export function AnalyticsDashboard() {
  const [campaigns] = useLocalStorage<CampaignRecord[]>(
    storageKeys.campaigns,
    demoCampaigns,
  );
  const [brands] = useLocalStorage<BrandProfile[]>(storageKeys.brands, demoBrands);
  const platformData = aggregate(campaigns.map((campaign) => campaign.platform));
  const objectiveData = aggregate(campaigns.map((campaign) => campaign.objective));
  const brandData = aggregate(
    campaigns.map((campaign) => campaign.brandName ?? "No brand"),
  );
  const monthlyData = [
    { month: "Mar", campaigns: 4 },
    { month: "Apr", campaigns: 7 },
    { month: "May", campaigns: 6 },
    { month: "Jun", campaigns: 10 },
    { month: "Jul", campaigns: 12 },
    { month: "Aug", campaigns: campaigns.length },
  ];
  const metrics = [
    ["Total Campaigns", campaigns.length],
    ["AI Generations", campaigns.filter((campaign) => campaign.generated).length],
    ["Most Used Platform", topValue(platformData)],
    ["Most Used Objective", topValue(objectiveData)],
    ["Brands Created", brands.length],
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-border bg-muted/45 p-4">
        <Badge variant="secondary">Internal workspace analytics</Badge>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          These charts summarize activity inside CampaignPilot AI. They do not
          represent Instagram, TikTok, Facebook, LinkedIn, or X engagement.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {metrics.map(([label, value]) => (
          <Card key={label}>
            <CardHeader>
              <CardDescription>{label}</CardDescription>
              <CardTitle className="text-2xl">{value}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Monthly campaign creation</CardTitle>
            <CardDescription>Campaigns per month in this workspace.</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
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
        <Card>
          <CardHeader>
            <CardTitle>Most active brands</CardTitle>
            <CardDescription>Campaign count by brand profile.</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={brandData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" radius={[4, 4, 0, 0]} fill="#12b76a" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Platform distribution</CardTitle>
            <CardDescription>Campaigns by selected platform.</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={platformData} dataKey="value" nameKey="name" outerRadius={105}>
                  {platformData.map((entry, index) => (
                    <Cell key={entry.name} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Campaign goal distribution</CardTitle>
            <CardDescription>Objectives selected during creation.</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={objectiveData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" radius={[4, 4, 0, 0]} fill="#7c3aed" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
