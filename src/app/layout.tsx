import type { Metadata, Viewport } from "next";
import { Amiri, Geist_Mono, Instrument_Serif, Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { AuthProvider } from "@/hooks/useAuth";
import { Layout } from "@/components/layout/Layout";
import { Providers } from "@/components/Providers";
import { NurRoot } from "@/components/nur/NurRoot";
import { SiteGate } from "@/components/gate/SiteGate";
import { SITE_SEALED } from "@/config/gate";
import { ORG } from "@/content/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const interTight = Inter_Tight({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });
const arabic = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-arabic", display: "swap" });

const SITE = "https://www.ramadangiving.ca";
const DESCRIPTION =
  "Ramadan Giving is a 100% volunteer-run community movement: lunch bags and hot meals for the unhoused, groceries for refugee families, camps for children and wellness days, across Ontario and in Cairo. For the community, by the community.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  // One light theme: the browser's own bars match the page, and browsers that darken pages on their own leave it alone.
  themeColor: "#F4F7F4",
  colorScheme: "only light",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Ramadan Giving · For the community, by the community",
    template: "%s · Ramadan Giving",
  },
  description: DESCRIPTION,
  applicationName: ORG.name,
  keywords: ["Ramadan Giving", "charity", "volunteer", "unhoused", "lunch bags", "winter kits", "refugee families", "Camp Giving", "Toronto", "Hamilton", "Mississauga", "Waterloo", "Ottawa", "Cairo", "Muslim charity", "humans for humans"],
  authors: [{ name: "Ramadan Giving" }],
  creator: "Ramadan Giving",
  formatDetection: { email: false, telephone: false },
  openGraph: {
    title: "Ramadan Giving · Carrying the spirit of Ramadan, all year",
    description: DESCRIPTION,
    url: SITE,
    siteName: "Ramadan Giving",
    images: [{ url: "/og-card.jpg", width: 1200, height: 630, alt: "Ramadan Giving: Carrying the spirit of Ramadan, all year. A gold crescent over three arch-framed photos of our volunteers." }],
    locale: "en_CA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ramadan Giving · Carrying the spirit of Ramadan, all year",
    description: DESCRIPTION,
    images: ["/og-card.jpg"],
  },
  // While the site is a private preview, ask search engines to stay out.
  robots: SITE_SEALED ? { index: false, follow: false, googleBot: { index: false, follow: false } } : { index: true, follow: true },
  alternates: { canonical: SITE },
  // Tab and home-screen icons come from src/app/icon.svg, favicon.ico and apple-icon.png.
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: ORG.name,
  slogan: ORG.tagline,
  description: DESCRIPTION,
  url: SITE,
  logo: `${SITE}/assets/images/logo.jpg`,
  foundingDate: "2021",
  founder: { "@type": "Person", name: ORG.founder },
  parentOrganization: { "@type": "Organization", name: ORG.parent },
  email: "givingramadan@gmail.com",
  areaServed: ["Toronto", "Mississauga", "Hamilton", "Waterloo", "Kitchener", "Cambridge", "Milton", "Ottawa", "Cairo"],
  sameAs: ["https://www.instagram.com/ramadan.giving/", "https://www.linkedin.com/company/ramadan-giving", "https://linktr.ee/RGxBB"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${interTight.variable} ${serif.variable} ${mono.variable} ${arabic.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body suppressHydrationWarning>
        <Providers>
          <ThemeProvider>
            <AuthProvider>
              <NurRoot>
                <SiteGate>
                  <Layout>{children}</Layout>
                </SiteGate>
              </NurRoot>
            </AuthProvider>
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  );
}
