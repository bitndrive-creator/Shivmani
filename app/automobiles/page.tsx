'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { CAR_POPULAR_MAKES, CAR_POPULAR_MODELS } from '../../data/marketplace-navigation';

const NAV_LINKS = [
  { label: 'Home',                href: '/'                  },
  { label: 'News',                href: '/news'              },
  { label: 'Real Estate',         href: '/real-estate'       },
  { label: 'Automobiles',         href: '/automobiles'       },
  { label: 'Jewellery & Watches', href: '/jewellery-watches' },
  { label: 'Weddings',            href: '/weddings'          },
  { label: 'Curated Partners',    href: '/curated-partners'  },
  { label: 'Partner With Us',     href: '/partner-with-us'   },
  { label: 'About',               href: '/about'             },
];

const THIS_CATEGORY = 'Automobiles';
const THIS_CAT_SLUG = 'automobiles';
const API_BASE = 'https://api.indianluxuryhouse.com';

const LAUNCHES = [
  { slug: 'rolls-royce-spectre-india',    type: 'Electric Coupe',    segment: 'Cars',  name: 'Rolls-Royce Spectre',    brand: 'Rolls-Royce',  price: '₹7.5 Cr onwards',   power: '577 bhp',   img: '/images/hero-cars.jpg',      tag: 'New Launch',  highlight: 'First all-electric ultra-luxury'    },
  { slug: 'bentley-bentayga-ewb-india',   type: 'Ultra Luxury SUV',  segment: 'Cars',  name: 'Bentley Bentayga EWB',   brand: 'Bentley',      price: '₹5.25 Cr onwards',  power: '542 bhp',   img: '/images/automobiles.jpg',    tag: 'New Arrival', highlight: 'Extended wheelbase, rear sanctuary' },
  { slug: 'lamborghini-urus-se-india',    type: 'Super SUV',         segment: 'Cars',  name: 'Lamborghini Urus SE',    brand: 'Lamborghini',  price: '₹4.18 Cr onwards',  power: '789 bhp',   img: '/images/placeholder-car.jpg',tag: 'Hybrid',      highlight: 'Plug-in hybrid super SUV'           },
  { slug: 'ferrari-roma-spider-india',    type: 'Grand Tourer',      segment: 'Cars',  name: 'Ferrari Roma Spider',    brand: 'Ferrari',      price: '₹4.02 Cr onwards',  power: '620 bhp',   img: '/images/automobiles.jpg',    tag: 'Limited',     highlight: 'Open-top Italian perfection'        },
  { slug: 'ducati-panigale-v4-sp2',       type: 'Superbike',         segment: 'Bikes', name: 'Ducati Panigale V4 SP2', brand: 'Ducati',       price: '₹64.98 L onwards',  power: '215.5 bhp', img: '/images/bike.jpeg',          tag: 'Track Ready', highlight: 'Track-derived performance'          },
];

const DEALERS = [
  { slug: 'navnit-motors-mumbai',      name: 'Navnit Motors',     brands: ['Rolls-Royce', 'Bentley', 'Lamborghini'], city: 'Mumbai',    established: '1952', img: '/images/dealer-navnit.jpg',      specialty: 'Ultra Luxury Multi-Brand', rating: '4.9' },
  { slug: 'performance-cars-delhi',    name: 'Performance Cars',  brands: ['Ferrari', 'Maserati', 'Lotus'],          city: 'New Delhi', established: '1998', img: '/images/dealer-performance.jpg', specialty: 'Italian Sports Cars',      rating: '4.8' },
  { slug: 'bimal-auto-agency-mumbai',  name: 'Bimal Auto Agency', brands: ['Porsche', 'Aston Martin'],               city: 'Mumbai',    established: '1963', img: '/images/dealer-bimal.jpg',       specialty: 'Performance & GT Cars',    rating: '4.9' },
  { slug: 'infinity-cars-mumbai',      name: 'Infinity Cars',     brands: ['Mercedes-Benz AMG', 'BMW M'],            city: 'Mumbai',    established: '2005', img: '/images/dealer-infinity.jpg',    specialty: 'German Performance',       rating: '4.7' },
];

const CAT_IMAGE_MAP: Record<string, string> = {
  'Real Estate':         '/images/real-estate.jpg',
  'Automobiles':         '/images/automobiles.jpg',
  'Jewellery & Watches': '/images/Jewellery.png',
  'Weddings':            '/images/hero-weddings.jpg',
  'Curated Partners':    '/images/hero-partners.jpg',
};

