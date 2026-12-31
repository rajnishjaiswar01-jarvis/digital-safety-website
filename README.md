# Digital Safety — Official Product Website

Public product website for **Digital Safety**, an independent Android application built with Kotlin, Jetpack Compose, Material 3, MVVM architecture, Room Database, Android `UsageStatsManager`, and optional `AccessibilityService` for browser-domain tracking.

> This is a separate web repository. It does **not** modify the Android application repository (`rajnishjaiswar01-jarvis/digital-safety-android`).

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 with centralized design tokens in `app/globals.css`
- **Icons:** Lucide React (`lucide-react`)
- **Deployment Target:** Vercel

## Project Structure

```text
app/
  api/
    download/route.ts    # Same-site APK streaming proxy (returns 503 until verified)
    release/route.ts     # Sanitized public release metadata JSON
  about/page.tsx         # About, support contact placeholder, and FAQ
  download/page.tsx      # Release metadata, SHA-256 verification, disabled download CTA
  features/page.tsx      # Six core features + technical foundation
  how-it-works/page.tsx  # Plain-language flow and Android permissions guide
  privacy/page.tsx       # Transparency doc with explicit confirmation flags
  screenshots/page.tsx   # Placeholder gallery awaiting real Android captures
  whats-new/page.tsx     # Release notes and milestone history
  globals.css            # Design system tokens & utilities
  icon.svg               # SVG favicon
  layout.tsx             # Root layout, fonts, header, footer, metadata
  not-found.tsx          # Custom 404 page
  page.tsx               # Homepage
  robots.ts              # Robots metadata
  sitemap.ts             # XML sitemap
components/
  about/                 # FAQ accordion
  download/              # Download status panel & checksum commands
  features/              # Filterable feature showcase
  home/                  # Hero, interactive blueprint preview, highlights, privacy, CTA
  layout/                # Header, footer, shared inner-page hero
  privacy/               # Table of contents
  screenshots/           # Gallery grid & accessible lightbox modal
  ui/                    # Button, Badge, BrandMark, SectionHeader, CopyButton, FeatureIcon
config/
  faq.ts                 # FAQ copy
  features.ts            # Feature definitions & How It Works steps
  privacy.ts             # Privacy sections & confirmation-needed notes
  release.ts             # Central release metadata & verification gate
  releases-history.ts    # Version history timeline
  screenshots.ts         # Screenshot slot configuration
  site.ts                # Product name, URLs, support email, nav, tech stack
lib/
  releases.ts            # GitHub Releases API integration & validation helpers
  utils.ts               # Minimal className helper
public/
  screenshots/           # Drop real Android PNG captures here
```

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Quality Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Environment Variables

Copy `.env.example` to `.env.local` and update values as needed:

```bash
NEXT_PUBLIC_SITE_URL=https://your-production-domain.com
NEXT_PUBLIC_SUPPORT_EMAIL=support@your-production-domain.com
ENABLE_GITHUB_RELEASE_FETCH=false
GITHUB_RELEASE_OWNER=rajnishjaiswar01-jarvis
GITHUB_RELEASE_REPO=digital-safety-android
```

No secrets or GitHub tokens are required or exposed.

## Activating Public APK Downloads

The Download button and `/api/download` route remain strictly **disabled** until a signed, verified release exists. To enable downloads later:

1. Publish a **non-draft, non-prerelease** GitHub Release with a signed `.apk` asset and a valid 64-character SHA-256 digest (either GitHub's asset `digest` field or a `SHA-256: <hex>` line in the release notes).
2. Either set `ENABLE_GITHUB_RELEASE_FETCH=true` in Vercel environment variables **or** fill in `RELEASE_CONFIG` in `config/release.ts` with `isPublicReleaseVerified: true`.
3. Update `config/releases-history.ts` and `compatibility` in `config/release.ts` with verified Android SDK/ABI values from the Android project.
4. Keep downloads flowing through `/api/download` so users download directly from your website without being redirected to GitHub.

## Adding Real Screenshots

Place PNG files inside `public/screenshots/` and set `imageSrc` in `config/screenshots.ts` (replacing `null` with `"/screenshots/<filename>.png"`).

## Vercel Deployment

1. Push this repository to GitHub (separate from `digital-safety-android`).
2. Import the repository in [Vercel](https://vercel.com/new).
3. Framework preset is auto-detected as **Next.js**.
4. Configure environment variables (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPPORT_EMAIL`, and keep `ENABLE_GITHUB_RELEASE_FETCH=false` until a verified signed APK is ready).
5. Deploy.
