import ProsePage from "~/components/ProsePage";

export default function PrivacyPage() {
  return (
    <ProsePage
      title="Privacy policy"
      description="What data O'RLY Covers and its ad and analytics partners collect, and how to opt out."
    >
      <p className="font-mono text-sm text-muted-foreground">
        Updated December 9, 2026
      </p>
      <p>
        O&apos;RLY Covers has no accounts and asks for no personal details. The
        services below collect usage data when you visit.
      </p>
      <h2>Advertising</h2>
      <p>
        Google AdSense shows ads on this site. Google and its partners use
        cookies to show ads based on your visits to this and other sites. You
        can turn off personalized ads in{" "}
        <a href="https://adssettings.google.com/">Google Ads Settings</a>. Read{" "}
        <a href="https://policies.google.com/technologies/partner-sites">
          how Google uses data from partner sites
        </a>
        .
      </p>
      <h2>Analytics</h2>
      <p>
        PostHog (hosted in the EU) and Google Analytics record pages viewed, how
        far you scroll, your browser, device and approximate location. This
        shows which covers people like and what to fix. Neither is used to
        identify you.
      </p>
      <h2>Hosting</h2>
      <p>
        Vercel hosts the site and keeps standard request logs, such as IP
        address and user agent, for security and debugging.
      </p>
      <h2>Your choices</h2>
      <ul>
        <li>Block or delete cookies in your browser settings.</li>
        <li>Use a content blocker. The site works without ads or analytics.</li>
        <li>
          Visitors in the EEA, UK and Switzerland are asked for consent before
          personalized ads are shown.
        </li>
      </ul>
      <h2>Contact</h2>
      <p>
        Questions about this policy:{" "}
        <a href="https://github.com/denitdao/o-rly-collection/issues">
          GitHub issues
        </a>{" "}
        or <a href="https://x.com/DChurchyn">@DChurchyn on X</a>.
      </p>
    </ProsePage>
  );
}