// ── API POST TYPE ──────────────────────────────────────────────
interface Post {
  _id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  author: string;
  readTime: number;
  isPublished: boolean;
  createdAt: string;
  coverImage?: string; // ✅ added
}

// ── IMAGE URL HELPER ───────────────────────────────────────────
function getImg(coverImage?: string, category?: string): string {
  if (coverImage) {
    if (coverImage.startsWith('http')) return coverImage;
    if (coverImage.startsWith('/uploads/')) return `${API_BASE}${coverImage}`;
    return `${API_BASE}/uploads/${coverImage}`;
  }
  return CAT_IMAGE_MAP[category ?? ''] ?? '/images/automobiles.jpg';
}

// ── ILH LOGO ──────────────────────────────────────────────────
function ILHLogo({ size = 36 }: { size?: number }) {
  const gold = '#C9A84C', emerald = '#2A7A6A';
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <path d="M40 62C40 62 34 50 33 40C32 30 36 22 40 18C44 14 50 14 52 20C54 26 48 32 44 37C40 42 40 48 42 54C44 60 40 62 40 62Z" fill={gold} opacity="0.9"/>
      <path d="M44 28C52 20 64 16 66 20C68 24 62 32 54 36C48 39 44 36 44 36" stroke={gold} strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      <path d="M42 34C50 22 62 12 68 14C72 16 68 28 60 34C54 38 42 36 42 36" stroke={gold} strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.5"/>
      <ellipse cx="30" cy="44" rx="5" ry="2.5" fill={emerald} transform="rotate(-30 30 44)" opacity="0.8"/>
      <ellipse cx="26" cy="50" rx="5" ry="2.5" fill={emerald} transform="rotate(-20 26 50)" opacity="0.7"/>
      <ellipse cx="28" cy="38" rx="4.5" ry="2"  fill={emerald} transform="rotate(-45 28 38)" opacity="0.7"/>
      <circle cx="52" cy="12" r="1.5" fill={gold}/>
      <circle cx="56" cy="10" r="1.2" fill={gold} opacity="0.8"/>
    </svg>
  );
}

