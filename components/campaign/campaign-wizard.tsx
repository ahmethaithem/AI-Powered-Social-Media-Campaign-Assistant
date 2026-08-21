"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, WandSparkles } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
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
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  defaultPreferences,
  demoActivity,
  demoBrands,
  demoCampaigns,
  demoTemplates,
} from "@/lib/demo-data";
import { storageKeys } from "@/lib/storage-keys";
import { makeId } from "@/lib/utils";
import {
  campaignWizardSchema,
  type CampaignWizardValues,
} from "@/lib/validation/campaign";
import { useLocalStorage } from "@/hooks/use-local-storage";
import {
  brandVoices,
  campaignObjectives,
  contentLengths,
  genders,
  languages,
  platforms,
  type ActivityLogItem,
  type BrandProfile,
  type CampaignRecord,
  type GeneratedCampaign,
  type UserPreference,
} from "@/types/campaign";

const stepTitles = [
  "Brand",
  "Campaign Information",
  "Audience",
  "Content Preferences",
  "Review",
];

const stepFields: Array<Array<keyof CampaignWizardValues>> = [
  ["brandId"],
  ["campaignName", "productOrService", "productDescription", "platform", "objective"],
  ["targetAudience", "ageRange", "gender", "location", "interests", "painPoints"],
  ["tone", "contentLength", "language", "captionVariants", "includeEmojis"],
  [],
];

