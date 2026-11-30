import type { Metadata } from 'next';
import './globals.css';
import Navbar from './Navbar/page';
import Footer from './footer/page';

export const metadata: Metadata = {
  title: { template: '%s | Indian Luxury House', default: 'Indian Luxury House — The Journal of Exceptional Living' },
  description: 'Stories, places and objects shaping exceptional living, seen through an Indian lens.',
  openGraph: { type: 'website', siteName: 'Indian Luxury House' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-body antialiased overflow-x-hidden">
        <Navbar layout />
        {children}
        <Footer layout />
      </body>
    </html>
  );
}
