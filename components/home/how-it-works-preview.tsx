import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HOW_IT_WORKS_STEPS } from "@/config/features";
import { SectionHeader } from "@/components/ui/section-header";

export function HowItWorksPreview() {
  return (
    <section className="border-b border-line bg-canvas py-20 sm:py-24">
      <div className="container-editorial">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="How It Works"
            title="Straightforward setup. Explicit system permissions."
            description="Every signal Digital Safety reads starts with an Android permission you approve — and optional tracking stays off unless you choose it."
          />
          <Link
            href="/how-it-works"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
          >
            <span>Explore permissions &amp; flow</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <li
              key={item.step}
              className="surface-card flex flex-col rounded-2xl p-6"
            >
              <span className="font-mono text-xs font-medium text-accent">
                Step {item.step}
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold tracking-[-0.02em] text-fg">
                {item.title}
              </h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-fg-secondary">
                {item.description}
              </p>
              <p className="mt-5 border-t border-line pt-3 font-mono text-[11px] text-fg-muted">
                {item.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
