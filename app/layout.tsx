import { AuthProvider } from "@descope/nextjs-sdk";
import "./globals.css";

export const metadata = {
  title: "Descope + Next.js PoC",
  description: "Proof of concept with Descope authentication",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider projectId="P34i2wk2Plnw4waLOHFmKIYj1to6">
      <html lang="en">
        <body>{children}</body>
      </html>
    </AuthProvider>
  );
}
