"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { demoTemplates } from "@/lib/demo-data";

export function TemplateGallery() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {demoTemplates.map((template) => (
        <Card key={template.id} className="flex flex-col">
          <CardHeader>
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="rounded-md bg-secondary p-2 text-primary">
                <Sparkles className="size-4" />
              </div>
              <Badge variant="outline">{template.category}</Badge>
            </div>
            <CardTitle>{template.name}</CardTitle>
            <CardDescription>{template.description}</CardDescription>
          </CardHeader>
          <CardContent className="mt-auto space-y-4">
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">{template.platform}</Badge>
              <Badge variant="outline">{template.objective}</Badge>
              <Badge variant="outline">{template.tone}</Badge>
            </div>
            <Button asChild className="w-full">
              <Link href={`/dashboard/campaigns/create?template=${template.id}`}>
                Use template
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
