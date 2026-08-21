import { Badge } from "@/components/ui/badge";

const previewRows = [
  ["Luma Fashion", "Instagram", "Product Launch", "Generated"],
  ["Urban Brew Coffee", "TikTok", "Engagement", "Generated"],
  ["NovaTech", "LinkedIn", "Leads", "Draft"],
];

export function DashboardPreview() {
  return (
    <div className="relative overflow-hidden rounded-lg border border-border bg-card shadow-2xl shadow-primary/10">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="size-2.5 rounded-full bg-destructive" />
        <span className="size-2.5 rounded-full bg-warning" />
        <span className="size-2.5 rounded-full bg-success" />
        <span className="ml-3 text-xs font-medium text-muted-foreground">
          campaign workspace
        </span>
      </div>
      <div className="grid gap-0 md:grid-cols-[190px_1fr]">
        <aside className="hidden border-r border-border bg-muted/45 p-4 md:block">
          <div className="mb-5 h-8 rounded-md bg-background" />
          {["Overview", "Create", "Campaigns", "Brands", "Analytics"].map(
            (item, index) => (
              <div
                key={item}
                className={`mb-2 rounded-md px-3 py-2 text-xs ${
                  index === 1
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground"
                }`}
              >
                {item}
              </div>
            ),
          )}
        </aside>
        <section className="p-4 sm:p-6">
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <div className="text-xs font-medium text-muted-foreground">
                AI campaign package
              </div>
              <h3 className="mt-1 text-xl font-semibold">
                Autumn drop awareness
              </h3>
            </div>
            <Badge variant="success">Ready to publish</Badge>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ["Captions", "3 variants"],
              ["Hashtags", "18 curated"],
              ["Best window", "Wed 7 PM"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg border border-border p-3">
                <div className="text-xs text-muted-foreground">{label}</div>
                <div className="mt-1 text-sm font-semibold">{value}</div>
              </div>
            ))}
          </div>
          <div className="mt-5 space-y-3">
            {previewRows.map((row) => (
              <div
                key={row[0]}
                className="grid grid-cols-2 gap-3 rounded-lg border border-border bg-background/70 p-3 text-xs sm:grid-cols-4"
              >
                {row.map((cell, index) => (
                  <span
                    key={cell}
                    className={index === 3 ? "font-medium text-primary" : ""}
                  >
                    {cell}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
