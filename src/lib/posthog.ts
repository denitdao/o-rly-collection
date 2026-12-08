import type { PostHog } from "posthog-js";

let client: Promise<PostHog> | undefined;

/** Loads and starts PostHog once, off the critical path. Called on idle from instrumentation-client.ts. */
export const loadPostHog = () =>
  (client ??= import("posthog-js").then(({ default: posthog }) => {
    initPostHog(posthog);
    return posthog;
  }));

/** Sends an event, loading PostHog first if it has not started yet. */
export const capture = (event: string, properties?: Record<string, unknown>) =>
  void loadPostHog().then((posthog) => posthog.capture(event, properties));

const initPostHog = (posthog: PostHog) =>
  posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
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
