import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/router";
import BlurringImage from "~/components/BlurringImage";

interface AdvertTileProps {
  title: string;
  imageUrl: string;
  externalUrl: string;
  alt: string;
  onCopyClick: () => void;
}

const AdvertTile = ({
  title,
  imageUrl,
  externalUrl,
  alt,
  onCopyClick,
}: AdvertTileProps) => {
  const router = useRouter();

  const handleImageClick = () => {
    void router.push(externalUrl);
  };

  return (
    <motion.div
      layout
      className="group relative animate-rainbow rounded-lg bg-[linear-gradient(#fff,#fff),linear-gradient(90deg,var(--color-red-500),var(--color-purple-500),var(--color-blue-500),var(--color-cyan-500),var(--color-lime-500),var(--color-orange-500))] bg-size-[200%] [background-clip:padding-box,border-box,border-box] bg-origin-border transition-colors [border:calc(0.10*1rem)_solid_transparent] dark:bg-[linear-gradient(#121213,#121213),linear-gradient(90deg,var(--color-red-500),var(--color-purple-500),var(--color-blue-500),var(--color-cyan-500),var(--color-lime-500),var(--color-orange-500))]"
    >
      <div className="relative rounded-lg bg-white shadow-sm">
        <button
          className="absolute top-0 right-0 z-10 hidden rounded-lg bg-gray-200 p-2 opacity-70 group-[:hover]:block hover:opacity-90"
          onClick={onCopyClick}
        >
          <ExternalLink />
        </button>
        <div className="relative z-1 h-full rounded-lg bg-white">
          <BlurringImage
            alt={alt}
            imageUrl={imageUrl}
            onClick={handleImageClick}
          />
          <Link
            href={externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <h3 className="h-full p-2 font-mono text-sm decoration-blue-400 group-hover:underline group-hover:decoration-2">
              {title.length < 60 ? title : title.slice(0, 56) + "..."}
            </h3>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default AdvertTile;
