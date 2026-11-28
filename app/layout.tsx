import AppSplash from "@/components/AppSplash";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body style={{ margin: 0, backgroundColor: "#000000" }}>
        <AppSplash />
        {children}
      </body>
    </html>
  );
}