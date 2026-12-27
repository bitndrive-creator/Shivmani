'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type RefObject } from 'react';
import { REAL_ESTATE_TOP_COUNTRIES } from '../../data/marketplace-navigation';
import { PROPERTIES, formatIndianNumber, formatPropertyPrice, type LuxuryProperty } from '@/lib/properties';
import { TRENDING_DEMO_LISTINGS } from '@/data/trending-demo-listings';

type MarketplaceProperty = LuxuryProperty & { isDemo?: boolean };
type EditorialPost = {
  _id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  author: string;
  createdAt: string;
  readTime: number;
  coverImage?: string;
  isPublished: boolean;
};

const API_BASE = 'https://api.indianluxuryhouse.com';

function editorialImage(coverImage?: string) {
  if (!coverImage) return '/images/real-estate.jpg';
  if (coverImage.startsWith('http')) return coverImage;
  if (coverImage.startsWith('/')) return `${API_BASE}${coverImage}`;
  return `${API_BASE}/uploads/${coverImage}`;
}

function RealEstateEditorialCard({ post, big = false }: { post: EditorialPost; big?: boolean }) {
  const authorName = /manish\s+tharwani/i.test(post.author?.trim() ?? '') ? '' : post.author;
  const date = new Date(post.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  return <a href={`/news?category=real-estate`} style={{ display: 'block', height: '100%', textDecoration: 'none', background: '#FAFAF8', border: '1px solid rgba(0,0,0,0.06)' }}>
    <div style={{ position: 'relative', paddingBottom: big ? '55%' : '62%', overflow: 'hidden', background: '#1A1A1A' }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={editorialImage(post.coverImage)} alt={post.title} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} onError={(event) => { event.currentTarget.style.visibility = 'hidden'; }} />
      {big && <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,10,10,.65), transparent 55%)' }} />}
      <span style={{ position: 'absolute', top: 14, left: 14, fontSize: 8, letterSpacing: '.22em', textTransform: 'uppercase', color: '#C9A84C', background: 'rgba(10,10,10,.85)', padding: '5px 10px' }}>{post.category}</span>
    </div>
    <div className="editorial-card-copy" style={{ padding: big ? '26px 28px 30px' : '18px 20px 22px' }}>
      <div style={{ width: 20, height: 1, background: '#C9A84C', marginBottom: 14 }} />
      <h3 style={{ fontFamily: 'Georgia,serif', fontWeight: 400, fontSize: big ? 22 : 17, lineHeight: 1.4, color: '#171714', margin: '0 0 10px' }}>{post.title}</h3>
      <p style={{ fontSize: 16, color: '#6B6560', lineHeight: 1.75, margin: '0 0 16px', fontWeight: 300 }}>{post.excerpt}</p>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, borderTop: '1px solid rgba(201,168,76,.1)', paddingTop: 12 }}>
        {authorName && <span style={{ fontSize: 11, letterSpacing: '.12em', textTransform: 'uppercase', color: '#25231e', fontWeight: 500 }}>{authorName}</span>}
        <span style={{ marginLeft: 'auto', fontSize: 13, color: '#5a564e', whiteSpace: 'nowrap' }}>{date} · {post.readTime} min</span>
      </div>
    </div>
  </a>;
}

