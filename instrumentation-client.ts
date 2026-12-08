import { loadPostHog } from "~/lib/posthog";

// Start analytics once the page is idle so it does not compete with the first render.
if (typeof requestIdleCallback === "function") {
  requestIdleCallback(() => void loadPostHog(), { timeout: 4000 });
} else {
  setTimeout(() => void loadPostHog(), 2000);
}
