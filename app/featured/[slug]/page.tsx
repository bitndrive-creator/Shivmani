import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FEATURED_LISTINGS } from '@/data/featured-listings';

export function generateStaticParams() {
  return FEATURED_LISTINGS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const listing = FEATURED_LISTINGS.find((item) => item.slug === slug);
  return { title: listing ? `${listing.title} | Indian Luxury House` : 'Featured selection' };
}

export default async function FeaturedListingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const listing = FEATURED_LISTINGS.find((item) => item.slug === slug);
  if (!listing) notFound();

  return <main className="property-page property-detail-page featured-detail-page">
    <div className="detail-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/#featured">Featured</Link><span>/</span><span>{listing.title}</span></div>
    <section className="featured-detail-layout section-wrap">
      <div className="featured-detail-image"><Image src={listing.image} alt={listing.title} fill priority sizes="(max-width: 800px) 100vw, 58vw" style={{ objectFit: 'cover' }} /></div>
      <div className="featured-detail-copy">
        <p className="eyebrow">Indian Luxury House · Featured selection</p>
        <p className="featured-detail-category">{listing.category}</p>
        <h1>{listing.title}</h1>
        <p className="featured-detail-location">{listing.location}</p>
        <p className="featured-detail-description">{listing.description}</p>
        <div className="featured-detail-price"><span>Indicated price</span><strong>{listing.price}</strong></div>
        <div className="featured-detail-actions"><Link className="button button-dark" href={`/partner-with-us?category=${encodeURIComponent(listing.category)}`}>Enquire about this selection <span>↗</span></Link><Link className="text-link" href={listing.categoryHref}>Explore {listing.category} <span>↗</span></Link></div>
      </div>
    </section>
  </main>;
}
