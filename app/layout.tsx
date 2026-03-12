import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Moore's Packing & Moving | Trusted Local Movers Springfield MO",
  description:
    "Trusted by homes and businesses across Springfield, MO. Moore's Packing & Moving delivers top-rated packing and moving services for 40+ years. Get your free quote today.",
  openGraph: {
    title: "Moore's Packing & Moving | Trusted Local Movers Springfield MO",
    description:
      "Trusted by homes and businesses across Springfield, MO. 40+ years of expert packing and moving services.",
    url: "https://moorespackingandmoving.com",
    siteName: "Moore's Packing & Moving",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main style={{ paddingTop: "90px" }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
