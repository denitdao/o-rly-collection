import type {
  GetStaticPaths,
  GetStaticProps,
  InferGetStaticPropsType,
} from "next";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import ReactMarkdown from "react-markdown";
import { toast } from "sonner";
import GoogleAdSlot from "~/components/ads/GoogleAdSlot";
import OrlyHead from "~/components/meta/OrlyHead";
import OrlyFooter from "~/components/OrlyFooter";
import SearchPills, { type PillData } from "~/components/SearchPills";
import OrlyHeader from "~/components/OrlyHeader";
import { env } from "~/env.js";
import { createCaller } from "~/server/api/root";
import { createInnerTRPCContext } from "~/server/api/trpc";
import { type Book } from "~/server/storage/books";
import { type Story } from "~/server/storage/stories";

export const getStaticProps: GetStaticProps<
  { book: Book; story?: Story },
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

  return {
    props: {
      book,
      story,
    },
  };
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
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <OrlyHead title={`${book.title} | O'RLY Covers`} imageName={book.image} />
      <div className="flex min-h-screen flex-col">
        <OrlyHeader />
        <BookContent book={book} story={story} />
        <OrlyFooter />
      </div>
      <div style={{ height: 0.5 }}></div>
    </>
  );
}

const BookContent = ({ book, story }: { book: Book; story?: Story }) => {
  const router = useRouter();

  const keywords: PillData[] = book.tags.split(",").map((tag) => ({
    keyword: tag.trim().toLowerCase(),
    colors: [book.color],
  }));

  const imageUrl = `${env.NEXT_PUBLIC_IMAGE_SOURCE}/${book.image}`;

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
              src={imageUrl}
              unoptimized={true}
              height={600}
              width={600}
              priority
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
            <div className="mt-8 w-full min-w-[200px] has-[[data-ad-status=unfilled]]:hidden">
              <GoogleAdSlot
                slot="4068174222"
                data-ad-format="auto"
                data-full-width-responsive="true"
                style={{ width: "100%", minWidth: "200px" }}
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
          </article>
        </div>
      </div>
    </main>
  );
};
