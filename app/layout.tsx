import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dr. Dov Ber - Modern Dental Care in Ramat Gan",
  description: "Advanced dental care with the latest technology and materials in Ramat Gan, Israel",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
