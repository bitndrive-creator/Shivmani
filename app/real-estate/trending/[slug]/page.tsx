import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { TRENDING_DEMO_LISTINGS } from '@/data/trending-demo-listings';

export function generateStaticParams() {
  return TRENDING_DEMO_LISTINGS.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const listing = TRENDING_DEMO_LISTINGS.find((item) => item.id === slug);
  return { title: listing ? `${listing.title} | Indian Luxury House` : 'Property selection' };
}

export default async function TrendingPropertyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const listing = TRENDING_DEMO_LISTINGS.find((item) => item.id === slug);
  if (!listing) notFound();

  const images = [{ src: listing.image, alt: listing.imageAlt }, ...(listing.rotationImages ?? [])];
  const price = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(listing.priceINR);

  return <main className="property-page property-detail-page trending-detail-page">
    <div className="detail-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/real-estate">Real Estate</Link><span>/</span><Link href="/real-estate#trending">Trending</Link><span>/</span><span>{listing.title}</span></div>
    <section className="trending-detail-layout section-wrap">
      <div className="listing-detail-gallery" aria-label={`${listing.title} property images`}>
        {images.map((image, index) => <Image key={image.src} className="trending-image-slide" src={image.src} alt={image.alt} aria-hidden={index !== 0} fill unoptimized={image.src.startsWith('http')} priority={index === 0} sizes="(max-width: 800px) 100vw, 60vw" style={{ objectFit: 'cover', animationDelay: `${-(images.length - index) * 5.6}s`, animationDuration: `${images.length * 5.6}s` }} />)}
        <span className="trending-category-tag">{listing.propertyType}</span>
        {listing.badge && <span className="trending-listing-badge">{listing.badge}</span>}
      </div>
      <div className="trending-detail-copy">
        <p className="eyebrow">Indian Luxury House · Property</p>
        <h1>{listing.title}</h1>
        <p className="detail-location">{listing.location}</p>
        <div className="featured-detail-price"><span>Indicated price</span><strong>{price}</strong></div>
        <dl className="trending-detail-specs"><div><dt>Residence</dt><dd>{listing.propertyType}</dd></div><div><dt>Bedrooms</dt><dd>{listing.bedrooms}</dd></div><div><dt>Bathrooms</dt><dd>{listing.bathrooms}</dd></div><div><dt>Area</dt><dd>{new Intl.NumberFormat('en-IN').format(listing.areaSqFt)} sq. ft.</dd></div></dl>
        <div className="featured-detail-actions"><Link className="button button-dark" href={`/partner-with-us?category=real-estate&listing=${encodeURIComponent(listing.title)}`}>Enquire about this property <span>↗</span></Link><Link className="text-link" href="/real-estate">Explore Real Estate <span>↗</span></Link></div>
      </div>
    </section>
  </main>;
}
