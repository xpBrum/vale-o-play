import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vale o Play — Descubra o que vale assistir",
  description: "Filmes, séries, avaliações e onde assistir. Tudo em um só lugar.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
