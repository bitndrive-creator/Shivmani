'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type RefObject } from 'react';
import { REAL_ESTATE_TOP_COUNTRIES } from '../../data/marketplace-navigation';
import { PROPERTIES, formatIndianNumber, formatPropertyPrice, type LuxuryProperty } from '@/lib/properties';
import { TRENDING_DEMO_LISTINGS } from '@/data/trending-demo-listings';

type MarketplaceProperty = LuxuryProperty & { isDemo?: boolean };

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
      <h3>{property.name}</h3>
      <p className="trending-listing-location">{property.location}</p>
      <PropertySpecs property={property} />
      <Link className="trending-details-link" href={property.isDemo ? '/real-estate#trending' : `/real-estate/${property.slug}`}>View property <span>↗</span></Link>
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
  </main>;
}
