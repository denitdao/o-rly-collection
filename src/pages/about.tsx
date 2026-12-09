import Link from "next/link";
import ProsePage from "~/components/ProsePage";

export default function AboutPage() {
  return (
    <ProsePage
      title="About"
      description="What O'RLY Covers is, who runs it and how to get in touch."
    >
      <p>
        O&apos;RLY Covers is a collection of parody programming book covers in
        the style of O&apos;Reilly&apos;s animal books. Each one jokes about a
        habit, tool or argument developers know too well.
      </p>
      <p>
        Search by title or topic, open a cover for its story, and share the link
        in a code review, a standup or an argument. To make your own, use{" "}
        <a href="https://make.orlybooks.com/">make.orlybooks.com</a>.
      </p>
      <p>
        The site has run since 2023. It is built and maintained by DenITDao and
        is{" "}
        <a href="https://github.com/denitdao/o-rly-collection">
          open source on GitHub
        </a>
        .
      </p>
      <h2>Contact</h2>
      <p>
        Report a bug or suggest a cover in{" "}
        <a href="https://github.com/denitdao/o-rly-collection/issues">
          GitHub issues
        </a>
        . For anything else, message{" "}
        <a href="https://x.com/DChurchyn">@DChurchyn on X</a>.
      </p>
      <h2>Legal</h2>
      <p>
        Not affiliated with O&apos;Reilly Media, Inc. These covers are parodies
        made for fun and do not aim to discredit O&apos;Reilly Media. See the{" "}
        <Link href="/privacy">privacy policy</Link> for what data the site
        collects.
      </p>
    </ProsePage>
  );
}
