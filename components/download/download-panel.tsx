"use client";

import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Lock,
  ShieldCheck,
  Smartphone,
  Terminal,
} from "lucide-react";
import type { PublicReleaseInfo } from "@/config/release";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { cn } from "@/lib/utils";

interface DownloadPanelProps {
  release: PublicReleaseInfo;
  formattedDate: string | null;
}

type OsTab = "powershell" | "macos" | "linux";

export function DownloadPanel({ release, formattedDate }: DownloadPanelProps) {
  const [osTab, setOsTab] = useState<OsTab>("powershell");

  const isReady =
    release.isPublicReleaseVerified &&
    Boolean(release.downloadEndpoint) &&
    Boolean(release.sha256Checksum);

  const fileNamePlaceholder = release.apkFileName || "digital-safety.apk";

  const commands: Record<OsTab, string> = {
    powershell: `Get-FileHash .\\${fileNamePlaceholder} -Algorithm SHA256`,
    macos: `shasum -a 256 ${fileNamePlaceholder}`,
    linux: `sha256sum ${fileNamePlaceholder}`,
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Main release card */}
      <div className="space-y-6 lg:col-span-7">
        <div className="surface-card rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.1em] text-fg-muted">
                Direct Android APK
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold tracking-[-0.025em] text-fg">
                {isReady && release.latestStableVersion
                  ? `Digital Safety ${release.latestStableVersion}`
                  : "Public release not yet available"}
              </h2>
            </div>
            <Badge tone={isReady ? "ok" : "amber"}>
              {isReady ? "Verified Signed Release" : "Download Disabled"}
            </Badge>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-fg-secondary">
            {release.releaseNotesSummary}
          </p>

          {/* Status notice */}
          {!isReady ? (
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-border bg-amber-bg/75 p-4">
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-amber-fg"
                aria-hidden="true"
              />
              <div className="text-sm leading-relaxed text-amber-fg">
                <p className="font-semibold">
                  Not available for public download yet
                </p>
                <p className="mt-1">
                  The download button stays disabled until a signed APK, release
                  date, file size, and valid SHA-256 checksum are verified and
                  configured in release metadata.
                </p>
              </div>
            </div>
          ) : (
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-ok-border bg-ok-bg/75 p-4">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-ok-fg"
                aria-hidden="true"
              />
              <div className="text-sm leading-relaxed text-ok-fg">
                <p className="font-semibold">Signed release verified</p>
                <p className="mt-1">
                  Served directly from this website. Compare the downloaded file
                  against the SHA-256 checksum below before installing.
                </p>
              </div>
            </div>
          )}

          {/* Metadata grid */}
          <dl className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-line bg-canvas p-5 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-fg-muted">
                Latest Stable
              </dt>
              <dd className="mt-1 font-mono text-sm font-medium text-fg tabular-nums">
                {release.latestStableVersion ?? "Pending"}
              </dd>
              {!release.latestStableVersion ? (
                <p className="mt-0.5 text-[11px] text-fg-muted">
                  Dev milestone: {release.developmentMilestone}
                </p>
              ) : null}
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-fg-muted">
                Release Date
              </dt>
              <dd className="mt-1 text-sm font-medium text-fg">
                {formattedDate ?? "Pending release"}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-fg-muted">
                APK File Size
              </dt>
              <dd className="mt-1 font-mono text-sm font-medium text-fg tabular-nums">
                {release.apkFileSizeLabel ?? "Pending signed build"}
              </dd>
            </div>
          </dl>

          {/* SHA-256 row */}
          <div className="mt-4 rounded-2xl border border-line bg-canvas p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck
                  className="h-4 w-4 text-accent"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-fg-muted">
                  SHA-256 Checksum
                </span>
              </div>
              <CopyButton
                value={release.sha256Checksum ?? ""}
                disabled={!release.sha256Checksum}
                label="Copy checksum"
              />
            </div>
            <p className="mt-3 break-all rounded-lg border border-line bg-surface px-3.5 py-2.5 font-mono text-xs text-fg-secondary">
              {release.sha256Checksum ??
                "Pending signed APK release — checksum will appear here once verified."}
            </p>
          </div>

          {/* Primary Download CTA — strictly disabled until verified */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            {isReady && release.downloadEndpoint ? (
              <a
                href={release.downloadEndpoint}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-accent px-6 text-[0.95rem] font-medium text-white shadow-xs transition-colors hover:bg-accent-hover"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download APK ({release.latestStableVersion})</span>
              </a>
            ) : (
              <>
                <Button
                  variant="primary"
                  size="lg"
                  disabled
                  aria-disabled="true"
                  className="w-full sm:w-auto"
                  title="Download is disabled until a signed APK and SHA-256 checksum are verified."
                >
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  <span>Download Unavailable</span>
                </Button>
                <span className="text-xs text-fg-muted">
                  Waiting for signed APK &amp; verified checksum.
                </span>
              </>
            )}
          </div>

          <p className="mt-3 text-xs leading-relaxed text-fg-muted">
            Downloads are served directly from this domain. GitHub Releases is
            used only as behind-the-scenes asset hosting and never as a redirect
            destination for users.
          </p>
        </div>

        {/* Installation instructions */}
        <div className="surface-card rounded-3xl p-6 sm:p-8">
          <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-fg">
            Installation instructions
          </h3>
          <p className="mt-2 text-sm text-fg-secondary">
            These steps apply once a signed APK release is published and ready to
            download.
          </p>

          <ol className="mt-6 space-y-4">
            {[
              {
                num: "1",
                title: "Download the verified APK",
                text: "Use the Download button on this page once it becomes active. Do not install unofficial copies from third-party APK mirrors.",
              },
              {
                num: "2",
                title: "Verify the SHA-256 checksum",
                text: "Compare the hash of the downloaded file with the exact SHA-256 value displayed above to confirm file integrity.",
              },
              {
                num: "3",
                title: "Allow installation from your browser",
                text: "Open the APK on your Android device. Android will ask you to allow installing unknown apps for your browser or file manager — you can disable that setting again afterward.",
              },
              {
                num: "4",
                title: "Review permissions during onboarding",
                text: "Grant Usage Access for core screen time features. Leave AccessibilityService off unless you explicitly want optional browser-domain tracking.",
              },
            ].map((step) => (
              <li key={step.num} className="flex gap-4">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-accent-border bg-accent-soft font-mono text-xs font-semibold text-accent">
                  {step.num}
                </span>
                <div>
                  <h4 className="text-sm font-semibold text-fg">
                    {step.title}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-fg-secondary">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Sidebar: Compatibility + Checksum Verification */}
      <aside className="space-y-6 lg:col-span-5">
        <div className="surface-card rounded-3xl p-6">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft text-accent">
              <Smartphone className="h-4 w-4" aria-hidden="true" />
            </span>
            <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg">
              Android Compatibility
            </h3>
          </div>

          <dl className="mt-5 divide-y divide-line text-sm">
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-fg-secondary">Platform</dt>
              <dd className="font-medium text-fg">Android</dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-fg-secondary">Minimum Android Version</dt>
              <dd className="font-mono text-xs text-fg-muted">
                {release.compatibility.minAndroidVersion ?? "Confirmation pending"}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-fg-secondary">Target Android Version</dt>
              <dd className="font-mono text-xs text-fg-muted">
                {release.compatibility.targetAndroidVersion ??
                  "Confirmation pending"}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-fg-secondary">Architecture (ABIs)</dt>
              <dd className="font-mono text-xs text-fg-muted">
                {release.compatibility.supportedAbis ?? "Confirmation pending"}
              </dd>
            </div>
          </dl>

          <p className="mt-4 rounded-xl border border-line bg-canvas p-3.5 text-xs leading-relaxed text-fg-secondary">
            {release.compatibility.notes}
          </p>
        </div>

        <div className="surface-card rounded-3xl p-6">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft text-accent">
              <Terminal className="h-4 w-4" aria-hidden="true" />
            </span>
            <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg">
              Verify Checksum Locally
            </h3>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-fg-secondary">
            Run one of these commands on your computer after downloading the APK
            to compute its SHA-256 hash:
          </p>

          <div
            className="mt-4 inline-flex rounded-lg bg-subtle p-1"
            role="tablist"
            aria-label="Operating system command selector"
          >
            {(
              [
                { id: "powershell", label: "Windows" },
                { id: "macos", label: "macOS" },
                { id: "linux", label: "Linux" },
              ] as const
            ).map((tab) => {
              const active = osTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setOsTab(tab.id)}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                    active
                      ? "bg-surface text-fg shadow-xs"
                      : "text-fg-muted hover:text-fg"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="mt-3 overflow-hidden rounded-xl border border-line-inverse bg-ink p-4">
            <code className="block break-all font-mono text-xs text-fg-inverse">
              {commands[osTab]}
            </code>
          </div>
          <div className="mt-3 flex justify-end">
            <CopyButton value={commands[osTab]} label="Copy command" />
          </div>
        </div>
      </aside>
    </div>
  );
}
