import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google"; // Adicionando a Inter para o toque elegante
import "./globals.css";

// Importando os componentes globais
import Logo from "./_components/Logo/page";
import Footer from "./_components/Footer/page";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Absolute Cinema | O Cinema em sua Essência",
  description: "Explore o melhor do cinema mundial com a curadoria Absolute Cinema.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br" className={`${geistSans.variable} ${inter.variable} antialiased`}>
      <body style={{ backgroundColor: '#000', margin: 0 }}>
        {/* O Logo fica aqui se ele for o Header fixo de todas as páginas */}
        <Logo />
        
        {/* O 'children' é onde o conteúdo da Home ou de outras páginas vai entrar */}
        <main style={{ flex: 1 }}>
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}