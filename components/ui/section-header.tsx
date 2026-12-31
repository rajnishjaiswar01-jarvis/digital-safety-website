import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  inverse?: boolean;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  inverse = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "",
        className
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "mb-3 font-mono text-xs font-medium uppercase tracking-[0.12em]",
            inverse ? "text-accent-bright" : "text-accent"
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "font-display text-3xl font-semibold leading-[1.15] tracking-[-0.03em] sm:text-4xl",
          inverse ? "text-fg-inverse" : "text-fg"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-[1.0625rem]",
            inverse ? "text-fg-inverse-muted" : "text-fg-secondary"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
