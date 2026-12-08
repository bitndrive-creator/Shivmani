'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const categories = [
  ['Real Estate', '/real-estate'], ['Bike and Cars', '/automobiles'],
  ['Jewellery & Watches', '/jewellery-watches'], ['Weddings', '/weddings'],
  ['Hospitality', '/hospitality'], ['Beauty', '/beauty'], ['Curated Partners', '/curated-partners'],
  ['Jets & Yachts · Coming Soon', '/coming-soon/jets-yachts'], ['Couture & Style · Coming Soon', '/coming-soon/couture-style'],
  ['Art & Living · Coming Soon', '/coming-soon/art-living'], ['Hospitality & Events · Coming Soon', '/coming-soon/hospitality-events'],
  ['Accessories · Coming Soon', '/coming-soon/accessories'], ['Bikes · Coming Soon', '/coming-soon/bikes'],
  ['Collectibles · Coming Soon', '/coming-soon/collectibles'], ['Flowers · Coming Soon', '/coming-soon/flowers'],
  ['Rentals · Coming Soon', '/coming-soon/rentals'], ['Signature · Coming Soon', '/coming-soon/signature'],
];

export default function Footer({ layout = false }: { layout?: boolean }) {
  const pathname = usePathname();
  const routeProvidesFooter = layout && !pathname.startsWith('/coming-soon/') && (pathname === '/Navbar' || pathname === '/footer' || (pathname.split('/').filter(Boolean).length === 1 && !['/', '/about', '/automobiles', '/beauty', '/category', '/curated-partners', '/hospitality', '/jewellery-watches', '/Navbar', '/news', '/partner-with-us', '/real-estate', '/weddings', '/footer'].includes(pathname)));
  if (routeProvidesFooter) return null;
  return <footer className="site-footer"><div className="footer-main"><div className="footer-brand"><Link href="/" className="brand-mark"><Image src="/logos.png" alt="" width={48} height={48} /><span><strong>Indian</strong><small>Luxury House</small></span></Link><p>Stories, places and objects shaping exceptional living — seen through an Indian lens.</p></div><div><p className="footer-label">Explore</p>{categories.map(([name, href]) => <Link key={href} href={href}>{name}</Link>)}</div><div><p className="footer-label">The House</p><Link href="/news">News & Journal</Link><Link href="/about">About us</Link><Link href="/curated-partners">Curated partners</Link><Link href="/partner-with-us">Partner with us</Link></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Indian Luxury House</span></div></footer>;
}
