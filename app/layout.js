import './globals.css';
import { Playfair_Display, Inter } from 'next/font/google';
import AppProviders from './providers';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata = {
  title: 'TECHBUILDERZ — Every Bean Has A Story',
  description:
    'A cinematic luxury coffee experience. Crafted in the spirit of Apple, Tesla, Porsche, and Louis Vuitton.',
  metadataBase: new URL('https://techbuilderz.example'),
  openGraph: {
    title: 'TECHBUILDERZ — Every Bean Has A Story',
    description: 'A cinematic luxury coffee experience.',
    type: 'website',
  },
};

export const viewport = {
  themeColor: '#1A120B',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);',
          }}
        />
      </head>
      <body className="font-sans antialiased bg-espresso text-cream">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
