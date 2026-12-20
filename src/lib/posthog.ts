import type { PostHog } from "posthog-js";
import { analyticsEnabled, postHogProjectToken } from "./analytics";

let client: Promise<PostHog> | undefined;

// Read at startup: if the visitor opens another page before PostHog loads, the landing pageview is replayed below.
// Query-only changes (search, sort) keep the path, so PostHog's own startup pageview already covers them.
const landing = !analyticsEnabled
  ? undefined
  : { url: new URL(window.location.href), at: new Date() };

/** Loads and starts PostHog once, off the critical path. Called on idle from instrumentation-client.ts. */
export const loadPostHog = () => {
  if (!analyticsEnabled) return;

  return (client ??= import("posthog-js").then(({ default: posthog }) => {
    initPostHog(posthog);
    if (landing && landing.url.pathname !== window.location.pathname) {
      posthog.capture(
        "$pageview",
        {
          $current_url: landing.url.href,
          $pathname: landing.url.pathname,
          ...Object.fromEntries(
            [...landing.url.searchParams].filter(([key]) =>
              key.startsWith("utm_"),
            ),
          ),
        },
        { timestamp: landing.at },
      );
    }
    return posthog;
  }));
};

/** Sends an event, loading PostHog first if it has not started yet. */
export const capture = (event: string, properties?: Record<string, unknown>) =>
  void loadPostHog()?.then((posthog) => posthog.capture(event, properties));

const initPostHog = (posthog: PostHog) =>
  posthog.init(postHogProjectToken, {
    api_host: "/relay-tkMd/",
    ui_host: "https://eu.posthog.com",
    defaults: "2025-11-30",
    before_send: (event) => {
      if (!event) return null;

      for (const property of [
        "$current_url",
        "$referrer",
        "$initial_current_url",
        "$initial_referrer",
        "$session_entry_url",
      ]) {
        const value: unknown = event.properties?.[property];
        if (typeof value !== "string") continue;

        try {
          const url = new URL(value);
          url.searchParams.delete("search");
          event.properties[property] = url.toString();
        } catch {
          // Keep non-URL values unchanged.
        }
      }

      return event;
    },
  });
