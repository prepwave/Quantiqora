export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://quantiqora.in";

export const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}/og-image.jpg`,
  width: 1200,
  height: 675,
  type: "image/jpeg",
  alt: "Quantiqora | Your Complete Exam Preparation Hub",
};

/** Build consistent Open Graph & Twitter card metadata with the site preview image. */
export function buildSocialMetadata(params: {
  title: string;
  description: string;
  url?: string;
}) {
  return {
    openGraph: {
      type: "website" as const,
      locale: "en_IN",
      siteName: "Quantiqora",
      url: params.url ?? SITE_URL,
      title: params.title,
      description: params.description,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: params.title,
      description: params.description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}
