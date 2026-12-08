import { AspectRatio } from "~/components/ui/aspect-ratio";
import Image from "next/image";

/** Cover image in a fixed book aspect ratio; clicking opens the preview. */
const BlurringImage = ({
  alt,
  imageUrl,
  onClick,
}: {
  alt: string;
  imageUrl: string;
  onClick: () => void;
}) => {
  return (
    <AspectRatio
      ratio={3 / 4.1}
      className="w-full overflow-hidden rounded-md bg-neutral-900"
    >
      <Image
        alt={alt}
        src={imageUrl}
        loading="lazy"
        unoptimized={true}
        onClick={onClick}
        fill
        className="cursor-zoom-in object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
      />
    </AspectRatio>
  );
};

export default BlurringImage;
