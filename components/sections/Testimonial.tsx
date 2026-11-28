import { Reveal, ScaleIn } from "@/components/ui/Reveal";
import { WordReveal } from "@/components/ui/WordReveal";
import { BrandMark } from "@/components/layout/Logo";
import { testimonial } from "@/content/landing";

/**
 * Tall backdrop that fades into the page, with the headline and quote at the
 * bottom. The backdrop is a soft abstract placeholder; swap in a licensed
 * photo when one is chosen.
 */
export function Testimonial() {
  return (
    <section className="section-x tab:items-center tab:pb-[120px] relative flex h-[1021px] flex-col items-start justify-end overflow-hidden pt-[120px] pb-16">
      <ScaleIn
        from={1.15}
        className="absolute top-0 left-1/2 h-full w-full max-w-[1200px] -translate-x-1/2 [mask-image:linear-gradient(#000_50%,transparent_100%)]"
      >
        <div
          aria-hidden
          className="relative h-full w-full overflow-hidden"
          style={{
            background:
              "radial-gradient(40% 45% at 50% 34%, #cfd3d8 0%, #b7bcc3 40%, transparent 70%), radial-gradient(60% 50% at 50% 100%, #9aa1aa 0%, transparent 70%), linear-gradient(180deg, #e9ebee 0%, #dde0e4 100%)",
          }}
        >
          <div className="absolute top-[14%] left-1/2 h-[46%] w-[30%] -translate-x-1/2 rounded-[50%] bg-[#c3c8cf]" />
          <div className="absolute top-[52%] left-1/2 h-[60%] w-[62%] -translate-x-1/2 rounded-t-[50%] bg-[#aeb4bc]" />
        </div>
      </ScaleIn>

      <div className="desk:flex-row desk:items-end relative flex w-full max-w-[1000px] flex-col items-start justify-between gap-10">
        <WordReveal
          lines={[testimonial.headline]}
          className="t-h2 text-ink tab:w-[384px] w-full"
        />
        <Reveal
          delay={0.2}
          className="desk:max-w-[500px] flex w-full flex-1 flex-col gap-12"
        >
          <BrandMark className="h-[39px] w-[26px] [&_ellipse]:fill-[#1f2124]" />
          <div className="flex flex-col gap-6">
            <blockquote className="t-body-lg text-ink">
              “{testimonial.quote}”
            </blockquote>
            <p className="t-small text-ink">{testimonial.attribution}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
