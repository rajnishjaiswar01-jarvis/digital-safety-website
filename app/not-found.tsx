import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container-editorial max-w-xl text-center">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
          404 · Not Found
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-[-0.03em] text-fg sm:text-5xl">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-fg-secondary">
          The address you entered may have moved or is not part of the Digital
          Safety website.
        </p>
        <div className="mt-8 flex justify-center">
          <ButtonLink href="/" variant="primary" size="lg">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
