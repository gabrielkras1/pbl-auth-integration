import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Importamos os componentes que criamos nas pastas src/components
import { Providers } from "@/components/Providers";
import Header from "@/components/Header";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PBL - Integração Auth.js",
  description: "Sistema de autenticação com persistência em JSON local",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-br">
      <body className={inter.className}>
        {/* O Providers (SessionProvider) deve envolver tudo o que 
            precisa acessar os dados do usuário logado.
        */}
        <Providers>
          <div className="min-h-screen bg-zinc-50 text-zinc-950">
            {/* O Header aparece em todas as páginas do sistema */}
            <Header />
            
            {/* O children é onde o conteúdo de cada página (page.tsx) será renderizado */}
            <main>
              {children}
            </main>
          </div>
        </Providers>
      </body>
    </html>
  );
}