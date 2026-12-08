import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import Fuse from "fuse.js";
import {
  type Book,
  type BookColor,
  ColorPalette,
} from "~/server/storage/books";
import { parseAsString, parseAsStringLiteral, useQueryState } from "nuqs";

const ValidSortModes = [
  "default",
  "newest",
  "oldest",
  "alphabetical",
  "color",
] as const;

export type SortMode = (typeof ValidSortModes)[number];

interface KeywordColor {
  keyword: string;
  colors: BookColor[];
}

const useBookSearch = (
  books: ReadonlyArray<Book>,
  initialSortMode: SortMode = "default",
) => {
  // Fetch url params
  const [searchTerm, setSearchTerm] = useQueryState(
    "search",
    parseAsString
      .withOptions({
        clearOnDefault: true,
      })
      .withDefault(""),
  );
  const [sortMode, setSortMode] = useQueryState(
    "sort",
    parseAsStringLiteral(ValidSortModes)
      .withOptions({
        clearOnDefault: true,
      })
      .withDefault(initialSortMode),
  );

  const sortedBookLibrary = useMemo(
    () => sortBooks(books, sortMode),
    [books, sortMode],
  );

  // Create index based on sorted books
  const FUSE_INDEX_SORTED = useMemo(
    () =>
      new Fuse(sortedBookLibrary, {
        threshold: 0.3,
        includeScore: true,
        ignoreLocation: true,
        keys: [
          { name: "title", weight: 0.4 },
          { name: "headline", weight: 0.4 },
          { name: "tags", weight: 0.4 },
          { name: "color", weight: 0.1 },
        ],
        shouldSort: sortMode === "default",
      }),
    [sortedBookLibrary, sortMode],
  );

  // Books that should be displayed
  const booksToShow = useMemo(
    () =>
      searchTerm
        ? FUSE_INDEX_SORTED.search(searchTerm).map((result) => result.item)
        : sortedBookLibrary,
    [searchTerm, FUSE_INDEX_SORTED, sortedBookLibrary],
  );

  return {
    booksToShow,
    searchTerm,
    setSearchTerm,
    sortMode,
    setSortMode,
  };
};

const useBookKeywords = (books: ReadonlyArray<Book>, numberOfKeywords = 5) => {
  const FUSE_INDEX_DEFAULT = useMemo(
    () =>
      new Fuse(books, {
        threshold: 0.3,
        includeScore: true,
        ignoreLocation: true,
        keys: [
          { name: "title", weight: 0.4 },
          { name: "headline", weight: 0.4 },
          { name: "tags", weight: 0.4 },
          { name: "color", weight: 0.1 },
        ],
      }),
    [books],
  );

  const UNIQUE_TAGS = useMemo(() => {
    const tags = new Set<string>();
    books.forEach((book) => {
      book.tags
        .split(",")
        .map((tag) => tag.trim().toLowerCase())
        .forEach((tag) => tags.add(tag));
    });
    return Array.from(tags);
  }, [books]);

  // Keywords are random, so the server and hydration render none; they appear right after hydration.
  const isClient = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );
  const [seed] = useState(createSeed);
  const [generation, setGeneration] = useState(0);
  const keywords = useMemo<KeywordColor[]>(
    () =>
      isClient
        ? generateKeywordColors(
            UNIQUE_TAGS,
            FUSE_INDEX_DEFAULT,
            numberOfKeywords,
            createRandom(seed + generation),
          )
        : [],
    [
      isClient,
      UNIQUE_TAGS,
      FUSE_INDEX_DEFAULT,
      numberOfKeywords,
      seed,
      generation,
    ],
  );
  const refreshKeywords = useCallback(() => setGeneration((g) => g + 1), []);

  return {
    keywords,
    refreshKeywords,
  };
};

// New seed per mount, so each visit to the page gets its own keywords.
const createSeed = () => Math.floor(Math.random() * 2 ** 32);

const subscribeNoop = () => () => undefined;

/** Seeded PRNG (mulberry32) returning floats in [0, 1), so keyword picks stay pure. */
const createRandom = (seed: number) => {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const sortBooks = (books: ReadonlyArray<Book>, sortMode: SortMode) => {
  return books.slice().sort((a, b) => {
    switch (sortMode) {
      case "newest":
        return Date.parse(b.createdAt) - Date.parse(a.createdAt);
      case "oldest":
        return Date.parse(a.createdAt) - Date.parse(b.createdAt);
      case "alphabetical":
        return a.title.localeCompare(b.title);
      case "color":
        return ColorPalette.indexOf(a.color) - ColorPalette.indexOf(b.color);
      default:
        return 0;
    }
  });
};

const generateKeywordColors = (
  UNIQUE_TAGS: string[],
  FUSE_INDEX_DEFAULT: Fuse<Book>,
  numberOfKeywords: number,
  random: () => number,
) => {
  const randomTags = getRandomTags(UNIQUE_TAGS, numberOfKeywords, random);

  return randomTags.map((keyword) => {
    const filteredBooks = FUSE_INDEX_DEFAULT.search(keyword).map(
      (result) => result.item,
    );

    const colorFrequency = filteredBooks
      .map((book) => book.color)
      .sort((a, b) => ColorPalette.indexOf(a) - ColorPalette.indexOf(b))
      .reduce(
        (acc, color) => {
          acc[color] = (acc[color] ?? 0) + 1;
          return acc;
        },
        {} as Record<BookColor, number>,
      );

    const topColors = Object.entries(colorFrequency)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([color]) => color as BookColor)
      .sort((a, b) => ColorPalette.indexOf(a) - ColorPalette.indexOf(b));

    return { keyword, colors: topColors };
  });
};

const getRandomTags = (tags: string[], count: number, random: () => number) => {
  const localTags = [...tags];
  const randomTags: string[] = [];
  for (let i = 0; i < count; i++) {
    const randomIndex = Math.floor(random() * localTags.length);
    randomTags.push(localTags[randomIndex]!);
    localTags.splice(randomIndex, 1); // Remove used tag
  }
  return randomTags;
};

export { useBookSearch, useBookKeywords };
