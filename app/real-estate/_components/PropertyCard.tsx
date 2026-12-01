'use client';

import Image from 'next/image';
import Link from 'next/link';
import { formatPropertyArea, formatPropertyPrice, type LuxuryProperty } from '@/lib/properties';

export function PropertyImage({ property, variant = 'card' }: { property: LuxuryProperty; variant?: 'card' | 'detail' }) {
  return <div className={`market-photo market-photo-${variant}${property.image ? '' : ' market-photo-unavailable'}`}>
    {property.image ? <Image src={property.image} alt={`${property.name} property`} fill sizes={variant === 'detail' ? '(max-width: 900px) 100vw, 70vw' : '(max-width: 680px) 100vw, (max-width: 1080px) 50vw, 33vw'} style={{ objectFit: 'cover' }} onError={(event) => { event.currentTarget.style.visibility = 'hidden'; }} /> : <div className="photo-fallback-art" aria-hidden="true"><span>ILH</span></div>}
    {!property.image && <span className="photo-unavailable-label">Property photography unavailable</span>}
    {property.tag && <span className="market-photo-tag">{property.tag}</span>}
  </div>;
}

export default function PropertyCard({ property, detailHref, enquireHref }: { property: LuxuryProperty; detailHref?: string; enquireHref?: string }) {
  const propertyHref = detailHref ?? `/real-estate/${property.slug}`;
  const enquiryLink = enquireHref ?? `${propertyHref}#enquiry`;

  return <article className="market-card">
    <Link className="market-card-image-link" href={propertyHref} aria-label={`View ${property.name}`}><PropertyImage property={property} /></Link>
    <div className="market-card-body">
      <div className="market-card-heading"><div><p className="market-location">{property.location}</p><h2>{property.name}</h2></div><p className="market-price">{formatPropertyPrice(property.priceCrore)}</p></div>
      <p className="market-description">{property.description || 'A property description has not been supplied for this listing.'}</p>
      <dl className="market-facts">
        <div><dt>Property type</dt><dd>{property.type}</dd></div>
        <div><dt>Bedrooms</dt><dd>{property.bedrooms === null ? 'Not provided' : `${property.bedrooms} BHK`}</dd></div>
        <div><dt>Area</dt><dd>{formatPropertyArea(property.areaSqFt) ?? 'Not provided'}</dd></div>
        {property.status && <div><dt>Project status</dt><dd>{property.status}</dd></div>}
      </dl>
      <div className="market-card-actions"><Link className="market-view-button" href={propertyHref}>View Property <span>↗</span></Link><Link className="market-enquire-link" href={enquiryLink}>Enquire <span>↗</span></Link></div>
    </div>
  </article>;
}
