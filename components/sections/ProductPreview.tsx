import {
  Bookmark,
  Briefcase,
  Home,
  MapPin,
  Search,
  Settings,
} from "lucide-react";
import { BrandMark } from "@/components/layout/Logo";
import { Button } from "@/components/ui/Button";
import { Reveal, ScaleIn } from "@/components/ui/Reveal";
import { StripeField } from "@/components/ui/StripeField";
import { WordReveal } from "@/components/ui/WordReveal";
import { brand, featured, productPreview } from "@/content/landing";

const rows = [
  ...featured.jobs,
  { title: "Data Analyst", company: "Fieldnote", location: "Berlin" },
  { title: "Support Lead", company: "Harbor", location: "Remote, Americas" },
  { title: "iOS Developer", company: "Pocketful", location: "London, hybrid" },
];

const menu = [
  { Icon: Home, label: "Home" },
  { Icon: Search, label: "Find roles" },
  { Icon: Bookmark, label: "Saved" },
  { Icon: Briefcase, label: "Applications" },
  { Icon: Settings, label: "Settings" },
];

/** A drawn (not screenshotted) preview of the candidate dashboard. */
function DashboardMock() {
  return (
    <div
      aria-hidden
      className="bg-surface flex aspect-[1.5686] w-full overflow-hidden rounded-lg text-left"
    >
      <aside className="border-line-soft bg-page tab:flex hidden w-[22%] flex-col gap-1 border-r p-4">
        <div className="text-ink mb-4 flex items-center gap-2 text-sm font-bold">
          <BrandMark className="h-4 w-3" />
          {brand.name}
        </div>
        {menu.map(({ Icon, label }, i) => (
          <div
            key={label}
            className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs font-semibold ${
              i === 1 ? "bg-night text-white" : "text-muted"
            }`}
          >
            <Icon className="size-3.5" />
            {label}
          </div>
        ))}
      </aside>
      <div className="tab:p-6 flex flex-1 flex-col gap-3 p-3">
        <div className="border-line text-subtle flex items-center gap-2 rounded-full border px-3 py-2 text-xs">
          <Search className="size-3.5" /> Search roles, companies or skills
        </div>
        <div className="flex gap-2">
          {["Remote", "Visa support", "Full time"].map((f) => (
            <span
              key={f}
              className="border-line text-muted rounded-lg border px-2 py-1 text-[10px] font-semibold"
            >
              {f}
            </span>
          ))}
        </div>
        <div className="divide-line-soft border-line-soft flex flex-col divide-y rounded-xl border">
          {rows.map((r) => (
            <div key={r.title} className="flex items-center gap-3 px-3 py-2.5">
              <span className="bg-page text-muted grid size-7 shrink-0 place-items-center rounded-md text-[10px] font-bold">
                {r.company[0]}
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-ink truncate text-xs font-bold">
                  {r.title}
                </div>
                <div className="text-subtle flex items-center gap-1 truncate text-[10px]">
                  {r.company} · <MapPin className="size-2.5" /> {r.location}
                </div>
              </div>
              <span className="bg-accent tab:inline hidden rounded-full px-3 py-1 text-[10px] font-bold text-white">
                Apply
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProductPreview() {
  return (
    <section className="bg-night tab:px-[120px] relative flex flex-col items-center gap-16 overflow-hidden px-4 py-[120px]">
      <StripeField tint="var(--night)" />
      <div className="relative flex w-full max-w-[600px] flex-col items-center gap-4 text-center">
        <WordReveal
          lines={[productPreview.headline]}
          className="t-h2 text-surface w-full"
        />
        <Reveal delay={0.2} className="flex w-full max-w-[400px] gap-2 px-10">
          <Button
            href={productPreview.login.href}
            variant="outline-dark"
            className="flex-1"
          >
            {productPreview.login.label}
          </Button>
          <Button
            href={productPreview.signup.href}
            variant="primary"
            className="flex-1"
          >
            {productPreview.signup.label}
          </Button>
        </Reveal>
      </div>
      <ScaleIn from={1.15} className="relative w-full max-w-[1000px]">
        <DashboardMock />
      </ScaleIn>
    </section>
  );
}
