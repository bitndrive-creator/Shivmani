'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';

const properties = [
  { slug: 'four-seasons-private-residences-mumbai', type: 'Penthouse', name: 'Four Seasons Private Residences', location: 'Worli, Mumbai', price: '₹42 Cr onwards', area: '4,800 sq ft', bedrooms: '4 BHK', image: '/images/hero-home.jpg', tag: 'Branded Residence', status: 'Ready to Move' },
  { slug: 'dlf-camellias-gurugram', type: 'Villa', name: 'DLF The Camellias', location: 'Golf Course Road, Gurugram', price: '₹55 Cr onwards', area: '7,200 sq ft', bedrooms: '5 BHK', image: null, tag: 'Ultra Luxury', status: 'Limited Units' },
  { slug: 'alibaug-beachfront-villa', type: 'Estate', name: 'Alibaug Beachfront Estate', location: 'Alibaug, Maharashtra', price: '₹18 Cr onwards', area: '12,000 sq ft', bedrooms: '6 BHK', image: '/images/real-estate.jpg', tag: 'Second Home', status: 'New Launch' },
  { slug: 'oberoi-sky-city-borivali', type: 'Penthouse', name: 'Oberoi Sky City', location: 'Borivali East, Mumbai', price: '₹28 Cr onwards', area: '5,600 sq ft', bedrooms: '4 BHK', image: '/images/hero-home.jpg', tag: 'Branded Residence', status: 'Under Construction' },
  { slug: 'lodha-malabar-hill', type: 'Penthouse', name: 'Lodha Malabar Hill', location: 'Malabar Hill, Mumbai', price: '₹75 Cr onwards', area: '9,100 sq ft', bedrooms: '5 BHK', image: null, tag: 'Ultra Luxury', status: 'Ready to Move' },
] as const;

const unavailable = 'Not provided';

export default function RealEstatePage() {
  const [query, setQuery] = useState('');
  const [type, setType] = useState('All property types');
  const [bedrooms, setBedrooms] = useState('Any configuration');
  const [sort, setSort] = useState('Curated selection');
  const types = useMemo(() => [...new Set(properties.map((property) => property.type))], []);
  const configs = useMemo(() => [...new Set(properties.map((property) => property.bedrooms))], []);
  const results = useMemo(() => {
    const matching = properties.filter((property) => {
      const matchesQuery = `${property.name} ${property.location} ${property.tag}`.toLowerCase().includes(query.trim().toLowerCase());
      return matchesQuery && (type === 'All property types' || property.type === type) && (bedrooms === 'Any configuration' || property.bedrooms === bedrooms);
    });
    if (sort === 'Price: low to high') matching.sort((a, b) => Number(a.price.match(/\d+/)?.[0] ?? 0) - Number(b.price.match(/\d+/)?.[0] ?? 0));
    if (sort === 'Price: high to low') matching.sort((a, b) => Number(b.price.match(/\d+/)?.[0] ?? 0) - Number(a.price.match(/\d+/)?.[0] ?? 0));
    return matching;
  }, [bedrooms, query, sort, type]);

  return <main className="property-page">
    <section className="property-hero"><Image src="/images/real-estate.jpg" alt="A considered view of luxury property" fill priority sizes="100vw" style={{ objectFit: 'cover', objectPosition: 'center 48%' }} /><div className="property-hero-shade" /><div className="property-hero-copy"><p className="eyebrow">Indian Luxury House · Property</p><h1>Exceptional<br /><em>addresses.</em></h1><p>A considered collection of remarkable homes and residences across India.</p><a className="button button-light" href="#discover">Discover properties <span>↓</span></a></div><div className="property-hero-caption">Curated property selection</div></section>

    <section className="property-intro section-wrap" id="discover"><div><p className="eyebrow">The property edit</p><h2>Find your next address.</h2></div><p>Explore a selection of residences, estates and branded homes. Refine the collection by property type or configuration.</p></section>

    <section className="property-browse section-wrap">
      <div className="property-toolbar"><label className="property-search"><span aria-hidden="true">⌕</span><input aria-label="Search properties by name or location" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name or location" /></label>
        <label className="filter-control"><span>Property type</span><select value={type} onChange={(event) => setType(event.target.value)}><option>All property types</option>{types.map((value) => <option key={value}>{value}</option>)}</select></label>
        <label className="filter-control"><span>Configuration</span><select value={bedrooms} onChange={(event) => setBedrooms(event.target.value)}><option>Any configuration</option>{configs.map((value) => <option key={value}>{value}</option>)}</select></label>
        <label className="filter-control"><span>Sort by</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option>Curated selection</option><option>Price: low to high</option><option>Price: high to low</option></select></label>
      </div>
      <div className="result-line"><p><strong>{results.length}</strong> {results.length === 1 ? 'residence' : 'residences'} in this selection</p><button type="button" onClick={() => { setQuery(''); setType('All property types'); setBedrooms('Any configuration'); setSort('Curated selection'); }}>Clear filters</button></div>
      {results.length ? <div className="property-grid">{results.map((property, index) => <article className="property-card" key={property.slug}>
        <div className={`property-photo${property.image ? '' : ' property-photo-empty'}`}>{property.image && <Image src={property.image} alt={`Representative imagery for ${property.name}`} fill sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw" style={{ objectFit: 'cover' }} onError={(event) => { event.currentTarget.style.display = 'none'; }} />}<div className="photo-label"><span>{property.type}</span><span>{property.tag}</span></div><span className="photo-number">0{index + 1}</span>{!property.image && <span className="image-unavailable">Project image unavailable</span>}</div>
        <div className="property-card-copy"><p className="property-location">{property.location}</p><h3>{property.name}</h3><div className="property-specs"><div><span>Area</span><strong>{property.area || unavailable}</strong></div><div><span>Configuration</span><strong>{property.bedrooms || unavailable}</strong></div><div><span>Availability</span><strong>{property.status || unavailable}</strong></div></div><div className="property-price"><div><span>Listed price</span><strong>{property.price || unavailable}</strong></div><Link href={`/partner-with-us?category=real-estate&property=${property.slug}`}>Request details <span>↗</span></Link></div>
        </div>
      </article>)}</div> : <div className="empty-results"><p className="eyebrow">No matching addresses</p><h3>Try a different search.</h3><p>Clear one or more filters to see the full curated selection.</p></div>}
      <p className="data-note"><span className="data-mark">◇</span> Listing details shown are the information currently available to us. Unprovided details are marked “{unavailable}”; project imagery is identified as unavailable where no image is supplied. Status and availability should be confirmed directly before making a decision.</p>
    </section>

    <section className="property-contact"><p className="eyebrow">A more personal search</p><h2>Looking for something<br /><em>in particular?</em></h2><p>Tell us what you have in mind and our team can help you explore the right connections.</p><Link className="button button-dark" href="/partner-with-us?category=real-estate">Speak with our team <span>↗</span></Link></section>
  </main>;
}
