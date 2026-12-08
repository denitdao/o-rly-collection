import type {
  GetStaticPaths,
  GetStaticProps,
  InferGetStaticPropsType,
} from "next";
import Image from "next/image";
import Link from "next/link";
import { coverLoader } from "~/lib/covers";
import { useRouter } from "next/router";
import ReactMarkdown from "react-markdown";
import { toast } from "sonner";
import GoogleAdSlot from "~/components/ads/GoogleAdSlot";
import OrlyHead from "~/components/meta/OrlyHead";
import OrlyFooter from "~/components/OrlyFooter";
import SearchPills, { type PillData } from "~/components/SearchPills";
import OrlyHeader from "~/components/OrlyHeader";
import { createCaller } from "~/server/api/root";
import { createInnerTRPCContext } from "~/server/api/trpc";
import { type Book } from "~/server/storage/books";
import { type Story } from "~/server/storage/stories";
import { env } from "~/env.js";

type RelatedBook = Pick<Book, "id" | "title" | "headline" | "image">;

export const getStaticProps: GetStaticProps<
  { book: Book; story?: Story; related: RelatedBook[] },
  { slug: string }
> = async (context) => {
  const bookId = context.params?.slug;

  if (!bookId) {
    return { notFound: true };
  }

  const trpc = createCaller(createInnerTRPCContext({}));
  const book: Book | undefined = await trpc.datasource.getBookById(bookId);
  const story: Story | undefined = await trpc.datasource.getStoryById(bookId);

  if (!book) {
    console.log(`Page ${bookId} was not found`);
    return {
      notFound: true,
    };
  }

  const related = pickRelated(book, await trpc.datasource.getAllBooks());

  return {
    props: {
      book,
      story,
      related,
    },
  };
};

const tagsOf = (book: Book) =>
  book.tags.split(",").map((tag) => tag.trim().toLowerCase());

/** Six other covers sharing the most tags with `book`, newest first on ties. */
const pickRelated = (book: Book, books: Book[]): RelatedBook[] => {
  const tags = new Set(tagsOf(book));
  return books
    .filter((other) => other.id !== book.id)
    .map((other) => ({
      other,
      shared: tagsOf(other).filter((tag) => tags.has(tag)).length,
    }))
    .sort(
      (a, b) =>
        b.shared - a.shared ||
        b.other.createdAt.localeCompare(a.other.createdAt),
    )
    .slice(0, 6)
    .map(({ other: { id, title, headline, image } }) => ({
      id,
      title,
      headline,
      image,
    }));
};

/** Plain-text start of the story, for the meta description. */
const excerpt = (markdown: string, length = 155) => {
  const text = markdown
    .replace(/\]\([^)]*\)/g, "")
    .replace(/[#*_>`[\]]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > length
    ? `${text.slice(0, text.lastIndexOf(" ", length))}…`
    : text;
};

export const getStaticPaths: GetStaticPaths = async () => {
  const trpc = createCaller(createInnerTRPCContext({}));
  const bookIds = await trpc.datasource.getBookIds();

  const paths = bookIds.map((id) => ({
    params: { slug: id },
  }));

  return {
    paths,
    fallback: "blocking",
  };
};

export default function BookPage({
  book,
  story,
  related,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  const url = `${env.NEXT_PUBLIC_SITE_URL}/books/${book.id}`;
  const description = story
    ? excerpt(`${book.headline}. ${story.content}`)
    : `${book.headline}. An O'RLY programming book cover parody.`;
  return (
    <>
      <OrlyHead
        title={`${book.title}: O'RLY Book Cover Parody`}
        description={description}
        imageName={book.image}
        type="article"
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CreativeWork",
              "@id": url,
              url,
              name: book.title,
              headline: book.headline,
              description,
              image: `${env.NEXT_PUBLIC_SITE_URL}/book_covers/${book.image}`,
              keywords: book.tags,
              datePublished: book.createdAt,
              isPartOf: {
                "@type": "WebSite",
                name: "O'RLY Covers",
                url: env.NEXT_PUBLIC_SITE_URL,
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "O'RLY Covers",
                  item: env.NEXT_PUBLIC_SITE_URL,
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: book.title,
                  item: url,
                },
              ],
            },
          ],
        }}
      />
      <div className="flex min-h-screen flex-col">
        <OrlyHeader />
        {/* Keyed so following a related cover remounts the page and requests fresh ads. */}
        <BookContent
          key={book.id}
          book={book}
          story={story}
          related={related}
        />
        <OrlyFooter />
      </div>
      <div style={{ height: 0.5 }}></div>
    </>
  );
}

const BookContent = ({
  book,
  story,
  related,
}: {
  book: Book;
  story?: Story;
  related: RelatedBook[];
}) => {
  const router = useRouter();

  const keywords: PillData[] = book.tags.split(",").map((tag) => ({
    keyword: tag.trim().toLowerCase(),
    colors: [book.color],
  }));

  return (
    <main className="px-4 pt-6 pb-16">
      <div className="mx-auto max-w-(--breakpoint-xl)">
        <Link
          href="/"
          className="font-mono text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          &larr; All covers
        </Link>
        <div className="mt-6 grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-12">
          <div className="md:sticky md:top-20 md:self-start">
            <Image
              alt={book.title + " | " + book.headline}
              src={book.image}
              loader={coverLoader}
              height={600}
              width={600}
              preload
              sizes="(max-width: 768px) 100vw, 40vw"
              className="h-auto w-full rounded-md"
            />
          </div>
          <article>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              {book.title}
            </h1>
            <p className="mt-2 text-lg text-neutral-300">{book.headline}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1">
              <SearchPills
                activeKeyword=""
                pillDataArray={keywords}
                onKeywordClick={(keyword) => {
                  router
                    .push({
                      pathname: "/",
                      query: { search: keyword },
                    })
                    .catch(() => {
                      toast.info("Will be implemented soon", {
                        duration: 2000,
                      });
                    });
                }}
              />
            </div>
            {/* Rectangle with its height reserved, so a filled ad does not push the story down. */}
            <div className="mt-8 flex min-h-[280px] justify-center">
              <GoogleAdSlot
                slot="4068174222"
                data-ad-format="rectangle"
                style={{ width: "100%", maxWidth: "336px", height: "280px" }}
              />
            </div>
            {story && (
              <div className="mt-8 text-neutral-200">
                <ReactMarkdown
                  components={{
                    a: ({ children, ...props }) => (
                      <a
                        className="text-white underline decoration-sky-400 decoration-2 underline-offset-2"
                        {...props}
                      >
                        {children}
                      </a>
                    ),
                    p: ({ ...props }) => (
                      <p className="leading-7 not-first:mt-5" {...props} />
                    ),
                  }}
                >
                  {story.content}
                </ReactMarkdown>
              </div>
            )}
            <div className="mt-10 w-full has-[[data-ad-status=unfilled]]:hidden">
              <GoogleAdSlot
                slot="4068174222"
                data-ad-format="auto"
                data-full-width-responsive="true"
              />
            </div>
          </article>
        </div>
        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-xl font-bold tracking-tight">More covers</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
              {related.map((other) => (
                <li key={other.id}>
                  <Link href={`/books/${other.id}`} className="group block">
                    <Image
                      alt={`${other.title} | ${other.headline}`}
                      src={other.image}
                      loader={coverLoader}
                      width={400}
                      height={547}
                      sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                      className="aspect-[3/4.1] w-full rounded-md bg-neutral-900 object-cover"
                    />
                    <span className="mt-2 line-clamp-2 text-sm leading-snug text-neutral-300 transition-colors group-hover:text-white">
                      {other.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  );
};
