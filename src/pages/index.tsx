import type { GetStaticProps, InferGetStaticPropsType } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Fragment } from "react";
import AdvertTile from "~/components/AdvertTile";
import BookTile from "~/components/BookTile";
import { ImagePreviewProvider } from "~/components/ImagePreview";
import OrlyFooter from "~/components/OrlyFooter";
import OrlyHeader from "~/components/OrlyHeader";
import RefreshButton from "~/components/RefreshButton";
import SearchBar from "~/components/SearchBar";
import SearchPills from "~/components/SearchPills";
import SortSelect from "~/components/SortSelect";
import GoogleAdSlot from "~/components/ads/GoogleAdSlot";
import OrlyHead, { DEFAULT_DESCRIPTION } from "~/components/meta/OrlyHead";
import { env } from "~/env.js";
import { useBookKeywords, useBookSearch } from "~/hooks/useBookSearch";
import useImageView from "~/hooks/useImageView";
import useLinkCopy from "~/hooks/useLinkCopy";
import {
  useObserveSearchEffect,
  useObserveSortModeEffect,
} from "~/hooks/useObservabilityEvents";
import { createCaller } from "~/server/api/root";
import { createInnerTRPCContext } from "~/server/api/trpc";
import { type Book } from "~/server/storage/books";

export const getStaticProps: GetStaticProps<{
  books: Book[];
  keywordSeed: number;
}> = async () => {
  const trpc = createCaller(createInnerTRPCContext({}));
  const books: Book[] = await trpc.datasource.getAllBooks();

  return {
    props: {
      books,
      // Picked per build so keywords render in the HTML without a layout shift.
      keywordSeed: Math.floor(Math.random() * 2 ** 32),
    },
  };
};

export default function Home({
  books,
  keywordSeed,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <OrlyHead
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "O'RLY Covers",
          alternateName: "orlybooks",
          url: env.NEXT_PUBLIC_SITE_URL,
          description: DEFAULT_DESCRIPTION,
        }}
      />
      <div className="flex min-h-screen flex-col">
        <OrlyHeader />
        <ImagePreviewProvider>
          <BookSearch books={books} keywordSeed={keywordSeed} />
        </ImagePreviewProvider>
        <OrlyFooter />
      </div>
      <div style={{ height: 0.5 }}></div>
    </>
  );
}

const BookSearch = ({
  books,
  keywordSeed,
}: {
  books: Book[];
  keywordSeed: number;
}) => {
  const { booksToShow, searchTerm, setSearchTerm, sortMode, setSortMode } =
    useBookSearch(books);

  const { keywords, refreshKeywords } = useBookKeywords(books, keywordSeed, 8);

  useObserveSearchEffect(searchTerm, booksToShow.length);
  useObserveSortModeEffect(sortMode);
  const linkCopyHandler = useLinkCopy();
  const imageViewHandler = useImageView();

  // Separate handler for ads
  const adLinkCopyHandler = (url: string) => {
    linkCopyHandler(url);
  };

  return (
    <main className="px-4 pt-6 pb-16">
      <div className="mx-auto max-w-(--breakpoint-2xl)">
        <div className="mb-8 flex flex-col gap-4">
          <div className="flex items-baseline justify-between gap-4">
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Search O&apos;RLY covers
            </h1>
            <p className="shrink-0 font-mono text-sm text-muted-foreground">
              {booksToShow.length} of {books.length}
            </p>
          </div>
          <div className="flex gap-3">
            <SearchBar
              className="w-full"
              value={searchTerm}
              onInputChange={setSearchTerm}
            />
            <SortSelect value={sortMode} onSortModeChange={setSortMode} />
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <SearchPills
              activeKeyword={searchTerm}
              pillDataArray={keywords}
              onKeywordClick={(keyword) => setSearchTerm(keyword)}
            />
            <RefreshButton onRefresh={refreshKeywords} />
          </div>
        </div>
        <div className="mb-8 flex w-full justify-center">
          <div className="h-[120px] w-full max-w-[970px] min-w-[200px] overflow-hidden">
            <GoogleAdSlot
              slot="6532856977"
              style={{
                height: "120px",
                width: "100%",
                minWidth: "200px",
                maxWidth: "970px",
              }}
            />
          </div>
        </div>
        {booksToShow && booksToShow.length !== 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
            {booksToShow.map((book, index) => {
              const bookId = book.id;
              const imageUrl = `${env.NEXT_PUBLIC_IMAGE_SOURCE}/${book.image}`;
              const bookTitle = book.title;
              const bookAlt = book.title + " | " + book.headline;

              const theLinkCopyHandler = () => {
                linkCopyHandler(`${env.NEXT_PUBLIC_SITE_URL}/books/${bookId}`);
              };

              const items = [];

              // Insert Dumai ad at position 6
              if (index === 5 && booksToShow.length >= 6) {
                items.push(
                  <AdvertTile
                    key="ad-tile-dumai"
                    title="Dumai: record and organize your thoughts"
                    imageUrl="/images/voice-notes.png"
                    externalUrl="https://dumai.app/"
                    alt="Voice Notes - Record, summarize and organize your thoughts with AI"
                    onCopyClick={() => adLinkCopyHandler("https://dumai.app/")}
                  />,
                );
              }

              // In-feed ad after the first 12 covers, where people are still browsing.
              if (index === 12) {
                items.push(
                  <div
                    key="ad-in-feed"
                    className="col-span-full flex justify-center has-[[data-ad-status=unfilled]]:hidden"
                  >
                    <div className="w-full max-w-[970px]">
                      <GoogleAdSlot
                        slot="2433829867"
                        data-ad-format="auto"
                        data-full-width-responsive="true"
                      />
                    </div>
                  </div>,
                );
              }

              // Add the book tile
              items.push(
                <BookTile
                  key={bookId}
                  alt={bookAlt}
                  title={bookTitle}
                  bookId={bookId}
                  image={book.image}
                  eager={index < 6}
                  onCopyClick={theLinkCopyHandler}
                  onImageClick={() =>
                    imageViewHandler(bookId, imageUrl, theLinkCopyHandler)
                  }
                />,
              );

              return items.length > 1 ? (
                <Fragment key={`fragment-${bookId}`}>{items}</Fragment>
              ) : (
                items[0]
              );
            })}
          </div>
        ) : (
          <NoResultsMessage />
        )}
      </div>
    </main>
  );
};

const NoResultsMessage = () => {
  return (
    <div className="py-20 text-center font-mono text-sm text-muted-foreground">
      No covers match.{" "}
      <Link
        href="https://make.orlybooks.com/"
        className="inline-flex items-center gap-1 text-foreground underline decoration-sky-400 decoration-2 underline-offset-4"
      >
        Make your own
        <ArrowUpRight className="h-4 w-4" />
      </Link>
    </div>
  );
};
