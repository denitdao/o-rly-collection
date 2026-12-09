import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import BOOK_LIBRARY from "~/server/storage/books";

export const datasourceRouter = createTRPCRouter({
  getBookIds: publicProcedure.query(() => {
    return BOOK_LIBRARY.map((book) => book.id);
  }),
  getBookById: publicProcedure.input(z.string()).query(({ input }) => {
    return BOOK_LIBRARY.find((book) => book.id === input);
  }),
  getAllBooks: publicProcedure.query(() => {
    return BOOK_LIBRARY;
  }),
});
