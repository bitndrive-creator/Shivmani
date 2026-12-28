import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AUTOMOBILE_LISTINGS } from '@/data/automobile-catalog';

export function generateStaticParams() {
  return AUTOMOBILE_LISTINGS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const listing = AUTOMOBILE_LISTINGS.find((item) => item.slug === slug);
  return { title: listing ? `${listing.name} | Bikes & Cars | Indian Luxury House` : 'Bikes & Cars selection' };
}

export default async function AutomobileListingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const listing = AUTOMOBILE_LISTINGS.find((item) => item.slug === slug);
  if (!listing) notFound();

  return <main className="property-page property-detail-page featured-detail-page">
    <div className="detail-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/automobiles#featured">Bikes &amp; Cars</Link><span>/</span><span>{listing.name}</span></div>
    <section className="featured-detail-layout section-wrap">
      <div className="featured-detail-image"><Image src={listing.img} alt={`${listing.name} ${listing.segment.toLowerCase()}`} fill priority sizes="(max-width: 800px) 100vw, 58vw" style={{ objectFit: 'cover' }} /></div>
      <div className="featured-detail-copy">
        <p className="eyebrow">Indian Luxury House · {listing.segment}</p>
        <p className="featured-detail-category">{listing.brand} · {listing.type}</p>
        <h1>{listing.name}</h1>
        <p className="featured-detail-location">{listing.highlight}</p>
        <dl className="trending-detail-specs">
          <div><dt>Category</dt><dd>{listing.segment}</dd></div>
          <div><dt>Power</dt><dd>{listing.power}</dd></div>
          <div><dt>Availability</dt><dd>{listing.tag}</dd></div>
          <div><dt>Marque</dt><dd>{listing.brand}</dd></div>
        </dl>
        <div className="featured-detail-price"><span>Indicative price</span><strong>{listing.price}</strong></div>
        <div className="featured-detail-actions"><Link className="button button-dark" href={`/partner-with-us?category=${encodeURIComponent('Bikes & Cars')}&listing=${encodeURIComponent(listing.name)}`}>Enquire about this vehicle <span>↗</span></Link><Link className="text-link" href="/automobiles#featured">Explore Bikes &amp; Cars <span>↗</span></Link></div>
      </div>
    </section>
  </main>;
}
