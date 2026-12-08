import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/router";
import BlurringImage from "~/components/BlurringImage";
import { TileAction } from "~/components/BookTile";

interface AdvertTileProps {
  title: string;
  imageUrl: string;
  externalUrl: string;
  alt: string;
  onCopyClick: () => void;
}

/** Sponsored tile laid out like a book tile, labeled as sponsored. */
const AdvertTile = ({
  title,
  imageUrl,
  externalUrl,
  alt,
  onCopyClick,
}: AdvertTileProps) => {
  const router = useRouter();
  const openAd = () => void router.push(externalUrl);

  return (
    <motion.div layout className="group relative">
      <TileAction label="Copy link" onClick={onCopyClick}>
        <ExternalLink className="h-4 w-4" />
      </TileAction>
      <BlurringImage alt={alt} imageUrl={imageUrl} onClick={openAd} />
      <Link
        href={externalUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 block text-sm leading-snug text-neutral-300 transition-colors hover:text-white"
      >
        <span className="mr-2 font-mono text-xs text-sky-400 uppercase">
          Sponsored
        </span>
        <h3 className="inline">{title}</h3>
      </Link>
    </motion.div>
  );
};

export default AdvertTile;
