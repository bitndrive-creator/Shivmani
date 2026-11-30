import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PROPERTIES, formatPropertyArea, formatPropertyPrice } from '@/lib/properties';
import PropertyEnquiryForm from '../_components/PropertyEnquiryForm';
import PropertyCard, { PropertyImage } from '../_components/PropertyCard';

export function generateStaticParams() {
  return PROPERTIES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const property = PROPERTIES.find((item) => item.slug === slug);
  if (!property) return { title: 'Property not found' };
  return {
    title: property.name,
    description: `${property.type} in ${property.location} · ${formatPropertyPrice(property.priceCrore)}`,
  };
}

export default async function PropertyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const property = PROPERTIES.find((item) => item.slug === slug);
  if (!property) notFound();

  const specifications = [
    { label: 'Property type', value: property.type },
    { label: 'Bedrooms', value: property.bedrooms === null ? null : `${property.bedrooms} BHK` },
    { label: 'Bathrooms', value: property.bathrooms === null ? null : `${property.bathrooms}` },
    { label: 'Area', value: formatPropertyArea(property.areaSqFt) },
    { label: 'Project status', value: property.status },
  ].filter((item): item is { label: string; value: string } => item.value !== null);

  const similar = PROPERTIES.filter((item) => item.slug !== property.slug)
    .sort((a, b) => Number(b.type === property.type) - Number(a.type === property.type))
    .slice(0, 3);

  return <main className="property-page property-detail-page">
    <div className="detail-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/real-estate">Real Estate</Link><span>/</span><span>{property.name}</span></div>

    <section className="detail-heading section-wrap"><div><p className="eyebrow">{property.tag ?? 'Luxury property'} · {property.type}</p><h1>{property.name}</h1><p className="detail-location">{property.location}</p></div><div className="detail-price"><span>Listed price</span><strong>{formatPropertyPrice(property.priceCrore)}</strong><a href="#enquiry">Enquire about this property <span>↗</span></a></div></section>

    <section className="detail-gallery section-wrap" aria-label="Property photography"><PropertyImage property={property} variant="detail" /><div className="gallery-count">{property.image ? '1 image supplied' : 'Project gallery not supplied'}</div></section>

    <section className="detail-content section-wrap">
      <div className="detail-main-column">
        <section className="detail-section"><p className="eyebrow">Property overview</p><h2>At a glance</h2><p className="detail-description">{property.description ?? 'A property description has not been provided in the current listing data.'}</p></section>
        <section className="detail-section"><p className="eyebrow">Residence details</p><h2>Specifications</h2><dl className="detail-spec-grid">{specifications.map((specification) => <div key={specification.label}><dt>{specification.label}</dt><dd>{specification.value}</dd></div>)}</dl><p className="missing-spec-note">Bathroom count, additional measurements and listing date are not available in the supplied record.</p></section>
        <section className="detail-section"><p className="eyebrow">Features & amenities</p><h2>Property features</h2>{property.amenities.length ? <ul className="amenity-list">{property.amenities.map((amenity) => <li key={amenity}>{amenity}</li>)}</ul> : <p className="detail-description">Amenities and additional features have not been provided for this listing.</p>}</section>
        <section className="detail-section detail-location-section"><p className="eyebrow">Location</p><h2>{property.location}</h2><p className="detail-description">The source record provides this location as written. A more precise address has not been supplied.</p></section>
      </div>

      <aside className="detail-enquiry-panel" id="enquiry"><p className="eyebrow">Interested in this residence?</p><h2>Request more information</h2><p>Include your details and a message to prepare an enquiry for the Indian Luxury House team.</p><PropertyEnquiryForm property={property} /></aside>
    </section>

    <section className="similar-properties section-wrap"><div className="section-heading"><div><p className="eyebrow">Continue exploring</p><h2>Similar properties</h2></div><Link href="/real-estate" className="text-link">All properties <span>↗</span></Link></div><div className="market-grid similar-grid">{similar.map((item) => <PropertyCard property={item} key={item.slug} />)}</div></section>
  </main>;
}
