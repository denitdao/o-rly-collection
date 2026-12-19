import { existsSync, writeFileSync } from "node:fs";

if (!existsSync(".env")) {
  const site = "http://localhost:3000";
  writeFileSync(
    ".env",
    [
      `NEXT_PUBLIC_SITE_URL=${site}`,
      `NEXT_PUBLIC_IMAGE_SOURCE=${site}/book_covers`,
      `NEXT_PUBLIC_OG_SOURCE=${site}/seo`,
      "NEXT_PUBLIC_POSTHOG_KEY=local-placeholder",
      "",
    ].join("\n"),
    { flag: "wx", mode: 0o600 },
  );
}
