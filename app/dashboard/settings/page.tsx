import { PageHeader } from "@/components/dashboard/page-header";
import { SettingsForm } from "@/components/settings/settings-form";

export const metadata = {
  title: "Settings",
};

export default function SettingsPage() {
  return (
    <>
      <PageHeader
        title="Settings"
        description="Manage account, appearance, AI preferences, default campaign settings, language, and demo workspace data."
      />
      <SettingsForm />
    </>
  );
}
