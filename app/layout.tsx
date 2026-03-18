import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Kangru | Where Data Becomes Action",
  description: "Bridging the gap between the classroom and the living room.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${nunito.variable} font-sans antialiased text-[var(--color-dojo-text)] bg-[var(--color-dojo-bg)]`}>
        {children}
      </body>
    </html>
  );
}
