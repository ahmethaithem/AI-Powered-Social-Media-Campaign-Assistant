"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Edit3, Plus, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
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
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { demoActivity, demoBrands } from "@/lib/demo-data";
import { storageKeys } from "@/lib/storage-keys";
import { makeId } from "@/lib/utils";
import { brandSchema } from "@/lib/validation/brand";
import { useLocalStorage } from "@/hooks/use-local-storage";
import {
  brandVoices,
  languages,
  platforms,
  type ActivityLogItem,
  type BrandProfile,
  type Platform,
} from "@/types/campaign";

type BrandFormValues = z.infer<typeof brandSchema>;

const emptyBrand: BrandFormValues = {
  name: "",
  industry: "",
  website: "",
  description: "",
  targetAudience: "",
  voice: "Professional",
  primaryProduct: "",
  usp: "",
  preferredPlatforms: ["Instagram"],
  language: "English",
};

export function BrandManager() {
  const [brands, setBrands] = useLocalStorage<BrandProfile[]>(
    storageKeys.brands,
    demoBrands,
  );
  const [activity, setActivity] = useLocalStorage<ActivityLogItem[]>(
    storageKeys.activity,
    demoActivity,
  );
  const [editingId, setEditingId] = useState<string | null>(null);
  const [activeBrandId, setActiveBrandId] = useState<string>(demoBrands[0]?.id ?? "");
  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors },
  } = useForm<BrandFormValues>({
    resolver: zodResolver(brandSchema),
    defaultValues: emptyBrand,
  });

  const activeBrand = useMemo(
    () => brands.find((brand) => brand.id === activeBrandId) ?? brands[0],
    [activeBrandId, brands],
  );
  const selectedPlatforms =
    useWatch({ control, name: "preferredPlatforms" }) ?? [];

  function startEdit(brand: BrandProfile) {
    setEditingId(brand.id);
    reset({
      name: brand.name,
      industry: brand.industry,
      website: brand.website,
      description: brand.description,
      targetAudience: brand.targetAudience,
      voice: brand.voice,
      primaryProduct: brand.primaryProduct,
      usp: brand.usp,
      preferredPlatforms: brand.preferredPlatforms,
      language: brand.language,
    });
  }

  function togglePlatform(platform: Platform) {
    const next = selectedPlatforms.includes(platform)
      ? selectedPlatforms.filter((item) => item !== platform)
      : [...selectedPlatforms, platform];

    setValue("preferredPlatforms", next.length ? next : ["Instagram"], {
      shouldValidate: true,
    });
  }

  function submit(values: BrandFormValues) {
    const now = new Date().toISOString();

    if (editingId) {
      setBrands((current) =>
        current.map((brand) =>
          brand.id === editingId
            ? {
                ...brand,
                ...values,
                website: values.website ?? "",
                updatedAt: now,
              }
            : brand,
        ),
      );
      setActivity([
        {
          id: makeId("activity"),
          action: "Brand Updated",
          subject: values.name,
          createdAt: now,
        },
        ...activity,
      ]);
      toast.success("Brand profile updated.");
    } else {
      const brand: BrandProfile = {
        id: makeId("brand"),
        ...values,
        website: values.website ?? "",
        createdAt: now,
        updatedAt: now,
      };
      setBrands((current) => [brand, ...current]);
      setActivity([
        {
          id: makeId("activity"),
          action: "Brand Created",
          subject: values.name,
          createdAt: now,
        },
        ...activity,
      ]);
      setActiveBrandId(brand.id);
      toast.success("Brand profile created.");
    }

    setEditingId(null);
    reset(emptyBrand);
  }

  function deleteBrand(id: string) {
    if (!window.confirm("Delete this brand profile? Campaigns will keep their saved brand name.")) {
      return;
    }

    setBrands((current) => current.filter((brand) => brand.id !== id));
    const deleted = brands.find((brand) => brand.id === id);
    setActivity([
      {
        id: makeId("activity"),
        action: "Brand Deleted",
        subject: deleted?.name ?? "Brand profile",
        createdAt: new Date().toISOString(),
      },
      ...activity,
    ]);
    if (activeBrandId === id) {
      setActiveBrandId(brands.find((brand) => brand.id !== id)?.id ?? "");
    }
    toast.success("Brand profile deleted.");
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <div className="space-y-4">
        {brands.length ? (
          brands.map((brand) => (
            <Card
              key={brand.id}
              className={
                activeBrand?.id === brand.id ? "border-primary shadow-primary/10" : ""
              }
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <CardTitle>{brand.name}</CardTitle>
                    <CardDescription>{brand.industry}</CardDescription>
                  </div>
                  <Badge variant="outline">{brand.voice}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">
                  {brand.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {brand.preferredPlatforms.map((platform) => (
                    <Badge key={platform} variant="secondary">
                      {platform}
                    </Badge>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setActiveBrandId(brand.id)}
                  >
                    View
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => startEdit(brand)}>
                    <Edit3 className="size-4" />
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => deleteBrand(brand.id)}
                  >
                    <Trash2 className="size-4" />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card>
            <CardContent className="py-10 text-center text-sm text-muted-foreground">
              No brand profiles yet. Create one to reuse brand context in campaigns.
            </CardContent>
          </Card>
        )}
      </div>

      <div className="space-y-6">
        {activeBrand ? (
          <Card>
            <CardHeader>
              <CardTitle>{activeBrand.name}</CardTitle>
              <CardDescription>Reusable brand context for AI generation.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <p className="font-medium">Target audience</p>
                <p className="mt-1 text-muted-foreground">{activeBrand.targetAudience}</p>
              </div>
              <div>
                <p className="font-medium">Primary product</p>
                <p className="mt-1 text-muted-foreground">{activeBrand.primaryProduct}</p>
              </div>
              <div className="sm:col-span-2">
                <p className="font-medium">Unique selling proposition</p>
                <p className="mt-1 text-muted-foreground">{activeBrand.usp}</p>
              </div>
            </CardContent>
          </Card>
        ) : null}

        <Card>
          <CardHeader>
            <CardTitle>{editingId ? "Edit brand profile" : "Create brand profile"}</CardTitle>
            <CardDescription>
              Brand profiles feed reusable context into campaign generation.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleSubmit(submit)}>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Brand Name" error={errors.name?.message}>
                  <Input {...register("name")} />
                </Field>
                <Field label="Industry" error={errors.industry?.message}>
                  <Input {...register("industry")} />
                </Field>
              </div>
              <Field label="Website" error={errors.website?.message}>
                <Input placeholder="https://example.com" {...register("website")} />
              </Field>
              <Field label="Brand Description" error={errors.description?.message}>
                <Textarea {...register("description")} />
              </Field>
              <Field label="Target Audience" error={errors.targetAudience?.message}>
                <Textarea {...register("targetAudience")} />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Brand Voice" error={errors.voice?.message}>
                  <Select {...register("voice")}>
                    {brandVoices.map((voice) => (
                      <option key={voice}>{voice}</option>
                    ))}
                  </Select>
                </Field>
                <Field label="Language" error={errors.language?.message}>
                  <Select {...register("language")}>
                    {languages.map((language) => (
                      <option key={language}>{language}</option>
                    ))}
                  </Select>
                </Field>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Primary Product" error={errors.primaryProduct?.message}>
                  <Input {...register("primaryProduct")} />
                </Field>
                <Field label="Unique Selling Proposition" error={errors.usp?.message}>
                  <Input {...register("usp")} />
                </Field>
              </div>
              <div>
                <Label>Preferred Platforms</Label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {platforms.map((platform) => (
                    <Button
                      key={platform}
                      type="button"
                      size="sm"
                      variant={
                        selectedPlatforms.includes(platform) ? "default" : "outline"
                      }
                      onClick={() => togglePlatform(platform)}
                    >
                      {platform}
                    </Button>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                <Button type="submit">
                  <Plus className="size-4" />
                  {editingId ? "Save changes" : "Create brand"}
                </Button>
                {editingId ? (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setEditingId(null);
                      reset(emptyBrand);
                    }}
                  >
                    Cancel
                  </Button>
                ) : null}
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      {children}
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
    </div>
  );
}
