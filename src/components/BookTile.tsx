import { motion } from "framer-motion";
import BlurringImage from "~/components/BlurringImage";
import { Link as LinkIcon } from "lucide-react";
import Link from "next/link";

/** Icon button over a tile: always visible on touch screens, on hover or focus elsewhere. */
export const TileAction = ({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) => (
  <button
    type="button"
    aria-label={label}
    onClick={onClick}
    className="absolute top-2 right-2 z-10 rounded-md bg-black/75 p-2 text-white transition-opacity group-hover:opacity-100 focus-visible:opacity-100 [@media(hover:hover)]:opacity-0"
  >
    {children}
  </button>
);

const BookTile = ({
  title,
  alt,
  bookId,
  imageUrl,
  onCopyClick,
  onImageClick,
}: {
  title: string;
  alt: string;
  bookId: string;
  imageUrl: string;
  onCopyClick: () => void;
  onImageClick: () => void;
}) => (
  <motion.div layout className="group relative">
    <TileAction label="Copy link" onClick={onCopyClick}>
      <LinkIcon className="h-4 w-4" />
    </TileAction>
    <BlurringImage alt={alt} imageUrl={imageUrl} onClick={onImageClick} />
    <Link
      prefetch={false}
      href={{
        pathname: "/books/[slug]",
        query: { slug: bookId },
      }}
      className="mt-2 line-clamp-2 text-sm leading-snug text-neutral-300 transition-colors hover:text-white"
    >
      <h3>{title}</h3>
    </Link>
  </motion.div>
);

export default BookTile;
