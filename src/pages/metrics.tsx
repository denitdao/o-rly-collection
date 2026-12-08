import OrlyFooter from "~/components/OrlyFooter";
import OrlyHeader from "~/components/OrlyHeader";
import OrlyHead from "~/components/meta/OrlyHead";
import Link from "next/link";

export default function MetricsPage() {
  return (
    <>
      <OrlyHead title="Site Metrics | O'RLY Covers" />
      <div className="flex min-h-screen flex-col">
        <OrlyHeader />
        <main className="flex-1 px-4 pt-6 pb-16">
          <div className="mx-auto max-w-4xl">
            <Link
              href="/"
              className="font-mono text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              &larr; All covers
            </Link>
            <h1 className="mt-6 mb-6 text-3xl font-extrabold tracking-tight">
              Site metrics
            </h1>
            {/* PostHog embeds are light only; keep them on a white panel. */}
            <div className="overflow-hidden rounded-md bg-white p-4">
              <iframe
                title="Site metrics"
                width="100%"
                height="800"
                allowFullScreen
                src="https://eu.posthog.com/embedded/ZJXnsk_lyUf-LSAAMa1CtrErbd6p4Q"
                key="0"
              ></iframe>
            </div>
          </div>
        </main>
        <OrlyFooter />
      </div>
      <div style={{ height: 0.5 }}></div>
    </>
  );
}
