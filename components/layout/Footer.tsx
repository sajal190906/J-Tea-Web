import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          {/* Brand Summary */}
          <div className="max-w-sm space-y-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-display text-base font-bold tracking-tight text-foreground"
            >
              <span
                className="inline-block size-2.5 rounded-full bg-brand"
                aria-hidden="true"
              />
              <span>{siteConfig.name}</span>
            </Link>
            <p className="text-sm leading-relaxed text-muted">
              Campus social &amp; academic Android app built exclusively for
              verified JIIT students (
              <span className="font-medium text-foreground">
                {siteConfig.campusDomain}
              </span>
              ).
            </p>
          </div>

          {/* Footer Navigation */}
          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            {siteConfig.footerLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted transition-colors hover:text-brand"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Community Disclaimer */}
        <div className="mt-8 border-t border-border pt-6">
          <p className="text-xs leading-relaxed text-muted">
            {siteConfig.disclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
}
