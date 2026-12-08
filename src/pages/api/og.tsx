import { type NextApiRequest, type NextApiResponse } from "next";
import { ImageResponse } from "next/og";
import { env } from "~/env";

/**
 * Social preview image: the book cover centered on black, 1200x630.
 * `?image_file=<file>` picks a cover from NEXT_PUBLIC_IMAGE_SOURCE; without it the default OG image is used.
 */
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  const imageFile = [req.query.image_file].flat()[0];
  const imageUrl =
    typeof imageFile === "string" && imageFile !== ""
      ? `${env.NEXT_PUBLIC_IMAGE_SOURCE}/${imageFile}`
      : `${env.NEXT_PUBLIC_OG_SOURCE}/og.jpeg`;

  try {
    const image = new ImageResponse(
      <div
        style={{
          backgroundColor: "black",
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* oxlint-disable-next-line nextjs/no-img-element */}
          <img
            alt="Book"
            src={imageUrl}
            style={{
              maxWidth: "100%",
              maxHeight: "100%",
              objectFit: "contain",
            }}
          />
        </div>
      </div>,
      {
        width: 1200,
        height: 630,
      },
    );
    // Rendering happens while the body is read, so image errors land in the catch below.
    const body = Buffer.from(await image.arrayBuffer());
    image.headers.forEach((value, key) => res.setHeader(key, value));
    // Same long-lived cache the Edge version served; covers never change.
    res.setHeader(
      "Cache-Control",
      "public, immutable, no-transform, max-age=31536000",
    );
    res.status(200).send(body);
  } catch (e: unknown) {
    const errorMessage =
      e instanceof Error ? e.message : "Failed to generate the image";
    console.log(errorMessage);
    res.status(500).send(errorMessage);
  }
}