function RealEstateEditorialSkeleton({ big = false }: { big?: boolean }) {
  return <div style={{ height: '100%', background: '#FAFAF8', border: '1px solid rgba(0,0,0,.06)' }}>
    <div style={{ paddingBottom: big ? '55%' : '62%', background: 'linear-gradient(90deg,#f0ebe0 25%,#e8e2d4 50%,#f0ebe0 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
    <div style={{ padding: big ? '26px 28px' : '18px 20px' }}><div style={{ height: 1, width: 20, background: '#C9A84C', marginBottom: 14 }} /><div style={{ height: 16, background: '#e8e2d4', marginBottom: 8, width: '85%' }} /><div style={{ height: 16, background: '#e8e2d4', marginBottom: 16, width: '65%' }} /><div style={{ height: 12, background: '#ede8dd', width: '50%' }} /></div>
  </div>;
}

// Use the same source records and exact image URLs as the homepage Trending rail.
const demoProperties: MarketplaceProperty[] = TRENDING_DEMO_LISTINGS.map((listing) => ({
  slug: listing.id,
  name: listing.title,
  type: listing.propertyType,
  location: listing.location,
  priceCrore: listing.priceINR / 10_000_000,
  areaSqFt: listing.areaSqFt,
  bedrooms: listing.bedrooms,
  image: listing.image,
  tag: null,
  status: null,
  description: null,
  bathrooms: listing.bathrooms,
  amenities: [],
  listedAt: null,
  isDemo: true,
}));
const marketplaceProperties: MarketplaceProperty[] = [...PROPERTIES, ...demoProperties];

function PropertySpecs({ property }: { property: MarketplaceProperty }) {
  const specs = [
    property.bedrooms === null ? null : `${property.bedrooms} BHK`,
    property.bathrooms === null ? null : `${property.bathrooms} bathrooms`,
    property.areaSqFt === null ? null : `${formatIndianNumber(property.areaSqFt)} sq. ft.`,
  ].filter(Boolean);
  return specs.length ? <p className="property-card-specs">{specs.join(' · ')}</p> : null;
}

function FeaturedPropertyCard({ property }: { property: MarketplaceProperty }) {
  return <Link className="featured-card real-estate-featured-card" href={`/real-estate/${property.slug}`}>
    <div className="featured-image">
      {property.image ? <Image src={property.image} alt={`${property.name} property`} fill sizes="(max-width: 700px) 88vw, (max-width: 1000px) 45vw, 25vw" style={{ objectFit:'cover' }} onError={(event) => { event.currentTarget.style.visibility = 'hidden'; }} /> : <span className="listing-image-fallback" aria-hidden="true">Property image unavailable</span>}
    </div>
    <div className="featured-copy">
      <p className="featured-price">{formatPropertyPrice(property.priceCrore)}</p>
      <h3>{property.name}</h3>
      <p className="featured-location">{property.location}</p>
      <PropertySpecs property={property} />
      <span className="featured-view">View details <span aria-hidden="true">↗</span></span>
    </div>
  </Link>;
}

function CarouselPropertyCard({ property }: { property: MarketplaceProperty }) {
  const [saved, setSaved] = useState(false);

  return <article className="trending-listing-card">
    <div className="trending-listing-image">
      <span className="listing-image-fallback" aria-hidden="true">Property image unavailable</span>
      {property.image && <Image src={property.image} alt={`${property.name} property`} fill unoptimized sizes="(min-width: 1500px) 18vw, (min-width: 1000px) 19vw, (min-width: 700px) 42vw, 86vw" style={{ objectFit: 'cover' }} onError={(event) => { event.currentTarget.style.visibility = 'hidden'; }} />}
      <span className="trending-category-tag">{property.type}</span>
      {property.isDemo && TRENDING_DEMO_LISTINGS.find((listing) => listing.id === property.slug)?.badge && <span className="trending-listing-badge">{TRENDING_DEMO_LISTINGS.find((listing) => listing.id === property.slug)?.badge}</span>}
      <button className={`trending-favourite${saved ? ' is-saved' : ''}`} type="button" aria-label={saved ? `Remove ${property.name} from saved listings` : `Save ${property.name}`} aria-pressed={saved} onClick={() => setSaved((value) => !value)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.4 5.4 0 0 0-7.6 0L12 5.8l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6l1.2 1.2L12 21l7.6-7.6 1.2-1.2a5.4 5.4 0 0 0 0-7.6Z" /></svg>
      </button>
    </div>
    <div className="trending-listing-copy">
      <strong className="trending-demo-price">{formatPropertyPrice(property.priceCrore)}</strong>
      <h3><Link href={property.isDemo ? `/real-estate/trending/${property.slug}` : `/real-estate/${property.slug}`}>{property.name}</Link></h3>
      <p className="trending-listing-location">{property.location}</p>
      <PropertySpecs property={property} />
      <Link className="trending-details-link" href={property.isDemo ? `/real-estate/trending/${property.slug}` : `/real-estate/${property.slug}`}>View property <span>↗</span></Link>
    </div>
  </article>;
}

function PropertyCarousel({ title, properties, railRef, onMove, id }: { title: string; properties: MarketplaceProperty[]; railRef: RefObject<HTMLDivElement | null>; onMove: (direction: -1 | 1) => void; id: string }) {
  return <section className={`home-trending real-estate-carousel real-estate-carousel-${id}`} id={id}>
    <div className="section-wrap">
      <div className="section-heading trending-heading"><div><h2>{title}</h2></div><div className="trending-controls" aria-label={`${title} controls`}><button type="button" onClick={() => onMove(-1)} aria-label={`Previous ${title.toLowerCase()}`}>←</button><button type="button" onClick={() => onMove(1)} aria-label={`Next ${title.toLowerCase()}`}>→</button></div></div>
      {properties.length ? <div className="trending-rail" ref={railRef} tabIndex={0} aria-label={`${title} luxury properties`}>{properties.map((property) => <CarouselPropertyCard property={property} key={property.slug} />)}</div> : <p className="market-discovery-empty">No properties are currently marked for this section.</p>}
      <div className="trending-scroll-hint" aria-hidden="true"><span /> Scroll to explore</div>
    </div>
  </section>;
}

export default function RealEstatePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [country, setCountry] = useState('');
  const trendingRailRef = useRef<HTMLDivElement>(null);
  const newRailRef = useRef<HTMLDivElement>(null);
  const [editorialPosts, setEditorialPosts] = useState<EditorialPost[]>([]);
  const [editorialLoading, setEditorialLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedCountry = params.get('country');
    const requestedSearch = params.get('search');
    if (requestedCountry && REAL_ESTATE_TOP_COUNTRIES.some((item) => item === requestedCountry)) {
      // Apply a country selected from the global navigation menu.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCountry(requestedCountry);
    }
    if (requestedSearch) {
      // Apply a category search selected from Popular Searches.
      setSearchTerm(requestedSearch);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE}/api/editorials`)
      .then((response) => response.ok ? response.json() as Promise<EditorialPost[]> : [])
      .then((posts) => {
        if (!active) return;
        setEditorialPosts(posts.filter((post) => post.isPublished && /real estate|property/i.test(post.category)));
      })
      .catch((error: unknown) => console.error('Real estate editorial fetch error:', error))
      .finally(() => { if (active) setEditorialLoading(false); });
    return () => { active = false; };
  }, []);

  const matchingProperties = marketplaceProperties.filter((property) => {
    const matchesCountry = !country || country === 'India';
    const matchesSearch = !searchTerm || `${property.name} ${property.type} ${property.location}`.toLocaleLowerCase().includes(searchTerm.toLocaleLowerCase());
    return matchesCountry && matchesSearch;
  });
  const featuredProperties = matchingProperties.filter((property) => !property.isDemo && !/new/i.test(`${property.tag ?? ''} ${property.status ?? ''}`));
  const trendingProperties = matchingProperties.filter((property) => property.isDemo);
  // Keep the recently launched record first, then fill the rail with the other
  // existing property records so the section has a useful set of real cards.
  const newToMarketProperties = matchingProperties
    .filter((property) => !property.isDemo)
    .sort((a, b) => Number(/new/i.test(`${b.tag ?? ''} ${b.status ?? ''}`)) - Number(/new/i.test(`${a.tag ?? ''} ${a.status ?? ''}`)));
  const popularLocations = [...new Set(marketplaceProperties.map((property) => property.location.split(',').slice(-2).join(',').trim()))];
  const propertyTypes = [...new Set(marketplaceProperties.map((property) => property.type))];
  const hasSelection = Boolean(searchTerm || country);
  const selectionEmpty = !matchingProperties.length;
  const moveCarousel = (id: string, direction: -1 | 1) => {
    const rail = (id === 'new-to-market' ? newRailRef : trendingRailRef).current;
    if (!rail) return;
    const card = rail.querySelector<HTMLElement>('.trending-listing-card');
    rail.scrollBy({ left: direction * ((card?.getBoundingClientRect().width ?? rail.clientWidth) + 26), behavior: 'smooth' });
  };
  const applyPopularSearch = (value: string) => {
    setSearchTerm(value);
    setCountry('');
    document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth' });
  };
  const applyCountry = (value: string) => {
    setCountry(value);
    setSearchTerm('');
    document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth' });
  };

  return <main className="property-page marketplace-page">
    <section className="property-hero market-hero">
      <Image src="/images/real-estate-hero-twilight-villa.png" alt="Modern luxury mansion at dusk" fill priority sizes="100vw" style={{ objectFit: 'cover', objectPosition: 'center 48%' }} />
      <div className="property-hero-shade" />
      <div className="property-hero-copy">
        <p className="eyebrow">Indian Luxury House · Property</p>
        <h1>Exceptional<br /><em>addresses.</em></h1>
        <p>A curated collection of remarkable homes and residences across India.</p>
        <a className="button button-light" href="#featured">Explore properties <span>↓</span></a>
      </div>
      <div className="property-hero-caption">Private residences · Indian Luxury House</div>
    </section>

    <section className="home-featured real-estate-featured" id="featured">
      <div className="section-wrap">
        <div className="section-heading"><div><p className="eyebrow">A considered selection</p><h2>Featured</h2></div></div>
        {featuredProperties.length ? <div className="featured-grid">{featuredProperties.map((property) => <FeaturedPropertyCard key={property.slug} property={property} />)}</div> : <p className="market-discovery-empty">No matching residences are currently shown.</p>}
      </div>
    </section>

    <PropertyCarousel title="Trending" id="trending" properties={trendingProperties} railRef={trendingRailRef} onMove={(direction) => moveCarousel('trending', direction)} />

    <PropertyCarousel title="New to the Market" id="new-to-market" properties={newToMarketProperties} railRef={newRailRef} onMove={(direction) => moveCarousel('new-to-market', direction)} />

    <section className="real-estate-popular" id="popular-searches">
      <div className="section-wrap">
        <div className="section-heading"><div><p className="eyebrow">Explore by destination or residence</p><h2>Popular Searches</h2></div></div>
        {hasSelection && <div className="market-search-selection"><span>{selectionEmpty ? (country && country !== 'India' ? `No listings currently shown in ${country}` : `No listings match “${searchTerm}”`) : `Showing results for ${country || searchTerm}`}</span><button type="button" onClick={() => { setCountry(''); setSearchTerm(''); }}>Clear search</button></div>}
        <div className="real-estate-search-group" id="top-countries"><h3>Top Countries</h3><div className="market-popular-searches">{REAL_ESTATE_TOP_COUNTRIES.map((item) => <button key={`country-${item}`} className={country === item ? 'is-selected' : ''} type="button" onClick={() => applyCountry(item)}>{item}</button>)}</div></div>
        <div className="real-estate-search-group"><h3>Popular Locations</h3><div className="market-popular-searches">{popularLocations.map((item) => <button key={`location-${item}`} type="button" onClick={() => applyPopularSearch(item)}>{item}</button>)}</div></div>
        <div className="real-estate-search-group"><h3>Property Types</h3><div className="market-popular-searches">{propertyTypes.map((item) => <button key={`type-${item}`} type="button" onClick={() => applyPopularSearch(item)}>{item}</button>)}</div></div>
      </div>
    </section>

    <section id="editorial" className="automobile-editorial-section" style={{ background: '#FAFAF8', padding: '88px 32px', borderTop: '1px solid rgba(201,168,76,0.08)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: 36 }}>
          <div>
            <p style={{ fontSize: 12, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#8a7041', marginBottom: 10 }}>Property perspectives</p>
            <h2 style={{ fontFamily: 'Georgia,serif', fontSize: 'clamp(28px,4vw,48px)', fontWeight: 400, color: '#171714', margin: 0 }}>Editorial Stories</h2>
          </div>
          <Link href="/news?category=real-estate" className="ilh-view-all">All Property Stories →</Link>
        </div>
        {editorialLoading && <div className="jwl-editorial" style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 20 }}><RealEstateEditorialSkeleton big /><div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}><RealEstateEditorialSkeleton /><RealEstateEditorialSkeleton /></div></div>}
        {!editorialLoading && editorialPosts.length === 0 && <div style={{ textAlign: 'center', padding: '60px 0', color: '#3f3c36' }}><p style={{ fontFamily: 'Georgia,serif', fontSize: 20, marginBottom: 8, color: 'rgba(40,39,34,.4)' }}>No stories published yet.</p><p style={{ fontSize: 16 }}>Check back soon for Real Estate editorial content.</p></div>}
        {!editorialLoading && editorialPosts.length > 0 && <>
          <div className="jwl-editorial" style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 20, marginBottom: editorialPosts.length > 3 ? 20 : 0 }}>
            <RealEstateEditorialCard post={editorialPosts[0]} big />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>{editorialPosts.slice(1, 3).map((post) => <RealEstateEditorialCard key={post._id} post={post} />)}{editorialPosts.length === 1 && <div style={{ flex: 1, minHeight: 200, display: 'grid', placeItems: 'center', background: 'rgba(201,168,76,.04)', border: '1px solid rgba(201,168,76,.1)' }}><span style={{ fontSize: 12, color: 'rgba(201,168,76,.5)', letterSpacing: '.06em', textTransform: 'uppercase' }}>More stories coming soon</span></div>}</div>
          </div>
          {editorialPosts.length > 3 && <div className="jwl-editorial-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>{editorialPosts.slice(3).map((post) => <RealEstateEditorialCard key={post._id} post={post} />)}</div>}
        </>}
      </div>
    </section>
  </main>;
}
