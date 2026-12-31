export interface FaqItem {
  question: string;
  answer: string;
}

export const ABOUT_FAQ: FaqItem[] = [
  {
    question: "Can I download Digital Safety right now?",
    answer:
      "Not yet. Digital Safety is currently at the v0.1.0-mvp milestone. The Download button on this website stays disabled until a signed APK, release date, file size, and SHA-256 checksum are verified and published.",
  },
  {
    question: "Where will downloads come from when ready?",
    answer:
      "When a public release is published, you will download the APK directly from this website. GitHub Releases is used strictly as the behind-the-scenes hosting mechanism, and you will be able to verify the SHA-256 checksum right on the Download page.",
  },
  {
    question: "Why does Digital Safety ask for Accessibility permission?",
    answer:
      "It is strictly optional. AccessibilityService is only used if you choose to enable browser-domain tracking. Core screen time and app usage features rely on Android UsageStatsManager instead. Even when enabled, browser tracking does not capture every website or complete browsing history.",
  },
  {
    question: "Are the wellbeing or footprint scores scientifically validated?",
    answer:
      "No. Any custom wellbeing or privacy exposure indicators in Digital Safety are product-defined heuristics meant for personal reflection and awareness — they are not clinical, medical, or scientifically validated measurements.",
  },
  {
    question: "Does the app send my usage data to external servers?",
    answer:
      "App records are stored locally in Android's Room Database. Final confirmation of Android manifest network permissions, Auto Backup settings, and data retention policies will be updated on the Privacy page before the first public release.",
  },
  {
    question: "Is Digital Safety available on Google Play?",
    answer:
      "Not at this stage. The initial public distribution plan for this website is direct, checksum-verified APK downloads once a signed release is ready.",
  },
];
