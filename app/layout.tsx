import type { Metadata, Viewport } from "next";

export const viewport: Viewport = {
  themeColor: "#0038D1",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover", // จำเป็นเพื่อให้ env(safe-area-inset-top) ทำงานบน iPhone
};

export const metadata: Metadata = {
  title: "ASA | สถาปนิก'70",
  description: "ARCHITECT'70 UNHEARD HEIGHTS - 27 APR – 02 MAY 2027",
  appleWebApp: {
    capable: true, // บังคับเต็มจอบน iOS
    title: "สถาปนิก'70",
    statusBarStyle: "black-translucent",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body style={{ margin: 0, backgroundColor: "#000000" }}>
        {children}
      </body>
    </html>
  );
}