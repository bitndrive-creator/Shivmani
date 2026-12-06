import Image from 'next/image';
import { notFound } from 'next/navigation';

const comingSoonPages = [
  { slug: 'jets-yachts', title: 'Jets & Yachts', image: '/images/hero-yachts.jpg', alt: 'A yacht at sea' },
  { slug: 'couture-style', title: 'Couture & Style', image: '/images/hero-style.jpg', alt: 'A considered luxury style editorial' },
  { slug: 'art-living', title: 'Art & Living', image: '/images/hero-home.jpg', alt: 'A refined living space' },
  { slug: 'hospitality-events', title: 'Hospitality & Events', image: '/images/Hospitality.jpg', alt: 'A luxury hospitality setting' },
  { slug: 'accessories', title: 'Accessories', image: '/images/bulgari.jpg', alt: 'Fine jewellery and accessories' },
  { slug: 'bikes', title: 'Bikes', image: null, alt: '' },
  { slug: 'collectibles', title: 'Collectibles', image: '/images/heirloom & antique.jpg', alt: 'An heirloom collection' },
  { slug: 'flowers', title: 'Flowers', image: null, alt: '' },
  { slug: 'rentals', title: 'Rentals', image: '/images/real-estate.jpg', alt: 'A luxury residence' },
  { slug: 'signature', title: 'Signature', image: null, alt: '' },
];

export function generateStaticParams() {
  return comingSoonPages.map(({ slug }) => ({ slug }));
}

export default async function ComingSoonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = comingSoonPages.find((item) => item.slug === slug);
  if (!page) notFound();

  return (
    <main className="coming-soon-page">
      {page.image && <Image src={page.image} alt={page.alt} fill priority sizes="100vw" />}
      <div className="coming-soon-shade" />
      <div className="coming-soon-copy">
        <p className="eyebrow">{page.title}</p>
        <h1>Coming Soon</h1>
      </div>
    </main>
  );
}
