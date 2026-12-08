import { Link, X } from "lucide-react";
import React, { createContext, useContext, useState } from "react";
import Image from "next/image";

type ImagePreviewContextType = {
  showImage: (imageId: string, imageUrl: string, onCopy: () => void) => void;
};

const ImagePreviewContext = createContext<ImagePreviewContextType | undefined>(
  undefined,
);

export const useImagePreview = () => {
  const context = useContext(ImagePreviewContext);
  if (!context) {
    throw new Error(
      "useImagePreview must be used within a ImagePreviewProvider",
    );
  }
  return context;
};

type ImagePreviewState = {
  isVisible: boolean;
  imageId: string | null;
  imageUrl: string | null;
  onClose: () => void;
  onCopy: () => void;
};

export const ImagePreviewProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [imagePreviewState, setImagePreviewState] = useState<ImagePreviewState>(
    {
      isVisible: false,
      imageId: null,
      imageUrl: null,
      onClose: () => {
        setImagePreviewState((prev) => ({
          ...prev,
          isVisible: false,
          imageId: null,
          imageUrl: null,
        }));
      },
      onCopy: () => {
        /* default behavior - do nothing */
      },
    },
  );

  const showImage = (imageId: string, imageUrl: string, onCopy: () => void) => {
    setImagePreviewState((prev) => ({
      ...prev,
      isVisible: true,
      imageId,
      imageUrl,
      onCopy,
    }));
  };

  return (
    <ImagePreviewContext.Provider value={{ showImage }}>
      {children}
      <ImagePreview
        isVisible={imagePreviewState.isVisible}
        imageId={imagePreviewState.imageId}
        imageUrl={imagePreviewState.imageUrl}
        onClose={imagePreviewState.onClose}
        onCopy={imagePreviewState.onCopy}
      />
    </ImagePreviewContext.Provider>
  );
};

const ImagePreview: React.FC<ImagePreviewState> = (props) => {
  const imageId = props.imageId ?? "";
  const imageUrl = props.imageUrl ?? "";

  return props.isVisible ? (
    // Backdrop click is a mouse shortcut; the close button below covers keyboard users.
    <div
      role="presentation"
      className="fixed inset-0 z-40 flex cursor-pointer items-center justify-center bg-black/70"
      onClick={() => props.onClose()}
    >
      <div className="relative h-[80%] w-full max-w-(--breakpoint-lg)">
        <Image
          alt={imageId}
          src={imageUrl}
          unoptimized={true}
          fill
          className="h-full w-full object-contain"
        />
      </div>
      <button
        className="absolute top-5 right-5 z-50 text-3xl text-white"
        onClick={() => props.onClose()}
      >
        <X />
      </button>
      <button
        className="absolute top-20 right-5 z-50 text-2xl text-white"
        onClick={() => {
          props.onCopy();
        }}
      >
        <Link />
      </button>
    </div>
  ) : null;
};

export default ImagePreview;
