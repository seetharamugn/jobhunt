import Link from "next/link";
import { cacheLife } from "next/cache";
import { Logo } from "./Logo";
import { brand, footer } from "@/content/landing";

/** Year for the copyright line, refreshed daily so it rolls over without a redeploy. */
async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const linkClass = "t-body text-surface transition-colors hover:text-accent";
  return (
    <footer className="bg-night tab:px-20 desk:px-[120px] relative z-10 flex justify-center px-5 py-20">
      <div className="flex w-full max-w-[1000px] flex-col gap-24">
        <div className="tab:flex-row tab:items-center flex flex-col items-start justify-between gap-16">
          <Logo size="lg" />
          <div className="tab:flex-row tab:gap-14 flex flex-col gap-10">
            <ul className="flex flex-col gap-5">
              {footer.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="flex flex-col gap-5">
              {footer.social.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="t-small text-surface">
          © {await currentYear()} {brand.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
