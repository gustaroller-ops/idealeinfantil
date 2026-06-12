import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Ideale Infantil — Moda Infantil, Juvenil e Fantasias",
    template: "%s | Ideale Infantil",
  },
  description: "Vestimos crianças (P ao 16 anos) com Moda Infantil, Fantasias e Acessórios. Enviamos para todo o Brasil. Confira nossa loja online!",
  keywords: ["moda infantil", "roupa infantil", "fantasia infantil", "roupa criança", "moda juvenil"],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://idealeinfantil.shop",
    siteName: "Ideale Infantil",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body style={{ fontFamily: "'Inter', system-ui, sans-serif", margin: 0, padding: 0 }}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
