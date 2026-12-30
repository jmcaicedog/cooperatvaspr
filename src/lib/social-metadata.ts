import type { Metadata } from "next";

export const SITE_NAME = "cooperativas.pr";
export const DEFAULT_SHARE_IMAGE = "/brand/og-default.png";

type ShareMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: string | null;
};

// Open Graph no hereda de la raíz cuando una página define su propio objeto,
// por eso cada página debe enviar título, descripción e imagen completos.
export function buildShareMetadata({
  title,
  description,
  path,
  image,
}: ShareMetadataInput): Metadata {
  const images = [image || DEFAULT_SHARE_IMAGE];
  const shareTitle = `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "es_PR",
      url: path,
      title: shareTitle,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images,
    },
  };
}
