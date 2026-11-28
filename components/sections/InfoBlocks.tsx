import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { StarBadge } from "@/components/ui/StarBadge";
import { WordReveal } from "@/components/ui/WordReveal";
import { infoA, infoB } from "@/content/landing";

export function InfoBlocks() {
  return (
    <>
      <section className="section-x py-[120px]">
        <div className="tab:flex-col desk:flex-row mx-auto flex max-w-[1000px] flex-col items-start gap-16">
          <WordReveal
            lines={[infoA.headline]}
            className="t-display text-ink desk:flex-1 w-full"
          />
          <Reveal className="desk:max-w-[300px] flex w-full flex-col items-start gap-[45px]">
            <p className="t-body-lg text-muted">{infoA.body}</p>
            <Button
              href={infoA.cta.href}
              variant="outline-light"
              arrow
              className="w-40"
            >
              {infoA.cta.label}
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="section-x py-[120px]">
        <div className="desk:flex-row mx-auto flex max-w-[1000px] flex-col-reverse items-start justify-between gap-16">
          <Reveal className="desk:w-[300px] desk:self-stretch flex w-full flex-col justify-between gap-16">
            <div className="flex max-w-[300px] flex-col items-start gap-[45px]">
              <p className="t-body text-muted">{infoB.body}</p>
              <Button
                href={infoB.cta.href}
                variant="outline-light"
                arrow
                className="w-40"
              >
                {infoB.cta.label}
              </Button>
            </div>
            <StarBadge className="size-[170px]" />
          </Reveal>
          <WordReveal
            lines={[infoB.headline]}
            className="t-display text-ink desk:max-w-[500px] w-full"
          />
        </div>
      </section>
    </>
  );
}
