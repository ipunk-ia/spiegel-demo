import type {Metadata} from 'next';
import { DM_Sans, EB_Garamond } from 'next/font/google';
import './globals.css'; // Global styles

const ebGaramond = EB_Garamond({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-eb-garamond',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-dm-sans',
});

export const metadata: Metadata = {
  title: 'Spiegel Est. 1885 - All-Day Bar & Dining',
  description: 'Heritage-forward landing page for Spiegel All-Day Bar & Dining, established 1885, located in Kota Lama Semarang.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${ebGaramond.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased text-base selection:bg-primary-container selection:text-on-primary-container" suppressHydrationWarning>
        <div className="grain-overlay"></div>
        {children}
      </body>
    </html>
  );
}
