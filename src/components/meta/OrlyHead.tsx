import Head from "next/head";
import { useRouter } from "next/router";
import { env } from "~/env.js";

type HeadProps = {
  title?: string;
  description?: string;
  imageName?: string;
  type?: "website" | "article";
  /** Structured data, rendered as JSON-LD. */
  jsonLd?: Record<string, unknown>;
};

export const DEFAULT_DESCRIPTION =
  "Funny O'RLY programming book cover parodies. Search 170+ O'Reilly-style meme covers for your next code review, standup or argument.";

/**
 * Page head: title, description, canonical URL, social cards and optional JSON-LD.
 * @param title title of the page
 * @param description description of the page
 * @param imageName cover file used for the social card
 */
const OrlyHead = ({
  title = "O'RLY Covers: Funny Programming Book Parodies",
  description = DEFAULT_DESCRIPTION,
  imageName = ``,
  type = "website",
  jsonLd,
}: HeadProps) => {
  const router = useRouter();
  const imageUrl = `${env.NEXT_PUBLIC_SITE_URL}/api/og?image_file=${imageName}`;
  // Search and sort live in the query string; they are the same page for search engines.
  const canonicalUrl = `${env.NEXT_PUBLIC_SITE_URL}${router.asPath.split(/[?#]/)[0]}`;
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="icon" href="/favicon.ico" />
      <link
        rel="apple-touch-icon"
        sizes="180x180"
        href="/apple-touch-icon.png"
      />
      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href="/favicon-32x32.png"
      />
      <link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href="/favicon-16x16.png"
      />
      <link rel="manifest" href="/site.webmanifest" />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:logo" content="/apple-touch-icon.png" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:site_name" content="O'RLY Covers" />
      <meta property="og:determiner" content="the" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {jsonLd && (
        <script
          type="application/ld+json"
          // Escape "<" so story text can never close the script tag.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      )}
    </Head>
  );
};

export default OrlyHead;
