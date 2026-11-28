import Link from "next/link";
import { FileText, Play } from "lucide-react";
import type { Resource } from "@/content/landing";

/** Card for a video or article guide. Thumbnails are tinted gradients until real art exists. */
export function ResourceCard({ item }: { item: Resource }) {
  const isVideo = item.kind === "video";
  return (
    <Link href={item.href} className="group flex w-full flex-col gap-4">
      <div
        className={`relative grid w-full place-items-center overflow-hidden rounded-lg ${
          isVideo ? "h-[244px]" : "aspect-[1.3599]"
        }`}
        style={{
          background: `radial-gradient(120% 90% at 20% 10%, hsl(${item.hue} 35% 78%), hsl(${item.hue} 20% 40%))`,
        }}
      >
        <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105" />
        {isVideo ? (
          <>
            <span className="bg-snow relative grid place-items-center rounded-[40px] p-3">
              <Play aria-hidden className="fill-ink text-ink size-5" />
            </span>
            <span className="t-xs absolute right-2 bottom-2 rounded-lg bg-[rgb(14_14_14/0.6)] px-3 py-1 text-white">
              <span className="sr-only">Length </span>
              {item.duration}
            </span>
          </>
        ) : (
          <FileText aria-hidden className="relative size-10 text-white/80" />
        )}
      </div>
      <div
        className={`flex flex-col gap-2 ${isVideo ? "min-h-24" : "min-h-20"}`}
      >
        <h4 className="t-body text-muted group-hover:text-ink transition-colors">
          {item.title}
        </h4>
        <p className="t-small text-subtle line-clamp-2">{item.summary}</p>
      </div>
    </Link>
  );
}