function LaunchCard({ car, carousel = false, anchorId }: { car: typeof LAUNCHES[0]; carousel?: boolean; anchorId?: string }) {
  const [saved, setSaved] = useState(false);
  const query = `/automobiles?search=${encodeURIComponent(car.name)}#featured`;

  return (
    <article id={anchorId} className={carousel ? 'trending-listing-card auto-listing-card' : 'featured-card auto-featured-card'}>
      <div className={carousel ? 'trending-listing-image' : 'featured-image'}>
        <Image src={car.img} alt={`${car.name} ${car.segment.toLowerCase()}`} fill sizes={carousel ? '(max-width: 700px) 82vw, 20vw' : '(max-width: 700px) 90vw, 25vw'} style={{ objectFit: 'cover' }} onError={(event) => { event.currentTarget.style.opacity = '0'; }} />
        <span className="trending-category-tag">{car.segment}</span>
        <span className="trending-listing-badge">{car.tag}</span>
        {carousel && <button className={`trending-favourite${saved ? ' is-saved' : ''}`} type="button" aria-label={saved ? `Remove ${car.name} from saved vehicles` : `Save ${car.name}`} aria-pressed={saved} onClick={() => setSaved((value) => !value)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" /></svg></button>}
        {!carousel && <span className="auto-image-caption">{car.highlight}</span>}
      </div>
      <div className={carousel ? 'trending-listing-copy' : 'featured-copy'}>
        <p className={carousel ? 'trending-demo-price' : 'featured-price'}>{car.price}</p>
        <p className="auto-card-brand">{car.brand}</p>
        <h3>{car.name}</h3>
        <p className={carousel ? 'trending-listing-location auto-card-specs' : 'featured-location auto-card-specs'}>{car.type}<span aria-hidden="true"> · </span>{car.power}</p>
        <Link className={carousel ? 'trending-details-link' : 'featured-view'} href={query}>View details <span aria-hidden="true">↗</span></Link>
      </div>
    </article>
  );
}

// ── DEALER CARD ─────────────────────────────────────────────────
function DealerCard({ d }: { d: typeof DEALERS[0] }) {
  const [hov, setHov] = useState(false);
  return (
    <Link
      href={`/automobiles/dealers/${d.slug}`}
      style={{ display: 'block', textDecoration: 'none', background: hov ? '#F5F0E8' : '#fff', border: `1px solid rgba(201,168,76,${hov ? '0.3' : '0.12'})`, transition: 'all .3s', boxShadow: hov ? '0 6px 24px rgba(0,0,0,0.07)' : 'none' }}
    >
      <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
        <div style={{ position: 'relative', paddingBottom: '56%', overflow: 'hidden', background: '#1A1A1A' }}>
          <Image src={d.img} alt={d.name} fill style={{ objectFit: 'cover', transition: 'transform .6s', transform: hov ? 'scale(1.05)' : 'scale(1)' }} sizes="25vw" onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
          <div style={{ position: 'absolute', top: 14, right: 14, background: 'rgba(10,10,10,0.82)', border: '1px solid rgba(201,168,76,0.25)', padding: '4px 10px' }}>
            <span style={{ fontSize: 8, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(201,168,76,0.65)' }}>Est. {d.established}</span>
          </div>
        </div>
        <div style={{ padding: '20px 22px 24px' }}>
          <div style={{ width: hov ? 32 : 16, height: 1, background: '#C9A84C', marginBottom: 14, transition: 'width .35s' }} />
          <h3 style={{ fontFamily: 'Georgia,serif', fontSize: 18, fontWeight: 400, color: hov ? '#8B6914' : '#1A1A1A', marginBottom: 5, letterSpacing: '0.01em', transition: 'color .25s' }}>{d.name}</h3>
          <p style={{ fontSize: 10, color: 'rgba(107,101,88,0.55)', marginBottom: 14, letterSpacing: '0.04em' }}>📍 {d.city}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
            {d.brands.map(b => <span key={b} style={{ fontSize: 8, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#C9A84C', background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.18)', padding: '4px 8px' }}>{b}</span>)}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(201,168,76,0.1)', paddingTop: 14 }}>
            <p style={{ fontSize: 15, color: 'rgba(107,101,88,0.45)', letterSpacing: '0.06em' }}>{d.specialty}</p>
            <span style={{ fontSize: 15, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#C9A84C', opacity: hov ? 1 : 0, transition: 'opacity .25s' }}>Visit →</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

// ── EDITORIAL CARD (API data) ─────────────────────────────────
function EditorialCard({ post, big = false }: { post: Post; big?: boolean }) {
  const [hov, setHov] = useState(false);

  // ✅ coverImage from API, fallback to category default
  const imgSrc = getImg(post.coverImage, post.category);
  const postUrl = `/${THIS_CAT_SLUG}/${post.slug}`;
  const authorName = /manish\s+tharwani/i.test(post.author.trim()) ? '' : post.author;

  const formatDate = (iso: string) => {
    try { return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); }
    catch { return iso; }
  };

  return (
    <Link
      href={postUrl}
      style={{ display: 'block', textDecoration: 'none', background: hov ? '#F5F0E8' : '#FAFAF8', transition: 'background .2s', border: '1px solid rgba(0,0,0,0.06)', height: '100%' }}
    >
      <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{ height: '100%' }}>
        <div style={{ position: 'relative', paddingBottom: big ? '55%' : '60%', overflow: 'hidden', background: '#1A1A1A' }}>
          <Image src={imgSrc} alt={post.title} fill
            style={{ objectFit: 'cover', transition: 'transform .6s', transform: hov ? 'scale(1.05)' : 'scale(1)' }}
            sizes={big ? '50vw' : '33vw'}
            onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
          />
          {big && <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,10,10,0.6) 0%, transparent 55%)' }} />}
          <span style={{ position: 'absolute', top: 14, left: 14, fontSize: 8, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#C9A84C', background: 'rgba(10,10,10,0.85)', padding: '5px 10px', border: '1px solid rgba(201,168,76,0.25)' }}>
            {post.category}
          </span>
        </div>
        <div className="editorial-card-copy" style={{ padding: big ? '24px 26px 28px' : '18px 20px 22px' }}>
          <div style={{ width: hov ? 38 : 18, height: 1, background: '#C9A84C', marginBottom: 14, transition: 'width .35s' }} />
          <h3 style={{ fontFamily: 'Georgia,serif', fontWeight: 400, fontSize: big ? 21 : 17, lineHeight: 1.4, color: '#171714', marginBottom: 10, transition: 'color .25s', letterSpacing: '0.01em', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {post.title}
          </h3>
          <p style={{ fontSize: 16, color: '#6B6560', lineHeight: 1.75, marginBottom: 16, fontWeight: 300, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {post.excerpt}
          </p>
          <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(201,168,76,0.1)', paddingTop: 12 }}>
            {authorName && <span style={{ fontSize: 15, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#25231e', fontWeight: 500 }}>{authorName}</span>}
            <span style={{ fontSize: 15, color: '#5a564e' }}>{formatDate(post.createdAt)} · {post.readTime} min</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

// ── EDITORIAL SKELETON ─────────────────────────────────────────
function EditorialSkeleton({ big = false }: { big?: boolean }) {
  return (
    <div style={{ background: '#FAFAF8', border: '1px solid rgba(0,0,0,0.06)', height: '100%' }}>
      <div style={{ paddingBottom: big ? '55%' : '60%', background: 'linear-gradient(90deg,#f0ebe0 25%,#e8e2d4 50%,#f0ebe0 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
      <div style={{ padding: big ? '24px 26px' : '18px 20px' }}>
        <div style={{ height: 1, width: 18, background: '#C9A84C', marginBottom: 14 }} />
        <div style={{ height: 16, background: '#e8e2d4', borderRadius: 2, marginBottom: 8, width: '85%' }} />
        <div style={{ height: 16, background: '#e8e2d4', borderRadius: 2, marginBottom: 16, width: '65%' }} />
        <div style={{ height: 12, background: '#ede8dd', borderRadius: 2, width: '50%' }} />
      </div>
    </div>
  );
}

// ── AUTOMOBILES PAGE ───────────────────────────────────────────
export default function AutomobilesPage() {
  const [activeSegment, setActiveSegment] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const trendingRailRef = useRef<HTMLDivElement>(null);
  const newRailRef = useRef<HTMLDivElement>(null);
  const segments = ['All', 'Cars', 'Bikes'];
  const segmentFiltered = activeSegment === 'All' ? LAUNCHES : LAUNCHES.filter(c => c.segment === activeSegment);
  const filtered = segmentFiltered.filter((car) => !searchTerm || `${car.brand} ${car.name} ${car.type}`.toLocaleLowerCase().includes(searchTerm.toLocaleLowerCase()));
  const newToMarket = filtered.filter(car => car.tag !== 'Limited');
  const hasSearchSelection = Boolean(searchTerm);
  const moveCarousel = (railRef: typeof trendingRailRef, direction: -1 | 1) => {
    const rail = railRef.current;
    const card = rail?.querySelector<HTMLElement>('.auto-listing-card');
    if (rail) rail.scrollBy({ left: direction * ((card?.getBoundingClientRect().width ?? rail.clientWidth) + 26), behavior: 'smooth' });
  };

  const [editorialPosts, setEditorialPosts] = useState<Post[]>([]);
  const [editorialLoading, setEditorialLoading] = useState(true);

  useEffect(() => {
    setSearchTerm(new URLSearchParams(window.location.search).get('search') ?? '');
    const fetchPosts = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/editorials`);
        if (!res.ok) return;
        const data: Post[] = await res.json();
        const categoryPosts = data.filter(p => p.isPublished && p.category === THIS_CATEGORY);
        setEditorialPosts(categoryPosts);
      } catch (err) {
        console.error('Editorial fetch error:', err);
      } finally {
        setEditorialLoading(false);
      }
    };
    fetchPosts();
  }, []);

  return (
    <>
      <main>

       
       
{/* ══ HERO ══════════════════════════════════════════════ */}
<section className="ilh-hero-section automobiles-hero">
  <img 
    src="/images/automobiles.jpg" 
    alt="Luxury Automobiles India"
  />
  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,10,10,0.7) 0%, rgba(10,10,10,0.2) 40%, rgba(10,10,10,0.0) 100%)' }} />
  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(110deg, rgba(10,10,10,0.3) 0%, transparent 55%)' }} />

  <div className="ilh-hero-text" style={{ position: 'absolute', inset: 0, zIndex: 10, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '0 24px 60px' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20, fontSize: 15, letterSpacing: '0.26em', textTransform: 'uppercase', color: '#C9A84C' }}>
      <Link href="/" className="ilh-breadcrumb-link" style={{ color: '#C9A84C', textDecoration: 'none', fontWeight: 700 }}>Home</Link>
      <span>/</span>
      <span style={{ fontWeight: 700 }}>Bikes & Cars</span>
    </div>
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(10,10,10,0.85)', border: '1px solid rgba(201,168,76,0.3)', padding: '8px 16px', marginBottom: 20, width: 'fit-content' }}>
      <span style={{ color: '#C9A84C', fontSize: 16 }}>✦</span>
      <span style={{ fontSize: 12, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#fff', fontWeight: 700 }}>Bikes & Cars</span>
    </div>
    <h1 style={{ fontFamily: 'Georgia,serif', fontSize: 'clamp(32px,6vw,72px)', fontWeight: 700, color: '#fff', lineHeight: 1.1, marginBottom: 18, letterSpacing: '0.015em' }}>
      Bikes <em style={{ color: '#e6d7b8', fontStyle: 'italic' }}>&amp; Cars</em>
    </h1>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8, flexWrap: 'wrap' }}>
      <span style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C9A84C', fontWeight: 700 }}>Indian Luxury House</span>
      <span style={{ color: 'rgba(201,168,76,0.4)' }}>·</span>
      {/* <span style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(40,39,34,0.5)' }}>
        {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).toUpperCase()}
      </span> */}
    </div>
    {/* <p style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(40,39,34,0.4)', marginBottom: 0 }}>· Luxury Automobiles India</p> */}
  </div>
</section>

<style>{`
  @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
  .ilh-breadcrumb-link { color: inherit; text-decoration: none; transition: color .2s; }
  .ilh-breadcrumb-link:hover { color: #C9A84C; }
  .ilh-view-all { font-size: 9px; letter-spacing: 0.22em; text-transform: uppercase; color: #C9A84C; text-decoration: none; border-bottom: 1px solid rgba(201,168,76,0.35); padding-bottom: 2px; transition: border-color .2s; }
  .ilh-view-all:hover { border-color: #C9A84C; }
  .ilh-cta-primary { font-size: 10px; letter-spacing: 0.28em; text-transform: uppercase; color: #1A1A1A; background: #C9A84C; padding: 16px 44px; text-decoration: none; font-weight: 700; transition: background .3s; display: inline-block; }
  .ilh-cta-primary:hover { background: #DFC27A; }
  .ilh-cta-secondary { font-size: 10px; letter-spacing: 0.28em; text-transform: uppercase; color: #C9A84C; border: 1px solid rgba(201,168,76,0.5); padding: 16px 44px; text-decoration: none; transition: all .3s; display: inline-block; }
  .ilh-cta-secondary:hover { background: rgba(201,168,76,0.08); border-color: #C9A84C; }

  /* HERO */
  .ilh-hero-section { position: relative; width: 100%; background: #0A0A0A; overflow: hidden; }
  .ilh-hero-section img { width: 100% !important; display: block !important; height: auto !important; }

  /* MOBILE — text neeche */
  @media(max-width:767px){
    .ilh-hero-text { padding: 0 24px 40px !important; }
    .ilh-auto-launches  { grid-template-columns: 1fr !important; }
    .ilh-auto-dealers   { grid-template-columns: repeat(2,1fr) !important; }
    .ilh-auto-editorial { grid-template-columns: 1fr !important; }
  } 
    @media(max-width:767px){
  .ilh-hero-section img { transform: translateY(40px) !important; }
  .ilh-auto-launches  { grid-template-columns: 1fr !important; }
  .ilh-auto-dealers   { grid-template-columns: repeat(2,1fr) !important; }
  .ilh-auto-editorial { grid-template-columns: 1fr !important; }
}

  /* DESKTOP — full height, car center */
  @media(min-width:768px){
    .ilh-hero-section { height: 100vh; }
    .ilh-hero-section img { height: 100vh !important; object-fit: cover !important; object-position: center 30% !important; }
    .ilh-hero-text { padding: 0 60px 80px !important; }
  }

  @media(max-width:480px){ .ilh-auto-dealers { grid-template-columns: 1fr !important; } }
  @media(min-width:768px) and (max-width:1023px){
    .ilh-auto-launches { grid-template-columns: repeat(2,1fr) !important; }
    .ilh-auto-dealers  { grid-template-columns: repeat(2,1fr) !important; }
  }
`}</style>
        {/* <section style={{ position: 'relative', height: '100vh', minHeight: 640, maxHeight: 920, overflow: 'hidden', background: '#F7F4ED' }}>
          <Image src="/images/automobiles.jpg" alt="Luxury Automobiles India" fill priority style={{ objectFit: 'cover', objectPosition: 'center' }} quality={95} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,10,10,0.96) 0%, rgba(10,10,10,0.4) 45%, rgba(10,10,10,0.1) 100%)' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(110deg, rgba(10,10,10,0.65) 0%, transparent 55%)' }} />
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg,transparent,#C9A84C,transparent)', opacity: 0.5 }} />

          <div style={{ position: 'relative', zIndex: 10, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '0 60px 100px', maxWidth: 900 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24, fontSize: 15, letterSpacing: '0.26em', textTransform: 'uppercase', color: 'rgba(201,168,76,0.4)' }}>
              <Link href="/" className="ilh-breadcrumb-link">Home</a>
              <span style={{ opacity: 0.4 }}>/</span>
              <span style={{ color: '#C9A84C' }}>Bikes & Cars</span>
            </div>

            <p style={{ fontSize: 15, letterSpacing: '0.5em', textTransform: 'uppercase', color: 'rgba(201,168,76,0.6)', marginBottom: 18 }}>Indian Luxury House</p>
            <h1 style={{ fontFamily: 'Georgia,serif', fontSize: 'clamp(44px,8vw,100px)', fontWeight: 300, color: '#282722', lineHeight: 1.03, marginBottom: 22, letterSpacing: '0.015em' }}>
              Bikes <em style={{ color: '#DFC27A', fontStyle: 'italic' }}>&amp; Cars</em>
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24, fontSize: 15, letterSpacing: '0.26em', textTransform: 'uppercase', color: '#C9A84C' }}>
  <Link href="/" className="ilh-breadcrumb-link" style={{ color: '#C9A84C', textDecoration: 'none', fontWeight: 700 }}>Home</a>
  <span style={{ color: '#C9A84C' }}>/</span>
  <span style={{ color: '#C9A84C', fontWeight: 700 }}>Bikes & Cars</span>
</div>

<p style={{ fontSize: 15, letterSpacing: '0.5em', textTransform: 'uppercase', color: '#C9A84C', marginBottom: 18, fontWeight: 700 }}>Indian Luxury House</p>

<h1 style={{ fontFamily: 'Georgia,serif', fontSize: 'clamp(44px,8vw,100px)', fontWeight: 700, color: '#282722', lineHeight: 1.03, marginBottom: 22, letterSpacing: '0.015em' }}>
  Bikes <em style={{ color: '#DFC27A', fontStyle: 'italic' }}>&amp; Cars</em>
</h1>
             <p style={{ fontSize: 16, color: 'rgba(40,39,34,0.5)', fontWeight: 300, lineHeight: 1.75, maxWidth: 520, marginBottom: 44, letterSpacing: '0.02em' }}>
              Luxury performance, prestige, and collector culture — the finest cars and motorcycles available in India, curated for connoisseurs.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {['New Launches', 'Featured Dealers', 'Editorial'].map(tab => (
                <a key={tab} href={`#${tab.toLowerCase().replace(' ', '-')}`} className="ilh-hero-tab">{tab}</a>
              ))}
            </div> 
          </div>

          <div style={{ position: 'absolute', bottom: 36, right: 60, zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 8, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(201,168,76,0.3)', writingMode: 'vertical-rl' }}>Scroll</span>
            <div style={{ width: 1, height: 48, background: 'linear-gradient(to bottom, rgba(201,168,76,0.4), transparent)' }} />
          </div>
        </section> */}



        {/* ══ NEW LAUNCHES ══════════════════════════════════════ */}
        <section className="home-featured automobile-featured" id="featured">
          <div className="section-wrap">
            <div className="section-heading automobile-section-heading"><div><p className="eyebrow">Curated for ILH</p><h2>Featured</h2></div><a className="text-link" href="#trending">Explore the collection <span>↗</span></a></div>
            <div className="automobile-segment-filter" role="group" aria-label="Filter by vehicle type">
              {segments.map((segment) => <button key={segment} type="button" className={activeSegment === segment ? 'is-active' : ''} onClick={() => setActiveSegment(segment)}>{segment}</button>)}
            </div>
            {filtered.length ? <div className="featured-grid">{filtered.slice(0, 4).map((car) => <LaunchCard key={car.slug} car={car} anchorId={`launch-${car.slug}`} />)}</div> : <p className="market-discovery-empty">No vehicles match “{searchTerm}”.</p>}
          </div>
        </section>

        <section className="home-trending automobile-trending" id="trending">
          <div className="section-wrap">
            <div className="section-heading trending-heading"><div><p className="eyebrow">A closer look</p><h2>Trending</h2></div><div className="trending-controls" aria-label="Trending controls"><button type="button" aria-label="Previous vehicles" onClick={() => moveCarousel(trendingRailRef, -1)}>←</button><button type="button" aria-label="Next vehicles" onClick={() => moveCarousel(trendingRailRef, 1)}>→</button></div></div>
            {filtered.length ? <div className="trending-rail" ref={trendingRailRef} tabIndex={0} aria-label="Trending bikes and cars">{filtered.map((car) => <LaunchCard key={car.slug} car={car} carousel />)}</div> : <p className="market-discovery-empty">No vehicles match “{searchTerm}”.</p>}
            <div className="trending-scroll-hint" aria-hidden="true"><span /> Scroll to explore</div>
          </div>
        </section>

        <section className="home-trending automobile-new-market" id="new-to-market">
          <div className="section-wrap">
            <div className="section-heading trending-heading"><div><p className="eyebrow">Recently introduced</p><h2>New to the Market</h2></div><div className="trending-controls" aria-label="New to the Market controls"><button type="button" aria-label="Previous new vehicles" onClick={() => moveCarousel(newRailRef, -1)}>←</button><button type="button" aria-label="Next new vehicles" onClick={() => moveCarousel(newRailRef, 1)}>→</button></div></div>
            {newToMarket.length ? <div className="trending-rail" ref={newRailRef} tabIndex={0} aria-label="New bikes and cars">{newToMarket.map((car) => <LaunchCard key={car.slug} car={car} carousel />)}</div> : <p className="market-discovery-empty">No new-to-market selections are listed for this view yet.</p>}
            {newToMarket.length > 0 && <div className="trending-scroll-hint" aria-hidden="true"><span /> Scroll to explore</div>}
          </div>
        </section>

        <section className="real-estate-popular automobile-popular" id="popular-searches">
          <div className="section-wrap">
            <div className="section-heading"><div><p className="eyebrow">Explore by marque or model</p><h2>Popular Searches</h2></div></div>
            {hasSearchSelection && <div className="market-search-selection"><span>{filtered.length ? `Showing results for ${searchTerm}` : `No vehicles match “${searchTerm}”`}</span><button type="button" onClick={() => setSearchTerm('')}>Clear search</button></div>}
            <div className="real-estate-search-group"><h3>Popular Makes &amp; Models</h3><div className="market-popular-searches">{[...new Set([...CAR_POPULAR_MAKES, ...CAR_POPULAR_MODELS])].map((term) => <button key={term} type="button" className={searchTerm === term ? 'is-selected' : ''} onClick={() => { setSearchTerm(term); setActiveSegment('All'); document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth' }); }}>{term}</button>)}</div></div>
          </div>
        </section>

        {/* ══════════════════════════════════ FEATURED DEALERS ══════════════════════════════════ */}
        {/* <section id="featured-dealers" style={{ background: '#FAFAF8', padding: '88px 32px' }}>
          <div style={{ maxWidth: 1280, margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: 48 }}>
              <div>
                <p style={{ fontSize: 15, letterSpacing: '0.42em', textTransform: 'uppercase', color: '#C9A84C', marginBottom: 12 }}>Trusted Partners</p>
                <h2 style={{ fontFamily: 'Georgia,serif', fontSize: 'clamp(26px,3.5vw,44px)', fontWeight: 300, color: '#1A1A1A', letterSpacing: '0.02em' }}>Featured Dealers</h2>
                <div style={{ width: 56, height: 1, background: 'linear-gradient(90deg,#C9A84C,transparent)', marginTop: 18 }} />
              </div>
              <a href="/automobiles/dealers" className="ilh-view-all">View All Dealers →</a>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }} className="ilh-auto-dealers">
              {DEALERS.map(d => <DealerCard key={d.slug} d={d} />)}
            </div>
          </div>
        </section> */}

        {/* ══ EDITORIAL STORIES (API DATA) ════════════════════ */}
        <section id="editorial" className="automobile-editorial-section" style={{ background: '#FAFAF8', padding: '88px 32px', borderTop: '1px solid rgba(201,168,76,0.08)' }}>
          <div style={{ maxWidth: 1280, margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: 48 }}>
              <div>
                <p style={{ fontSize: 15, letterSpacing: '0.42em', textTransform: 'uppercase', color: '#C9A84C', marginBottom: 12 }}>Reviews & Intelligence</p>
                <h2 style={{ fontFamily: 'Georgia,serif', fontSize: 'clamp(26px,3.5vw,44px)', fontWeight: 300, color: '#1A1A1A', letterSpacing: '0.02em' }}>Editorial Stories</h2>
                <div style={{ width: 56, height: 1, background: 'linear-gradient(90deg,#C9A84C,transparent)', marginTop: 18 }} />
              </div>
              <a href={`/news?category=${THIS_CAT_SLUG}`} className="ilh-view-all">All {THIS_CATEGORY} Stories →</a>
            </div>

            {editorialLoading && (
              <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 20 }} className="ilh-auto-editorial">
                <EditorialSkeleton big />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  <EditorialSkeleton />
                  <EditorialSkeleton />
                </div>
              </div>
            )}

            {!editorialLoading && editorialPosts.length === 0 && (
              <div style={{ textAlign: 'center', padding: '60px 0', color: 'rgba(107,101,88,0.45)' }}>
                <p style={{ fontFamily: 'Georgia,serif', fontSize: 20, marginBottom: 8 }}>No stories published yet.</p>
                <p style={{ fontSize: 16 }}>Check back soon for {THIS_CATEGORY} editorial content.</p>
              </div>
            )}

            {!editorialLoading && editorialPosts.length > 0 && (
              <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 20 }} className="ilh-auto-editorial">
                <EditorialCard post={editorialPosts[0]} big />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  {editorialPosts[1] && <EditorialCard post={editorialPosts[1]} />}
                  {editorialPosts[2] && <EditorialCard post={editorialPosts[2]} />}
                  {editorialPosts.length === 1 && (
                    <div style={{ flex: 1, background: '#F5F0E8', border: '1px solid rgba(201,168,76,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 200 }}>
                      <p style={{ fontSize: 12, color: 'rgba(107,101,88,0.35)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>More stories coming soon</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ══ CTA ═══════════════════════════════════════════════ */}
        <section style={{ position: 'relative', overflow: 'hidden', background: '#F7F4ED', padding: '100px 32px', borderTop: '1px solid rgba(201,168,76,0.1)' }}>
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg,transparent,#C9A84C,transparent)', opacity: 0.4 }} />
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg,transparent,#C9A84C,transparent)', opacity: 0.4 }} />
            <div style={{ position: 'absolute', right: -80, top: '50%', transform: 'translateY(-50%)', width: 480, height: 480, borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 70%)' }} />
          </div>
          <div style={{ maxWidth: 780, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
            <div style={{ fontSize: 36, marginBottom: 24, opacity: 0.55 }}>🚗</div>
            <p style={{ fontSize: 15, letterSpacing: '0.5em', textTransform: 'uppercase', color: 'rgba(201,168,76,0.5)', marginBottom: 18 }}>We Source. You Drive.</p>
            <h2 style={{ fontFamily: 'Georgia,serif', fontSize: 'clamp(32px,5.5vw,68px)', fontWeight: 300, color: '#282722', lineHeight: 1.12, marginBottom: 20, letterSpacing: '0.015em' }}>
              Need Sourcing<br /><em style={{ color: '#DFC27A', fontStyle: 'italic' }}>Assistance?</em>
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, justifyContent: 'center', marginBottom: 28 }}>
              <div style={{ width: 48, height: 1, background: 'rgba(201,168,76,0.3)' }} />
              <span style={{ color: '#C9A84C', fontSize: 14, opacity: 0.6 }}>◈</span>
              <div style={{ width: 48, height: 1, background: 'rgba(201,168,76,0.3)' }} />
            </div>
            <p style={{ fontSize: 14, color: 'rgba(40,39,34,0.38)', fontWeight: 300, lineHeight: 1.85, maxWidth: 540, margin: '0 auto 52px' }}>
              Looking for a specific model, a rare edition, or need expert guidance on your next acquisition? Our network of trusted dealers and specialists is at your service.
            </p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/partner-with-us?category=automobiles" className="ilh-cta-primary">Get Sourcing Help</Link>
              <Link href="/curated-partners?category=automobiles" className="ilh-cta-secondary">View All Dealers</Link>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}
