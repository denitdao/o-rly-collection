import { AspectRatio } from "~/components/ui/aspect-ratio";
import Image, { type ImageLoader } from "next/image";

// Grid column widths from index.tsx, so the browser picks the smallest thumbnail.
const GRID_SIZES =
  "(min-width: 1536px) 16vw, (min-width: 1280px) 20vw, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw";

/** Cover image in a fixed book aspect ratio; clicking opens the preview. Pass `loader` for covers, omit it for plain files. */
const BlurringImage = ({
  alt,
  src,
  loader,
  eager = false,
  onClick,
}: {
  alt: string;
  src: string;
  loader?: ImageLoader;
  /** Above the fold: load right away at high priority. */
  eager?: boolean;
  onClick: () => void;
}) => {
  return (
    <AspectRatio
      ratio={3 / 4.1}
      className="w-full overflow-hidden rounded-md bg-neutral-900"
    >
      <Image
        alt={alt}
        src={src}
        loader={loader}
        unoptimized={!loader}
        sizes={GRID_SIZES}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        onClick={onClick}
        fill
        className="cursor-zoom-in object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
      />
    </AspectRatio>
  );
};

export default BlurringImage;
