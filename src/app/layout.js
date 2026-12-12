import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"]
});

export const metadata = {
  title: "Erick Carpio | Portfafolio",
  description:"Conoce mi portafolio, las tecnologías que utilizo, los proyectos que he desarrollado y cómo puedes contactarme para colaborar en futuros proyectos.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${geist.className} scroll-smooth motion-reduce:scroll-auto`}>
      <body>{children}</body>
    </html>
  );
}
