import { Chilanka } from "next/font/google";
import "./globals.css";

const chilanka = Chilanka({ weight: "400", subsets: ["latin"], display: "swap" });

export const metadata = {
  title: "sorry",
  robots: { index: false, follow: false },
};

export const viewport = { themeColor: "#0c1433" };

export default function RootLayout({ children }) {
  return (
    <html lang="ml-Latn" className={chilanka.className}>
      <body>{children}</body>
    </html>
  );
}
