import { withAxiom } from "next-axiom";

/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
await import("./src/env.js");

/** @type {import("next").NextConfig} */
const config = withAxiom({
  reactStrictMode: true,

  /**
   * If you are using `appDir` then you must comment the below `i18n` config out.
   *
   * @see https://github.com/vercel/next.js/issues/41980
   */
  i18n: {
    locales: ["en"],
    defaultLocale: "en",
  },
  transpilePackages: ["geist"],

  // Only the thumbnail widths from scripts/build-assets.ts, so srcset lists each file once.
  images: {
    deviceSizes: [400, 800],
    imageSizes: [],
  },

  experimental: {
    // Next's default is almost one build worker per core, each loading the whole app. Two build this
    // app just as fast and leave the machine usable for other agents.
    cpus: 2,
    scrollRestoration: true,
  },

  /**
   * PostHog rewrites to overcome ADBlockers
   */
  async rewrites() {
    return [
      {
        source: "/relay-tkMd/static/:path*",
        destination: "https://eu-assets.i.posthog.com/static/:path*",
      },
      {
        source: "/relay-tkMd/:path*",
        destination: "https://eu.i.posthog.com/:path*",
      },
    ];
  },
  // Thumbnails are named after their cover, so a week of browser caching is safe enough.
  async headers() {
    return [
      {
        source: "/thumbs/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=2592000",
          },
        ],
      },
    ];
  },
  // This is required to support PostHog trailing slash API requests
  skipTrailingSlashRedirect: true,
});

export default config;
