import { Toaster } from "@/lib/toast/config";
import { AuthProvider } from "@/providers/auth-provider";
import { QueryProvider } from "@/providers/query-provider";
import { ThemeProvider } from "@/providers/theme-provider";
import type { Metadata } from "next";
import type React from "react";
import "./globals.css";
import { inter, unbounded } from "@/fonts";

export const metadata: Metadata = {
  metadataBase: new URL("https://artattoo.pro"),
  title: {
    default: "Artattoo | Sistema de Agendamento para Tatuadores e Estúdios",
    template: "%s | Artattoo",
  },
  description:
    "Artattoo é um sistema completo de agendamento para tatuadores e estúdios. Gerencie orçamentos, clientes, agenda, financeiro e automações em uma única plataforma.",
  applicationName: "Artattoo",
  generator: "Next.js",
  referrer: "origin-when-cross-origin",
  keywords: [
    "Artattoo",
    "sistema para tatuadores",
    "agendamento de tatuagem",
    "sistema para estúdios de tatuagem",
    "agenda para tatuadores",
    "software para estúdio de tatuagem",
    "gestão de estúdio de tatuagem",
    "SaaS tatuagem",
    "plataforma de agendamento",
    "orçamento de tatuagem online",
    "gestão de clientes tatuagem",
  ],
  authors: [{ name: "Monnuery Junior", url: "https://artattoo.pro" }],
  creator: "Monnuery Junior",
  publisher: "Artattoo",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Artattoo | Sistema de Agendamento para Tatuadores",
    description:
      "Gerencie agendamentos, orçamentos, clientes e financeiro do seu estúdio de tatuagem com o Artattoo.",
    url: "https://artattoo.pro",
    siteName: "Artattoo",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "https://artattoo.pro/og.png",
        width: 1200,
        height: 630,
        alt: "Artattoo - Sistema de Agendamento para Tatuadores",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Artattoo | Sistema de Agendamento para Tatuadores",
    description:
      "Sistema completo para estúdios de tatuagem: agenda, orçamentos, clientes, financeiro e automações.",
    images: ["https://artattoo.pro/og.png"],
    creator: "@artattoo", // se existir
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  category: "technology",
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${inter.className} ${unbounded.variable} antialiased`}>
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