export function CampaignWizard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const templateApplied = useRef(false);
  const [step, setStep] = useState(0);
  const [generating, setGenerating] = useState(false);
  const [brands] = useLocalStorage<BrandProfile[]>(storageKeys.brands, demoBrands);
  const [campaigns, setCampaigns] = useLocalStorage<CampaignRecord[]>(
    storageKeys.campaigns,
    demoCampaigns,
  );
  const [, setActivity] = useLocalStorage<ActivityLogItem[]>(
    storageKeys.activity,
    demoActivity,
  );
  const [preferences] = useLocalStorage<UserPreference>(
    storageKeys.preferences,
    defaultPreferences,
  );
  const {
    register,
    handleSubmit,
    control,
    getValues,
    setValue,
    trigger,
    formState: { errors, isDirty },
  } = useForm<CampaignWizardValues>({
    resolver: zodResolver(campaignWizardSchema),
    defaultValues: {
      brandId: brands[0]?.id,
      campaignName: "",
      productOrService: "",
      productDescription: "",
      platform: preferences.defaultPlatform,
      objective: "Brand Awareness",
      targetAudience: "",
      ageRange: "25-44",
      gender: "All",
      location: "United States",
      interests: "",
      painPoints: "",
      tone: preferences.defaultTone,
      contentLength: preferences.defaultCaptionLength,
      language: preferences.defaultLanguage,
      captionVariants: 3,
      includeEmojis: preferences.includeEmojis,
    },
  });

  const values = useWatch({ control }) as CampaignWizardValues;
  const selectedBrand = useMemo(
    () => brands.find((brand) => brand.id === values.brandId),
    [brands, values.brandId],
  );

  useEffect(() => {
    const templateId = searchParams.get("template");
    const template = demoTemplates.find((item) => item.id === templateId);

    if (!template || templateApplied.current) {
      return;
    }

    templateApplied.current = true;
    setValue("campaignName", template.name);
    setValue("productOrService", template.suggestedProduct);
    setValue("platform", template.platform);
    setValue("objective", template.objective);
    setValue("tone", template.tone);
    setValue("contentLength", template.contentLength);
    setActivity((current) => [
      {
        id: makeId("activity"),
        action: "Template Used",
        subject: template.name,
        createdAt: new Date().toISOString(),
      },
      ...current,
    ]);
    toast.success(`${template.name} template applied.`);
  }, [searchParams, setActivity, setValue]);

  useEffect(() => {
    if (!selectedBrand) {
      return;
    }

    const current = getValues();

    if (!current.productOrService) {
      setValue("productOrService", selectedBrand.primaryProduct);
    }

    if (!current.targetAudience) {
      setValue("targetAudience", selectedBrand.targetAudience);
    }

    setValue("tone", selectedBrand.voice);
    setValue("language", selectedBrand.language);
    setValue("platform", selectedBrand.preferredPlatforms[0] ?? "Instagram");
  }, [getValues, selectedBrand, setValue]);

  useEffect(() => {
    function beforeUnload(event: BeforeUnloadEvent) {
      if (!isDirty) {
        return;
      }

      event.preventDefault();
    }

    window.addEventListener("beforeunload", beforeUnload);
    return () => window.removeEventListener("beforeunload", beforeUnload);
  }, [isDirty]);

  async function nextStep() {
    const valid = await trigger(stepFields[step]);

    if (!valid) {
      toast.error("Please complete the required fields.");
      return;
    }

    setStep((current) => Math.min(current + 1, stepTitles.length - 1));
  }

  async function submit(input: CampaignWizardValues) {
    setGenerating(true);

    try {
      const response = await fetch("/api/campaigns/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });

      if (response.status === 401) {
        toast.error("Please sign in to generate a campaign.");
        router.push("/login");
        return;
      }

      if (!response.ok) {
        throw new Error("Generation failed.");
      }

      const payload = (await response.json()) as { result: GeneratedCampaign };
      const now = new Date().toISOString();
      const id = makeId("campaign");
      const record: CampaignRecord = {
        id,
        ...input,
        captionVariants: input.captionVariants as 1 | 2 | 3,
        brandName: selectedBrand?.name,
        status: "Generated",
        generated: payload.result,
        favoriteCaptions: [],
        createdAt: now,
        updatedAt: now,
      };

      setCampaigns([record, ...campaigns]);
      setActivity((current) => [
        {
          id: makeId("activity"),
          action: "Campaign Generated",
          subject: input.campaignName,
          createdAt: now,
        },
        ...current,
      ]);
      toast.success("Campaign generated.");
      router.push(`/dashboard/campaigns/${id}`);
    } catch {
      toast.error("Unable to generate the campaign right now.");
    } finally {
      setGenerating(false);
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[280px_1fr]">
      <Card className="h-fit">
        <CardHeader>
          <CardTitle>Campaign Flow</CardTitle>
          <CardDescription>Five focused steps.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {stepTitles.map((title, index) => (
            <button
              key={title}
              type="button"
              className={`flex min-h-11 w-full items-center gap-3 rounded-md px-3 text-left text-sm transition ${
                index === step
                  ? "bg-primary text-primary-foreground"
                  : index < step
                    ? "bg-success/10 text-success"
                    : "text-muted-foreground hover:bg-muted"
              }`}
              onClick={() => setStep(index)}
            >
              <span className="flex size-6 shrink-0 items-center justify-center rounded-md border border-current text-xs">
                {index + 1}
              </span>
              {title}
            </button>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle>{stepTitles[step]}</CardTitle>
              <CardDescription>
                {step === 4
                  ? "Review the campaign inputs before generation."
                  : "Complete the fields below to build a structured AI prompt."}
              </CardDescription>
            </div>
            <Badge variant="outline">Step {step + 1} of 5</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(submit)} className="space-y-6">
            {step === 0 ? (
              <div className="space-y-4">
                <Field label="Select existing brand" error={errors.brandId?.message}>
                  <Select {...register("brandId")}>
                    <option value="">Create without brand</option>
                    {brands.map((brand) => (
                      <option key={brand.id} value={brand.id}>
                        {brand.name}
                      </option>
                    ))}
                  </Select>
                </Field>
                {selectedBrand ? (
                  <div className="rounded-lg border border-border bg-muted/45 p-4">
                    <p className="font-medium">{selectedBrand.name}</p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {selectedBrand.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {selectedBrand.preferredPlatforms.map((platform) => (
                        <Badge key={platform} variant="secondary">
                          {platform}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="rounded-lg border border-dashed border-border p-4 text-sm text-muted-foreground">
                    No brand context will be attached to this campaign.
                  </div>
                )}
              </div>
            ) : null}

            {step === 1 ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Campaign Name" error={errors.campaignName?.message}>
                  <Input {...register("campaignName")} />
                </Field>
                <Field
                  label="Product or Service"
                  error={errors.productOrService?.message}
                >
                  <Input {...register("productOrService")} />
                </Field>
                <div className="sm:col-span-2">
                  <Field
                    label="Product Description"
                    error={errors.productDescription?.message}
                  >
                    <Textarea {...register("productDescription")} />
                  </Field>
                </div>
                <Field label="Social Platform" error={errors.platform?.message}>
                  <Select {...register("platform")}>
                    {platforms.map((platform) => (
                      <option key={platform}>{platform}</option>
                    ))}
                  </Select>
                </Field>
                <Field label="Campaign Objective" error={errors.objective?.message}>
                  <Select {...register("objective")}>
                    {campaignObjectives.map((objective) => (
                      <option key={objective}>{objective}</option>
                    ))}
                  </Select>
                </Field>
              </div>
            ) : null}

            {step === 2 ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Field
                    label="Target Audience Description"
                    error={errors.targetAudience?.message}
                  >
                    <Textarea {...register("targetAudience")} />
                  </Field>
                </div>
                <Field label="Age Range" error={errors.ageRange?.message}>
                  <Input placeholder="25-44" {...register("ageRange")} />
                </Field>
                <Field label="Gender" error={errors.gender?.message}>
                  <Select {...register("gender")}>
                    {genders.map((gender) => (
                      <option key={gender}>{gender}</option>
                    ))}
                  </Select>
                </Field>
                <Field label="Location" error={errors.location?.message}>
                  <Input {...register("location")} />
                </Field>
                <Field label="Interests" error={errors.interests?.message}>
                  <Input {...register("interests")} />
                </Field>
                <div className="sm:col-span-2">
                  <Field
                    label="Customer Pain Points"
                    error={errors.painPoints?.message}
                  >
                    <Textarea {...register("painPoints")} />
                  </Field>
                </div>
              </div>
            ) : null}

            {step === 3 ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Tone of Voice" error={errors.tone?.message}>
                  <Select {...register("tone")}>
                    {brandVoices.map((tone) => (
                      <option key={tone}>{tone}</option>
                    ))}
                  </Select>
                </Field>
                <Field label="Content Length" error={errors.contentLength?.message}>
                  <Select {...register("contentLength")}>
                    {contentLengths.map((length) => (
                      <option key={length}>{length}</option>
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
                <Field
                  label="Number of caption variants"
                  error={errors.captionVariants?.message}
                >
                  <Select {...register("captionVariants", { valueAsNumber: true })}>
                    {[1, 2, 3].map((count) => (
                      <option key={count} value={count}>
                        {count}
                      </option>
                    ))}
                  </Select>
                </Field>
                <div className="flex items-center justify-between rounded-lg border border-border p-4 sm:col-span-2">
                  <div>
                    <Label>Include emojis</Label>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Adds emoji guidance to generated captions when appropriate.
                    </p>
                  </div>
                  <Switch
                    checked={values.includeEmojis}
                    onCheckedChange={(checked) =>
                      setValue("includeEmojis", checked, { shouldDirty: true })
                    }
                  />
                </div>
              </div>
            ) : null}

            {step === 4 ? <Review values={values} brandName={selectedBrand?.name} /> : null}

            <div className="flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:justify-between">
              <Button
                type="button"
                variant="outline"
                disabled={step === 0 || generating}
                onClick={() => setStep((current) => Math.max(current - 1, 0))}
              >
                Back
              </Button>
              {step < 4 ? (
                <Button type="button" onClick={nextStep}>
                  Continue
                </Button>
              ) : (
                <Button type="submit" disabled={generating}>
                  {generating ? <Loader2 className="size-4 animate-spin" /> : <WandSparkles className="size-4" />}
                  Generate Campaign with AI
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

function Review({
  values,
  brandName,
}: {
  values: CampaignWizardValues;
  brandName?: string;
}) {
  const rows = [
    ["Brand", brandName ?? "No brand selected"],
    ["Campaign", values.campaignName || "Not set"],
    ["Product", values.productOrService || "Not set"],
    ["Platform", values.platform],
    ["Objective", values.objective],
    ["Audience", values.targetAudience || "Not set"],
    ["Location", values.location || "Not set"],
    ["Tone", values.tone],
    ["Language", values.language],
    ["Caption variants", String(values.captionVariants)],
    ["Include emojis", values.includeEmojis ? "Yes" : "No"],
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {rows.map(([label, value]) => (
        <div key={label} className="rounded-lg border border-border p-4">
          <p className="text-xs font-medium uppercase text-muted-foreground">
            {label}
          </p>
          <p className="mt-2 text-sm font-medium">{value}</p>
        </div>
      ))}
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
