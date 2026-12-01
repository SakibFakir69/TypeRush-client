import type { MetadataRoute } from "next";
import { ICON_VERSION, SITE_NAME } from "@/lib/seo/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} — Free Online Typing Test`,
    short_name: SITE_NAME,
    description:
      "Free online typing speed test with live WPM and accuracy, daily practice, typing contests and global leaderboards.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#04090d",
    theme_color: "#04090d",
    categories: ["education", "productivity", "utilities"],
    icons: [
      {
        src: `/icon-192x192.png?v=${ICON_VERSION}`,
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: `/icon-192x192.png?v=${ICON_VERSION}`,
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: `/favicon.ico?v=${ICON_VERSION}`,
        sizes: "48x48",
        type: "image/x-icon",
      },
    ],
  };
}
