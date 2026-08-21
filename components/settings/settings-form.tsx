"use client";

import { useTheme } from "next-themes";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  defaultPreferences,
  demoActivity,
  demoBrands,
  demoCampaigns,
} from "@/lib/demo-data";
import { storageKeys } from "@/lib/storage-keys";
import { useLocalStorage } from "@/hooks/use-local-storage";
import {
  brandVoices,
  contentLengths,
  languages,
  platforms,
  type UserPreference,
} from "@/types/campaign";

export function SettingsForm() {
  const { theme, setTheme } = useTheme();
  const [preferences, setPreferences] = useLocalStorage<UserPreference>(
    storageKeys.preferences,
    defaultPreferences,
  );

  function resetDemoData() {
    if (!window.confirm("Reset all local demo data?")) {
      return;
    }

    window.localStorage.setItem(storageKeys.brands, JSON.stringify(demoBrands));
    window.localStorage.setItem(storageKeys.campaigns, JSON.stringify(demoCampaigns));
    window.localStorage.setItem(storageKeys.activity, JSON.stringify(demoActivity));
    window.localStorage.setItem(
      storageKeys.preferences,
      JSON.stringify(defaultPreferences),
    );
    setPreferences(defaultPreferences);
    toast.success("Demo workspace reset.");
    window.location.reload();
  }

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Account</CardTitle>
          <CardDescription>Workspace identity for the demo user.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <ReadonlyField label="Name" value="Maya Chen" />
          <ReadonlyField label="Email" value="demo@campaignpilot.ai" />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>Theme preference persists on this device.</CardDescription>
        </CardHeader>
        <CardContent>
          <Label htmlFor="theme">Theme</Label>
          <Select
            id="theme"
            className="mt-2"
            value={theme ?? "system"}
            onChange={(event) => setTheme(event.target.value)}
          >
            <option value="system">System</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </Select>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>AI Preferences</CardTitle>
          <CardDescription>Defaults applied when creating new campaigns.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <SettingSelect
            label="Default platform"
            value={preferences.defaultPlatform}
            options={platforms}
            onChange={(value) =>
              setPreferences({ ...preferences, defaultPlatform: value })
            }
          />
          <SettingSelect
            label="Default tone"
            value={preferences.defaultTone}
            options={brandVoices}
            onChange={(value) =>
              setPreferences({ ...preferences, defaultTone: value })
            }
          />
          <SettingSelect
            label="Default caption length"
            value={preferences.defaultCaptionLength}
            options={contentLengths}
            onChange={(value) =>
              setPreferences({ ...preferences, defaultCaptionLength: value })
            }
          />
          <SettingSelect
            label="Default language"
            value={preferences.defaultLanguage}
            options={languages}
            onChange={(value) =>
              setPreferences({ ...preferences, defaultLanguage: value })
            }
          />
          <div className="flex items-center justify-between rounded-lg border border-border p-4 sm:col-span-2">
            <div>
              <Label>Emoji preference</Label>
              <p className="mt-1 text-sm text-muted-foreground">
                Include emoji guidance in new campaign generations.
              </p>
            </div>
            <Switch
              checked={preferences.includeEmojis}
              onCheckedChange={(checked) =>
                setPreferences({ ...preferences, includeEmojis: checked })
              }
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Default Campaign Settings</CardTitle>
          <CardDescription>Fast-start values for the creation wizard.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm leading-6 text-muted-foreground">
            These preferences are stored locally for the portfolio demo. In a
            production deployment they can be saved to the UserPreference model.
          </p>
          <Button
            variant="outline"
            onClick={() => {
              setPreferences(defaultPreferences);
              toast.success("Defaults restored.");
            }}
          >
            Restore defaults
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Language</CardTitle>
          <CardDescription>Campaign output language preference.</CardDescription>
        </CardHeader>
        <CardContent>
          <SettingSelect
            label="Preferred language"
            value={preferences.defaultLanguage}
            options={languages}
            onChange={(value) =>
              setPreferences({ ...preferences, defaultLanguage: value })
            }
          />
        </CardContent>
      </Card>

      <Card className="border-destructive/40">
        <CardHeader>
          <CardTitle>Danger Zone</CardTitle>
          <CardDescription>Reset local demo data on this device.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="destructive" onClick={resetDemoData}>
            Reset demo workspace
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

function ReadonlyField({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border p-4">
      <p className="text-xs font-medium uppercase text-muted-foreground">{label}</p>
      <p className="mt-2 text-sm font-medium">{value}</p>
    </div>
  );
}

function SettingSelect<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly T[];
  onChange: (value: T) => void;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Select value={value} onChange={(event) => onChange(event.target.value as T)}>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </Select>
    </div>
  );
}
