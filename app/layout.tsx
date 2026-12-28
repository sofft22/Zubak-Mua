import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://zabakmua.com"),
  title: {
    default: "Zabak Mua | Luxury Makeup Artistry",
    template: "%s | Zabak Mua",
  },
  description:
    "Zabak Mua — luxury makeup artistry for bridal, studio sessions, home service and editorial glam. Book your experience today.",
  keywords: [
    "Zabak Mua",
    "makeup artist",
    "bridal makeup",
    "studio makeup",
    "home service makeup",
    "luxury makeup",
  ],
  openGraph: {
    title: "Zabak Mua | Luxury Makeup Artistry",
    description:
      "Luxury makeup artistry for bridal, studio sessions, home service and editorial glam.",
    url: "https://zabakmua.com",
    siteName: "Zabak Mua",
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zabak Mua | Luxury Makeup Artistry",
    description:
      "Luxury makeup artistry for bridal, studio sessions, home service and editorial glam.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className="light">
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          forcedTheme="light"
          enableSystem={false}
        >
          <Header />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
