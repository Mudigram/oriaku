import type { Metadata } from "next";
import "@fontsource/playfair-display/400.css";
import "@fontsource/playfair-display/400-italic.css";
import "@fontsource/playfair-display/700.css";
import "@fontsource/playfair-display/700-italic.css";
import "@fontsource/source-sans-3/400.css";
import "@fontsource/source-sans-3/500.css";
import "@fontsource/source-sans-3/600.css";
import "@fontsource/source-sans-3/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Princes Azula Will you be my Valentine? ❤️",
  description: "A romantic experience created just for you by Mudi.",
  openGraph: {
    title: "Princes Azula Will you be my Valentine? ❤️",
    description: "A romantic experience created just for you by Mudi.",
    type: "website",
    images: [
      {
        url: "/og-image.jpg", // Fallback if they provide one later, otherwise it will use default behavior
        width: 1200,
        height: 630,
        alt: "Princes Azula Will you be my Valentine? ❤️",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Princes Azula Will you be my Valentine? ❤️",
    description: "A romantic experience created just for you by Mudi.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-romantic-primary/20">
        {children}
      </body>
    </html>
  );
}
