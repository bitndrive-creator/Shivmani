'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  CAR_POPULAR_MAKES,
  CAR_POPULAR_MODELS,
  JEWELLERY_MAISONS,
  JEWELLERY_REFERENCE_FILTERS,
  REAL_ESTATE_TOP_COUNTRIES,
  WATCH_POPULAR_BRANDS,
  WATCH_POPULAR_MODELS,
} from '../../data/marketplace-navigation';

const categories = [
  { label: 'Real Estate', href: '/real-estate', groups: [
    { title: 'Top Countries', items: [...REAL_ESTATE_TOP_COUNTRIES] },
  ] },
  { label: 'Bikes & Cars', href: '/automobiles', groups: [
    { title: 'Popular Makes', items: [...CAR_POPULAR_MAKES] },
    { title: 'Popular Models', items: [...CAR_POPULAR_MODELS] },
  ] },
  { label: 'Jewellery & Watches', href: '/jewellery-watches', groups: [
    { title: 'Jewellery Maisons', items: [...JEWELLERY_MAISONS] },
    { title: 'Jewellery Selections', items: [...JEWELLERY_REFERENCE_FILTERS] },
    { title: 'Popular Watch Maisons', items: [...WATCH_POPULAR_BRANDS] },
    { title: 'Popular Watch Models', items: [...WATCH_POPULAR_MODELS] },
  ] },
];

const comingSoon = [
  { label: 'Jets & Yachts', slug: 'jets-yachts' },
  { label: 'Couture & Style', slug: 'couture-style' },
  { label: 'Art & Living', slug: 'art-living' },
  { label: 'Hospitality & Events', slug: 'hospitality-events' },
];

export default function Navbar({ layout = false }: { layout?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lightHeader = ['/news', '/about', '/partner-with-us', '/curated-partners'].includes(pathname) || pathname.startsWith('/real-estate/');
  const hasOwnHeader = !pathname.startsWith('/real-estate/') && !pathname.startsWith('/coming-soon/') && pathname !== '/category' && (pathname.startsWith('/category/') || pathname.split('/').filter(Boolean).length >= 2);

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
    <nav className="desktop-nav" aria-label="Main navigation">{categories.map((category) => <div className={`nav-categories${category.groups ? ' nav-brand-menu' : ''}${category.href === '/real-estate' ? ' nav-real-estate-menu' : ''}`} key={category.href}><Link className={`nav-category-link${pathname.startsWith(category.href) ? ' is-current' : ''}`} href={category.href}>{category.label}</Link>{category.groups && <div className={`brand-mega-menu${category.href === '/jewellery-watches' ? ' jewellery-mega-menu' : ''}`}>{category.groups.map((group) => <div className="brand-menu-group" key={group.title}><h3>{group.title}</h3><div>{group.items.map((item) => <a key={item} href={category.href === '/real-estate' ? `/real-estate?country=${encodeURIComponent(item)}#top-countries` : `${category.href}?search=${encodeURIComponent(item)}#${category.href === '/automobiles' ? 'featured' : 'brands'}`}>{item}</a>)}</div></div>)}</div>}</div>)}<div className="nav-categories"><button type="button" aria-haspopup="true">Coming Soon</button><div className="nav-dropdown">{comingSoon.map((category) => <Link href={`/coming-soon/${category.slug}`} key={category.slug}>{category.label}<span>↗</span></Link>)}</div></div></nav>
    <div className="header-auth"><Link className="header-sell" href="/partner-with-us">Sell / List with Us</Link><span className="header-account-links"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c.5-3.8 3-6 7-6s6.5 2.2 7 6"/></svg><Link href="/login">Log In</Link><span className="auth-or">or</span><Link href="/signup">Sign Up</Link></span></div>
    <button className="menu-toggle" type="button" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /></button>
  </div>{open && <nav className="mobile-nav" aria-label="Mobile navigation">{categories.map((category) => <div className="mobile-nav-category" key={category.href}><Link href={category.href} onClick={() => setOpen(false)}>{category.label}</Link>{category.groups?.map((group) => <details className="mobile-nav-group" key={group.title}><summary>{group.title}</summary><div>{group.items.map((item) => <a key={item} href={category.href === '/real-estate' ? `/real-estate?country=${encodeURIComponent(item)}#top-countries` : `${category.href}?search=${encodeURIComponent(item)}#${category.href === '/automobiles' ? 'featured' : 'brands'}`} onClick={() => setOpen(false)}>{item}</a>)}</div></details>)}</div>)}<p className="mobile-nav-label">Coming Soon</p>{comingSoon.map((category) => <Link href={`/coming-soon/${category.slug}`} key={category.slug} onClick={() => setOpen(false)}>{category.label}</Link>)}<Link href="/partner-with-us" onClick={() => setOpen(false)}>Sell / List with Us</Link><Link href="/login" onClick={() => setOpen(false)}>Log in</Link><Link href="/signup" onClick={() => setOpen(false)}>Sign up</Link></nav>}</header>;
}
