'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { PROPERTIES, formatIndianNumber, type LuxuryProperty } from '@/lib/properties';
import { TRENDING_DEMO_LISTINGS } from '@/data/trending-demo-listings';
import PropertyCard from './_components/PropertyCard';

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

const initialFilters = {
  location: '', country: '', minPrice: '', maxPrice: '', type: '', bedrooms: '',
  minArea: '', maxArea: '', sort: 'curated',
};

export default function RealEstatePage() {
  const [filters, setFilters] = useState(initialFilters);
  useEffect(() => {
    const country = new URLSearchParams(window.location.search).get('country');
    if (country === 'India') setFilters((current) => ({ ...current, country }));
  }, []);
  const types = useMemo(() => [...new Set(marketplaceProperties.map((property) => property.type))].sort(), []);
  const bedroomCounts = useMemo(() => [...new Set(marketplaceProperties.flatMap((property) => property.bedrooms === null ? [] : [property.bedrooms]))].sort((a, b) => a - b), []);

  const results = useMemo(() => {
    const minPrice = filters.minPrice === '' ? null : Number(filters.minPrice);
    const maxPrice = filters.maxPrice === '' ? null : Number(filters.maxPrice);
    const minArea = filters.minArea === '' ? null : Number(filters.minArea);
    const maxArea = filters.maxArea === '' ? null : Number(filters.maxArea);
    const search = filters.location.trim().toLocaleLowerCase();

    const matching = marketplaceProperties.filter((property) => {
      const matchesLocation = !search || `${property.location} ${property.name}`.toLocaleLowerCase().includes(search);
      const matchesCountry = !filters.country || filters.country === 'India';
      const matchesType = !filters.type || property.type === filters.type;
      const matchesBedrooms = !filters.bedrooms || property.bedrooms === Number(filters.bedrooms);
      const matchesPrice = (minPrice === null || (property.priceCrore !== null && property.priceCrore >= minPrice))
        && (maxPrice === null || (property.priceCrore !== null && property.priceCrore <= maxPrice));
      const matchesArea = (minArea === null || (property.areaSqFt !== null && property.areaSqFt >= minArea))
        && (maxArea === null || (property.areaSqFt !== null && property.areaSqFt <= maxArea));
      return matchesCountry && matchesLocation && matchesType && matchesBedrooms && matchesPrice && matchesArea;
    });

    if (filters.sort === 'price-low') matching.sort((a, b) => (a.priceCrore ?? Infinity) - (b.priceCrore ?? Infinity));
    if (filters.sort === 'price-high') matching.sort((a, b) => (b.priceCrore ?? -Infinity) - (a.priceCrore ?? -Infinity));
    return matching;
  }, [filters]);

  const updateFilter = (field: keyof typeof initialFilters, value: string) => setFilters((current) => ({ ...current, [field]: value }));

  return <main className="property-page marketplace-page">
    <section className="property-hero market-hero">
      <Image src="/images/real-estate.jpg" alt="Luxury home exterior" fill priority sizes="100vw" style={{ objectFit: 'cover', objectPosition: 'center 48%' }} />
      <div className="property-hero-shade" />
      <div className="property-hero-copy"><p className="eyebrow">Indian Luxury House · Property</p><h1>Exceptional<br /><em>addresses.</em></h1><p>A curated collection of remarkable homes and residences across India.</p><a className="button button-light" href="#properties">Explore properties <span>↓</span></a></div>
      <div className="property-hero-caption">Category image · property imagery may vary by listing</div>
    </section>

    <section className="market-countries" id="top-countries" aria-label="Browse real estate by country"><div className="section-wrap market-countries-inner"><div><p className="eyebrow">Explore by destination</p><h2>Top countries</h2></div><label className="market-country-select"><span className="sr-only">Choose a country</span><select value={filters.country} onChange={(event) => updateFilter('country', event.target.value)} aria-label="Top countries"><option value="">All destinations</option><option value="India">India · Available properties</option><option value="United Arab Emirates" disabled>United Arab Emirates · Coming soon</option><option value="United Kingdom" disabled>United Kingdom · Coming soon</option><option value="France" disabled>France · Coming soon</option><option value="Italy" disabled>Italy · Coming soon</option><option value="United States" disabled>United States · Coming soon</option></select><span aria-hidden="true">⌄</span></label></div></section>

    <section className="market-intro section-wrap" id="properties"><div><p className="eyebrow">The property marketplace</p><h2>Find your next address.</h2></div><p>Browse the available collection and refine it using the listing details currently on file. Ask us for further information about any residence.</p></section>

    <section className="market-browse section-wrap" aria-label="Property search results">
      <div className="market-filters">
        <label className="market-filter market-search"><span>City or location</span><input value={filters.location} onChange={(event) => updateFilter('location', event.target.value)} placeholder="Search Mumbai, Alibaug…" aria-label="Search by city or location" /></label>
        <label className="market-filter"><span>Property type</span><select value={filters.type} onChange={(event) => updateFilter('type', event.target.value)}><option value="">All types</option>{types.map((type) => <option key={type} value={type}>{type}</option>)}</select></label>
        <label className="market-filter"><span>Bedrooms</span><select value={filters.bedrooms} onChange={(event) => updateFilter('bedrooms', event.target.value)}><option value="">Any count</option>{bedroomCounts.map((count) => <option key={count} value={count}>{count} BHK</option>)}</select></label>
        <label className="market-filter"><span>Bathrooms</span><select value="" disabled aria-label="Bathroom count filter unavailable"><option value="">No data supplied</option></select></label>
        <fieldset className="market-range"><legend>Price range · ₹ crore</legend><label><span className="sr-only">Minimum price in crore</span><input type="number" min="0" inputMode="decimal" placeholder="Min" value={filters.minPrice} onChange={(event) => updateFilter('minPrice', event.target.value)} /></label><span aria-hidden="true">—</span><label><span className="sr-only">Maximum price in crore</span><input type="number" min="0" inputMode="decimal" placeholder="Max" value={filters.maxPrice} onChange={(event) => updateFilter('maxPrice', event.target.value)} /></label></fieldset>
        <fieldset className="market-range"><legend>Area · sq. ft.</legend><label><span className="sr-only">Minimum area in square feet</span><input type="number" min="0" inputMode="numeric" placeholder="Min" value={filters.minArea} onChange={(event) => updateFilter('minArea', event.target.value)} /></label><span aria-hidden="true">—</span><label><span className="sr-only">Maximum area in square feet</span><input type="number" min="0" inputMode="numeric" placeholder="Max" value={filters.maxArea} onChange={(event) => updateFilter('maxArea', event.target.value)} /></label></fieldset>
        <label className="market-filter"><span>Sort by</span><select value={filters.sort} onChange={(event) => updateFilter('sort', event.target.value)}><option value="curated">Curated selection</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="latest" disabled>Latest · listing dates unavailable</option></select></label>
        <button className="market-clear" type="button" onClick={() => setFilters(initialFilters)}>Clear all filters</button>
      </div>
      <p className="market-filter-note">Bathroom counts and listing dates aren&apos;t included in the supplied property records, so those filters aren&apos;t available yet.</p>

      <div className="market-results-line"><p><strong>{formatIndianNumber(results.length)}</strong> {results.length === 1 ? 'property' : 'properties'}</p><span>Showing supplied listing information</span></div>
      {results.length ? <div className="market-grid">{results.map((property) => <PropertyCard key={property.slug} property={property} detailHref={property.isDemo ? '/real-estate#properties' : undefined} enquireHref={property.isDemo ? '/partner-with-us?category=real-estate' : undefined} />)}</div> : <div className="empty-results"><p className="eyebrow">No matching properties</p><h3>Adjust your filters to continue.</h3><p>Clear all filters to return to the complete collection.</p><button className="market-view-button" type="button" onClick={() => setFilters(initialFilters)}>Clear all filters</button></div>}
      <p className="market-data-note"><span className="data-mark">◇</span> Prices, area, bedroom counts and project statuses are shown as provided. Project-specific photography, descriptions, bathroom counts, amenities and listing dates are missing for some or all properties. Details and current availability should be confirmed before proceeding.</p>
    </section>

    <section className="property-contact"><p className="eyebrow">A more personal search</p><h2>Looking for something<br /><em>in particular?</em></h2><p>Share what you&apos;re looking for and our team can help you explore the right connections.</p><Link className="button button-dark" href="/partner-with-us?category=real-estate">Speak with our team <span>↗</span></Link></section>
  </main>;
}
