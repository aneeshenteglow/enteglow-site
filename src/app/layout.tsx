import type { Metadata } from 'next';
import { GoogleTagManager } from '@next/third-parties/google';
import { Playfair_Display } from 'next/font/google';
import './globals.css';
// Brand Book 2026 styles (eg-*), shared by the header, footer and every page.
import './_home/home.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

// Editorial display serif shared by every main heading (exposed as Tailwind's `font-display`).
// Loaded as the variable font so existing bold headings get true weights, not faux bold.
const displaySerif = Playfair_Display({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: {
    default: 'Enteglow | We Build Software That Moves Your Business Forward',
    template: '%s | Enteglow Technology Consultancy',
  },
  description:
    'Elevating business concepts to robust digital realities with cutting-edge technology. We engineer scalable, high-performance software solutions for the modern enterprise.',
  keywords: [
    'Enteglow Technology Consultancy',
    'AI Application Development',
    'Web App Development',
    'Website Development',
    'Web Maintenance and Cloud Hosting',
    'Custom Software Engineering',
    'Enterprise Architecture',
  ],
  authors: [{ name: 'Enteglow Team' }],
  creator: 'Enteglow',
  publisher: 'Enteglow',
  metadataBase: new URL('https://entelgow.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://entelgow.com',
    title: 'Enteglow | We Build Software That Moves Your Business Forward',
    description:
      'Elevating business concepts to robust digital realities with cutting-edge technology.',
    siteName: 'Enteglow',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Enteglow | Software That Moves Your Business Forward',
    description:
      'Scalable, high-performance software solutions for the modern enterprise.',
    creator: '@enteglow',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${displaySerif.variable} light scroll-smooth`}>
      <head>
        <script
          id="google-tag-manager"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-5RCQ4684');`,
          }}
        />
      </head>
      <body className="bg-background text-on-surface antialiased overflow-x-hidden min-h-screen flex flex-col font-sans selection:bg-electric-blue selection:text-white">
        <GoogleTagManager gtmId="GTM-5RCQ4684" />
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5RCQ4684"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
            title="Google Tag Manager"
          />
        </noscript>
        <Header />
        <main id="main-content" className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
