import { TemplateGallery } from "@/components/templates/template-gallery";
import { PageHeader } from "@/components/dashboard/page-header";

export const metadata = {
  title: "Templates",
};

export default function TemplatesPage() {
  return (
    <>
      <PageHeader
        title="Templates"
        description="Reusable campaign templates prefill key fields for launch, retail, local promotion, lead generation, event, and service campaigns."
      />
      <TemplateGallery />
    </>
  );
}
