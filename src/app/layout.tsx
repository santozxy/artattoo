import { Toaster } from "@/lib/toast/config";
import { AuthProvider } from "@/providers/auth-provider";
import { QueryProvider } from "@/providers/query-provider";
import { ThemeProvider } from "@/providers/theme-provider";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import type React from "react";
import "./globals.css";

const PJS = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Rentz - Controle de aluguéis",
  description:
    "Facilite o processo de reserva de espaços com Rentz, o sistema de controle de aluguéis que simplifica a gestão de propriedades e contratos.",
  openGraph: {
    title: "Rentz - Controle de aluguéis",
    description:
      "Facilite o processo de reserva de espaços com Rentz, o sistema de controle de aluguéis que simplifica a gestão de propriedades e contratos.",
    url: "https://rentz.pro",
    images: [
      {
        url: `https://rentz.pro/og.png`,
        width: 1200,
        height: 630,
      },
    ],
    type: "website",
    locale: "pt-BR",
  },
  creator: "Monnuery Junior",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: "Rentz - Controle de aluguéis",
    description:
      "Facilite o processo de reserva de espaços com Rentz, o sistema de controle de aluguéis que simplifica a gestão de propriedades e contratos.",
    card: "summary_large_image",
  },
  keywords: [
    "Aluguel",
    "Rentz",
    "Sistema",
    "Controle de aluguéis",
    "Aluguéis",
    "Propriedades",
    "Rentz.pro",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${PJS.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <QueryProvider>
            <AuthProvider>{children}</AuthProvider>
          </QueryProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
