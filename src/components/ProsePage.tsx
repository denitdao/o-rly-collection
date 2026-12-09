import Link from "next/link";
import OrlyFooter from "~/components/OrlyFooter";
import OrlyHeader from "~/components/OrlyHeader";
import OrlyHead from "~/components/meta/OrlyHead";

type ProsePageProps = {
  title: string;
  description: string;
  children: React.ReactNode;
};

/** Layout for plain text pages such as About and Privacy. Children are paragraphs, h2 sections and lists. */
const ProsePage = ({ title, description, children }: ProsePageProps) => (
  <>
    <OrlyHead title={`${title} | O'RLY Covers`} description={description} />
    <div className="flex min-h-screen flex-col">
      <OrlyHeader />
      <main className="flex-1 px-4 pt-6 pb-16">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/"
            className="font-mono text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            &larr; All covers
          </Link>
          <h1 className="mt-6 mb-4 text-3xl font-extrabold tracking-tight">
            {title}
          </h1>
          <div className="leading-7 text-neutral-200 [&_a]:text-white [&_a]:underline [&_a]:decoration-sky-400 [&_a]:decoration-2 [&_a]:underline-offset-2 [&_h2]:mt-8 [&_h2]:mb-2 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-white [&_li]:not-first:mt-1.5 [&_p]:not-first:mt-4 [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5">
            {children}
          </div>
        </div>
      </main>
      <OrlyFooter />
    </div>
  </>
);

export default ProsePage;
