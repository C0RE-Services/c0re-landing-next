import "./css/style.css";

import type { Metadata, Viewport } from "next";

const description =
  "c0re strength is a strength training app for iPhone. It plans each workout around your goal, schedule, equipment and recovery, and keeps your training log on your device.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.c0re.com"),
  title: {
    default: "c0re strength: strength training for iPhone",
    template: "%s | c0re strength",
  },
  description,
  applicationName: "c0re strength",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "c0re strength",
    title: "c0re strength: strength training for iPhone",
    description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "c0re strength: strength training for iPhone",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#191923",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-canvas text-white">
        <div className="flex min-h-screen flex-col">{children}</div>
      </body>
    </html>
  );
}
