import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { BrandMark } from "@/components/ui/brand-mark";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface">
      <div className="container-editorial py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-fg transition-opacity hover:opacity-85"
            >
              <BrandMark />
              <span className="font-display text-base font-semibold tracking-[-0.02em]">
                {SITE_CONFIG.name}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-fg-secondary">
              {SITE_CONFIG.shortDescription}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-amber-border bg-amber-bg px-3 py-1 text-xs font-medium text-amber-fg">
              <span
                className="h-1.5 w-1.5 rounded-full bg-amber-fg"
                aria-hidden="true"
              />
              <span>
                Milestone {SITE_CONFIG.milestone} · Public APK pending
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            {SITE_CONFIG.footerColumns.map((column) => (
              <div key={column.title}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-fg">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-fg-secondary transition-colors hover:text-fg"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-fg">
                Project
              </h3>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a
                    href={SITE_CONFIG.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-fg-secondary transition-colors hover:text-fg"
                  >
                    <span>Android Repo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <Link
                    href="/about#support"
                    className="text-sm text-fg-secondary transition-colors hover:text-fg"
                  >
                    Support Contact
                  </Link>
                </li>
                {SITE_CONFIG.socialLinks
                  .filter((s) => s.configured)
                  .map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-fg-secondary transition-colors hover:text-fg"
                      >
                        <span>{social.label}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-fg-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE_CONFIG.name}. An independent Android software project.
          </p>
          <p>
            Direct downloads will be served here once a signed release is verified.
          </p>
        </div>
      </div>
    </footer>
  );
}
