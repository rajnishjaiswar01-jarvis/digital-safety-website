import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <span
      className={cn(
        "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-ink text-fg-inverse shadow-xs",
        className
      )}
      aria-hidden="true"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 3.25L5.25 6.1V11.6C5.25 16.05 8.12 20.08 12 21.25C15.88 20.08 18.75 16.05 18.75 11.6V6.1L12 3.25Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="11.75" r="2.75" stroke="#5fb8b2" strokeWidth="1.75" />
      </svg>
    </span>
  );
}
