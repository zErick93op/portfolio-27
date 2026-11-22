import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"]
});

export const metadata = {
  title: "",
  description: "",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geist.className} scroll-smooth`}>
      <body>{children}</body>
    </html>
  );
}
