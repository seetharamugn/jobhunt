import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { StripeField } from "@/components/ui/StripeField";
import { WordReveal } from "@/components/ui/WordReveal";
import { hero } from "@/content/landing";

const avatars = [
  { initials: "AK", bg: "#1f2124" },
  { initials: "MR", bg: "#616a75" },
  { initials: "JT", bg: "#87909b" },
  { initials: "SL", bg: "#abb1ba" },
];

/**
 * Full-height hero. It is sticky, so the rest of the page slides up over it.
 * Background: vertical bands tinted with the accent.
 */
export function Hero() {
  return (
    <section className="section-x tab:py-[120px] sticky top-0 z-0 flex h-svh min-h-[600px] items-center justify-center overflow-hidden py-[120px]">
      <StripeField tint="var(--accent)" />

      <div className="pointer-events-none relative flex w-full max-w-[1000px] flex-col items-center gap-4 text-center">
        <Reveal className="flex items-center gap-2 p-2">
          <div className="flex">
            {avatars.map((a) => (
              <span
                key={a.initials}
                aria-hidden
                className="grid size-5 place-items-center rounded-full text-[7px] font-bold text-white"
                style={{ background: a.bg }}
              >
                {a.initials}
              </span>
            ))}
          </div>
          <span className="t-small whitespace-nowrap text-white">
            {hero.proof}
          </span>
        </Reveal>

        <div className="tab:pb-10 desk:pb-0 flex w-full flex-col items-center gap-6 pb-10">
          <WordReveal
            as="h1"
            lines={hero.headline}
            className="t-hero text-surface"
            delay={0.15}
          />

          <Reveal
            delay={0.5}
            className="flex w-full max-w-[360px] flex-col items-center gap-4"
          >
            <p className="t-lead text-surface">{hero.subhead}</p>
            <Button
              href={hero.cta.href}
              variant="light"
              className="tab:h-14 pointer-events-auto h-12 w-[148px]"
            >
              {hero.cta.label}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
