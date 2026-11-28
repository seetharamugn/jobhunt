import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ResourceCard } from "@/components/ui/ResourceCard";
import { WordReveal } from "@/components/ui/WordReveal";
import { resources } from "@/content/landing";

export function Resources() {
  return (
    <section
      id="resources"
      className="tab:p-[120px] flex scroll-mt-20 flex-col items-center gap-16 p-4"
    >
      <div className="flex w-full flex-col items-center gap-4 text-center">
        <WordReveal
          lines={[resources.headline]}
          className="t-h2 text-ink w-full max-w-[600px]"
        />
        <Reveal delay={0.2}>
          <Button
            href={resources.cta.href}
            variant="outline-light"
            className="w-40"
          >
            {resources.cta.label}
          </Button>
        </Reveal>
      </div>

      <div className="flex w-full max-w-[1000px] flex-col gap-4">
        <Reveal className="border-line flex flex-col gap-5 border-b pb-5">
          <h3 className="t-label text-ink">Video Resources</h3>
          <div className="tab:grid-cols-2 grid gap-5">
            {resources.videos.map((v) => (
              <ResourceCard key={v.href} item={v} />
            ))}
          </div>
        </Reveal>
        <Reveal className="flex flex-col gap-5">
          <h3 className="t-label text-ink">Career Notes</h3>
          <div className="tab:grid-cols-3 grid gap-5">
            {resources.articles.map((a) => (
              <ResourceCard key={a.href} item={a} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
