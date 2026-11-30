import { MetadataRoute } from "next";
import { SITE_SEALED } from "@/config/gate";

// Required for static export
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://www.ramadangiving.ca";
  // A private preview stays out of search engines until SITE_SEALED is turned off.
  if (SITE_SEALED) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/dashboard/", "/profile/", "/claim-donation/", "/reset-password/"] }],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
