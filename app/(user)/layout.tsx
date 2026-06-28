import '../../styles/globals.css';
import type { Metadata } from 'next';
import Header from '@/components/ui/Header';
import LayeredBackdrop from '@/components/ui/LayeredBackdrop';

export const metadata: Metadata = {
  title: 'Austine Ndauwa — Full-Stack Developer',
  description:
    'Full-stack developer building production web & mobile apps that handle real money and real data. Currently powering an AgriFinTech platform for 200+ daily users.',
  keywords:
    'Austine Ndauwa, full-stack developer, React, Next.js, Node.js, Kotlin, Nairobi, Kenya, portfolio',
  openGraph: {
    title: 'Austine Ndauwa — Full-Stack Developer',
    description:
      'Full-stack developer building production web & mobile apps that handle real money and real data.',
    type: 'website',
    siteName: 'Austine Ndauwa'
  },
  twitter: {
    card: 'summary_large_image',
    site: '@Arbitroy',
    title: 'Austine Ndauwa — Full-Stack Developer'
  }
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* Clash Display + General Sans from Fontshare */}
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@500,600,700&f[]=general-sans@400,500,600,700&display=swap"
          rel="stylesheet"
        />
        {/* Space Mono from Google Fonts */}
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-ink text-white antialiased">
        <LayeredBackdrop />
        <Header />
        <main className="relative z-0">{children}</main>
      </body>
    </html>
  );
};

export default RootLayout;
