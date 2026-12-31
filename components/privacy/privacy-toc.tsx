import type { PrivacySectionItem } from "@/config/privacy";

interface PrivacyTocProps {
  sections: PrivacySectionItem[];
}

export function PrivacyToc({ sections }: PrivacyTocProps) {
  return (
    <nav aria-label="Privacy document sections" className="surface-card rounded-2xl p-5">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-fg-muted">
        On this page
      </p>
      <ul className="mt-4 space-y-1.5">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className="block rounded-lg px-2.5 py-1.5 text-sm text-fg-secondary transition-colors hover:bg-subtle hover:text-fg"
            >
              {section.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
