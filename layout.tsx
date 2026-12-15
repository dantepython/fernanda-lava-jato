import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Fernanda Lava Jato | Lava Jato em Recife - Qualidade e Confiança',
  description: 'Fernanda Lava Jato - Serviços de lavagem automotiva em Recife. Lavagem completa, polimento, higienização interna e muito mais. Agende seu horário!',
  keywords: ['lava jato', 'lavagem automotiva', 'Recife', 'polimento', 'higienização', 'detailing', 'carro'],
  authors: [{ name: 'Fernanda Lava Jato' }],
  creator: 'Fernanda Lava Jato',
  publisher: 'Fernanda Lava Jato',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://fernandalavajato.com.br',
    siteName: 'Fernanda Lava Jato',
    title: 'Fernanda Lava Jato | Lava Jato em Recife',
    description: 'Serviços de lavagem automotiva em Recife. Qualidade, confiança e atendimento especializado.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Fernanda Lava Jato - Lava Jato em Recife',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fernanda Lava Jato | Lava Jato em Recife',
    description: 'Serviços de lavagem automotiva em Recife. Qualidade e confiança.',
    images: ['/og-image.jpg'],
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0f1a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}