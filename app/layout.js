import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import Navbar from "@/components/Navbar";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import ClientProvider from "./ClientProvider";
import FooterWithRouteCheck from "./FooterWithRouteCheck";
import { Analytics } from "@vercel/analytics/react"

const inter = Inter({ subsets: ["latin"], display: "swap" });

const SITE_URL = "https://themancode.vercel.app";
const DESCRIPTION =
  "Tipu Sultan is a full-stack developer building web and mobile apps with Next.js, React Native, the MERN stack, Laravel and PHP. Explore projects, blog posts and code snippets.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Tipu Sultan — Full-Stack Developer | Next.js, React Native, Laravel",
    template: "%s | Tipu Sultan",
  },
  description: DESCRIPTION,
  keywords: [
    "Tipu Sultan", "full-stack developer", "Next.js developer",
    "React Native developer", "mobile app developer", "MERN stack",
    "Laravel developer", "PHP developer", "React", "Node.js", "MongoDB",
  ],
  authors: [{ name: "Tipu Sultan", url: SITE_URL }],
  creator: "Tipu Sultan",
  alternates: { canonical: "/" },
  icons: { icon: "/assets/myself.jpg", apple: "/assets/myself.jpg" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Tipu Sultan — The Man Code",
    title: "Tipu Sultan — Full-Stack Developer",
    description: DESCRIPTION,
    images: [{ url: "/assets/myself.jpg", alt: "Tipu Sultan" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tipu Sultan — Full-Stack Developer",
    description: DESCRIPTION,
    images: ["/assets/myself.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Tipu Sultan",
      url: SITE_URL,
      image: `${SITE_URL}/assets/myself.jpg`,
      jobTitle: "Full-Stack Developer",
      email: "mailto:teepukhan729@gmail.com",
      knowsAbout: ["Next.js", "React Native", "Mobile app development", "MERN stack", "Laravel", "PHP", "Node.js", "MongoDB", "MySQL"],
      sameAs: [
        "https://github.com/Tipu-Sultan",
        "https://www.linkedin.com/in/tipu-sultan-47b4221b4/",
        "https://www.instagram.com/pathan__sultan/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Tipu Sultan — The Man Code",
      description: DESCRIPTION,
      author: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Analytics/>
          <ClientProvider>
            <Toaster />
            <Navbar />
            <main className="flex-1 w-full">{children}</main>
            <FooterWithRouteCheck />
          </ClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
