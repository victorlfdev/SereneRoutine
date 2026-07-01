import { Outfit, Quicksand } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "SereneRoutine | Seu Dashboard de Rotina e Paz Mental",
  description: "Um painel interativo para otimizar seu sono, estruturar sua rotina e reduzir a ansiedade diariamente.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${outfit.variable} ${quicksand.variable}`}>
      <body>{children}</body>
    </html>
  );
}
