import { BrandMark } from "@/components/layout/Logo";
import { brand } from "@/content/landing";

/** Endless strip of the tagline. The second copy is hidden from screen readers. */
export function Marquee() {
  const items = Array.from({ length: 6 }, () => brand.tagline);
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0">
      {items.map((t, i) => (
        <li
          key={i}
          aria-hidden={i > 0 || undefined}
          className="t-body-lg text-faint flex items-center gap-8 p-6 whitespace-nowrap"
        >
          <BrandMark className="h-[26px] w-[18px] [&_ellipse]:fill-[#616a75]" />
          {t}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="bg-night-raised overflow-hidden">
      <div className="animate-marquee flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
