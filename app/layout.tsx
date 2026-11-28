import type { Metadata, Viewport } from "next";

export const viewport: Viewport = {
  themeColor: "#0042E6",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "ASA Architect'70",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Architect'70",
  },
};