'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const categories = [
  { label: 'Real Estate', href: '/real-estate' },
  { label: 'Automobiles', href: '/automobiles' },
  { label: 'Jewellery & Watches', href: '/jewellery-watches' },
  { label: 'Weddings', href: '/weddings' },
  { label: 'Hospitality', href: '/hospitality' },
  { label: 'Beauty', href: '/beauty' },
  { label: 'Curated Partners', href: '/curated-partners' },
];

export default function Navbar({ layout = false }: { layout?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lightHeader = ['/news', '/about', '/partner-with-us', '/curated-partners'].includes(pathname) || pathname.startsWith('/real-estate/');
  const hasOwnHeader = !pathname.startsWith('/real-estate/') && (pathname === '/category' || pathname.startsWith('/category/') || pathname.split('/').filter(Boolean).length >= 2);

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 40);
    const hideBrokenImage = (event: Event) => {
      const image = event.target;
      if (image instanceof HTMLImageElement) image.style.visibility = 'hidden';
    };
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('error', hideBrokenImage, true);
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('error', hideBrokenImage, true);
    };
  }, []);

  if (layout && (hasOwnHeader || pathname === '/Navbar')) return null;
  return <header className={`site-header${lightHeader ? ' site-header-light' : ''}${scrolled ? ' is-scrolled' : ''}`}><div className="site-header-inner">
    <Link href="/" className="brand-mark" aria-label="Indian Luxury House home"><Image src="/logos.png" alt="" width={44} height={44} priority /><span><strong>Indian</strong><small>Luxury House</small></span></Link>
    <nav className="desktop-nav" aria-label="Main navigation"><Link className={pathname === '/' ? 'is-current' : ''} href="/">Journal</Link><Link className={pathname === '/news' ? 'is-current' : ''} href="/news">News</Link><div className="nav-categories"><button type="button" aria-haspopup="true">Explore <span>⌄</span></button><div className="nav-dropdown">{categories.map((category) => <Link className={pathname.startsWith(category.href) ? 'is-current' : ''} href={category.href} key={category.href}>{category.label}<span>↗</span></Link>)}</div></div><Link className={pathname === '/about' ? 'is-current' : ''} href="/about">About</Link></nav>
    <Link className="header-contact" href="/partner-with-us">Partner with us <span>↗</span></Link>
    <button className="menu-toggle" type="button" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /></button>
  </div>{open && <nav className="mobile-nav" aria-label="Mobile navigation"><Link href="/" onClick={() => setOpen(false)}>Journal</Link><Link href="/news" onClick={() => setOpen(false)}>News</Link>{categories.map((category) => <Link href={category.href} key={category.href} onClick={() => setOpen(false)}>{category.label}</Link>)}<Link href="/about" onClick={() => setOpen(false)}>About</Link><Link href="/partner-with-us" onClick={() => setOpen(false)}>Partner with us</Link></nav>}</header>;
}
