'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { TRENDING_DEMO_LISTINGS, type TrendingDemoListing } from '@/data/trending-demo-listings';

type Story = {
  _id: string; title: string; slug: string; coverImage?: string; category: string;
  excerpt: string; author: string; readTime: number; isPublished: boolean;
  createdAt: string; homepage?: { heroPriority?: number; featuredRank?: number };
};

const categories = [
  { name: 'Real Estate', href: '/real-estate', image: '/images/real-estate-residence-01.png', note: 'Exceptional addresses' },
  { name: 'Automobiles', href: '/automobiles', image: '/images/automobiles.jpg', note: 'Design in motion' },
  { name: 'Jewellery & Watches', href: '/jewellery-watches', image: '/images/Bridal Sets.jpg', note: 'Objects to treasure' },
  { name: 'Weddings', href: '/weddings', image: '/images/hero-weddings.jpg', note: 'Celebrations with meaning' },
  { name: 'Hospitality', href: '/hospitality', image: '/images/Hospitality.jpg', note: 'Remarkable escapes' },
  { name: 'Beauty', href: '/beauty', image: '/images/beauty-elton.jpg', note: 'The art of wellbeing' },
  { name: 'Elite N Class', href: '/automobiles', image: '/images/hero-cars.jpg', note: 'A considered class of motoring' },
];

const collectionCategories = [
  { name: 'Accessories', image: '/images/assesories.jpeg', href: '/coming-soon/accessories' },
  { name: 'Apparel', image: '/images/appreals.jpeg', href: '/coming-soon/couture-style' },
  { name: 'Art', image: '/images/art.jpeg', href: '/coming-soon/art-living' },
  { name: 'Bags', image: '/images/bags.jpeg', href: '/coming-soon/accessories' },
  { name: 'Bikes', image: '/images/bike.jpeg', href: '/coming-soon/bikes' },
  { name: 'Cars', image: '/images/cars.jpeg', href: '/automobiles' },
  { name: 'Collectibles', image: '/images/collectibles.jpeg', href: '/coming-soon/collectibles' },
  { name: 'Experiences', image: '/images/experinces.jpeg', href: '/hospitality' },
  { name: 'Flowers', image: '/images/category-flowers.png', href: '/coming-soon/flowers' },
  { name: 'Furniture, Furnishing & Interiors', image: '/images/Furniture.jpeg', href: '/coming-soon/art-living' },
  { name: 'Global Events', image: '/images/global.jpeg', href: '/coming-soon/hospitality-events' },
  { name: 'Hotels, Resorts, Spa & Wellness', image: '/images/spa-ananda.jpg', href: '/hospitality' },
  { name: 'Jets & Choppers', image: '/images/category-jets.png', href: '/coming-soon/jets-yachts' },
  { name: 'Jewellery', image: '/images/jwellery.jpeg', href: '/jewellery-watches' },
  { name: 'Personal Concierge', image: '/images/hero-partners.jpg', href: '/curated-partners' },
  { name: 'Real Estate', image: '/images/real-estate-residence-01.png', href: '/real-estate' },
  { name: 'Rentals', image: '/images/rentals.jpeg', href: '/coming-soon/rentals' },
  { name: 'Signature', image: '/images/signature.jpeg', href: '/coming-soon/signature' },
  { name: 'Watches', image: '/images/watches.jpeg', href: '/jewellery-watches' },
  { name: 'Yachts, Cruise & More', image: '/images/Yachts.jpeg', href: '/coming-soon/jets-yachts' },
];

const standards = [
  { title: 'Handpicked Portfolio', text: 'We personally vet, verify, and curate every estate, timepiece, and collector vehicle in our global catalog.', icon: 'portfolio' },
  { title: 'Private Client Advisory', text: 'Our dedicated concierge desk orchestrates cross-border acquisitions, private viewings, and bespoke charters tailored to you.', icon: 'advisory' },
  { title: 'ILH Sovereign Perks', text: 'Unlock off-market listings, priority allocations, and VIP access to global events exclusively through our network.', icon: 'perks' },
  { title: 'Private Allocations', text: 'Gain direct entry to limited-edition drops, developer pre-launches, and rare collector pieces before they reach the open market.', icon: 'allocation' },
];

function StandardIcon({ name }: { name: string }) {
  const paths: Record<string, ReactNode> = {
    portfolio: <><path d="M2.5 20.5V10l5-4.5 5 4.5v10.5zM12.5 20.5V4l4.5-2.5L21.5 4v16.5z" /><path d="M5.5 12h1.8M5.5 15.5h1.8M15 7h1.8M15 11h1.8M15 15h1.8" /></>,
    advisory: <><path d="M3 18.5h18v2H3zM6 15.5h12v2H6zM8 15.5v-4.8a4 4 0 0 1 8 0v4.8zM11 6.2V4h2v2.2z" fill="currentColor" stroke="none" /><path d="M7.2 8.1 5.8 6.8M16.8 8.1l1.4-1.3" /></>,
    perks: <><circle cx="12" cy="12" r="10" fill="currentColor" stroke="none" /><path d="M7 13.5h2l1.1-4 2.1 6 1.2-4H17" fill="none" stroke="white" strokeWidth="1.3" /></>,
    allocation: <><circle cx="12" cy="12" r="10" fill="currentColor" stroke="none" /><path d="M7 7h6l5 5-6 6-5-5z" fill="none" stroke="white" strokeWidth="1.3" /><circle cx="10" cy="10" r=".8" fill="white" stroke="none" /></>,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

const experiences = [
  { title: 'Hot Air Balloon', category: 'Bespoke Experiences', href: '/hospitality', image: '/images/exp-air.jpeg' },
  { title: 'Wimbledon', category: 'Sport & Culture', href: '/weddings', image: '/images/wimbledon.jpeg' },
  { title: 'Monaco Grand Prix', category: 'Motorsport', href: '/beauty', image: '/images/monaco.jpeg' },
  { title: 'Haute Couture Week', category: 'Fashion', href: '/curated-partners', image: '/images/haut.jpeg' },
];

const privateAllocations = [
  { title: 'Art', image: '/images/pvt-art.jpeg', href: '/coming-soon/art-living' },
  { title: 'Jewellery', image: '/images/pvt-jwell.jpeg', href: '/jewellery-watches' },
  { title: 'Timepieces', image: '/images/pvt-time.jpeg', href: '/jewellery-watches' },
  { title: 'Vintage Collections', image: '/images/pvt-vintag.jpeg', href: '/coming-soon/collectibles' },
];

const featuredListings = [
  { title: 'The Arabian Horizon Estate', price: '₹45,00,00,000', location: 'Alibaug, Maharashtra', image: '/images/featured-arabian-horizon-estate.jpg', href: '/real-estate' },
  { title: 'Rolls-Royce Spectre Two-Tone', price: '₹7,50,00,000', location: 'Mayfair, London · Available for India Import', image: '/images/featured-rolls-royce-spectre.jpg', href: '/automobiles' },
  { title: 'The Awadh Imperial Polki & Emerald Suite', price: '₹4,85,00,000', location: 'Lucknow & Jaipur, India · Private Viewing in Mumbai / Dubai', image: '/images/featured-awadh-polki-emerald.jpg', href: '/jewellery-watches' },
  { title: '2024 Bombardier Global 7500', price: '₹5,45,00,00,000', location: 'Al Maktoum International (DWC), Dubai · Ready for Mumbai (BOM) / London (FAB) Positioning', image: '/images/featured-bombardier-global-7500.jpg', href: '/coming-soon/jets-yachts' },
];

const heroSlides = [
  { image: '/images/twilight-ultra-luxury-modern-mansion.png', alt: 'A modern luxury mansion illuminated at twilight', caption: 'Architecture · Private residences', href: '/real-estate' },
  { image: '/images/hero-cars.jpg', alt: 'A grand touring car in a garden setting', caption: 'Automobiles · Design in motion', href: '/automobiles' },
  { image: '/images/hero-private-pool-retreat.jpg', alt: 'A private pool overlooking the ocean at dusk', caption: 'Hospitality · A sense of place', href: '/hospitality' },
  { image: '/images/hero-watches.jpg', alt: 'A fine mechanical watch in warm evening light', caption: 'Watches · Objects of precision', href: '/jewellery-watches' },
  { image: '/images/spa-ananda.jpg', alt: 'A quiet moment in a forest retreat', caption: 'Wellbeing · The art of restoration', href: '/hospitality' },
];

const categoryImages: Record<string, string> = {
  'Real Estate': '/images/real-estate-residence-01.png', Automobiles: '/images/automobiles.jpg',
  'Jewellery & Watches': '/images/Jewellery.png', Weddings: '/images/hero-weddings.jpg',
  Hospitality: '/images/Hospitality.jpg', Beauty: '/images/beauty-elton.jpg',
};

function storyImage(story: Story) {
  if (!story.coverImage) return categoryImages[story.category] ?? '/images/hero-home.jpg';
  if (/^https?:\/\//i.test(story.coverImage)) return story.coverImage;
  if (story.coverImage.startsWith('/uploads/')) return `https://api.indianluxuryhouse.com${story.coverImage}`;
  return `https://api.indianluxuryhouse.com/uploads/${story.coverImage}`;
}

function StoryCard({ story, featured = false }: { story: Story; featured?: boolean }) {
  const href = `/${story.category.toLowerCase().replace(/\s*&\s*/g, '-').replace(/\s+/g, '-')}/${story.slug}`;
  return <Link className={`story-card${featured ? ' story-card-featured' : ''}`} href={href}>
    <div className="story-image"><Image src={storyImage(story)} alt={story.title} fill sizes={featured ? '(max-width: 760px) 100vw, 58vw' : '(max-width: 760px) 100vw, 30vw'} unoptimized style={{ objectFit: 'cover' }} onError={(event) => { event.currentTarget.style.visibility = 'hidden'; }} /><span>{story.category}</span></div>
    <div className="story-copy"><p className="eyebrow">The Journal · {story.readTime} min read</p><h3>{story.title}</h3><p className="story-excerpt">{story.excerpt}</p><div className="story-byline">By {story.author}<span>{new Date(story.createdAt).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}</span></div></div>
  </Link>;
}

function TrendingListingCard({ listing }: { listing: TrendingDemoListing }) {
  const [saved, setSaved] = useState(false);
  const images = [
    { src: listing.image, alt: listing.imageAlt },
    ...(listing.rotationImages ?? []),
  ];
  const price = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(listing.priceINR);

  return <article className="trending-listing-card">
    <div className="trending-listing-image">
      <span className="listing-image-fallback" aria-hidden="true">Property image unavailable</span>
      {images.map((image, index) => <Image key={image.src} className="trending-image-slide" src={image.src} alt={index === 0 ? image.alt : ''} aria-hidden={index !== 0} fill unoptimized={image.src.startsWith('http')} sizes="(min-width: 1500px) 18vw, (min-width: 1000px) 19vw, (min-width: 700px) 42vw, 86vw" style={{ objectFit: 'cover', animationDelay: `${-(images.length - index) * 5.6}s`, animationDuration: `${images.length * 5.6}s` }} onError={(event) => { event.currentTarget.style.visibility = 'hidden'; }} />)}
      <span className="trending-category-tag">{listing.propertyType}</span>
      {listing.badge && <span className="trending-listing-badge">{listing.badge}</span>}
      <button className={`trending-favourite${saved ? ' is-saved' : ''}`} type="button" aria-label={saved ? `Remove ${listing.title} from saved listings` : `Save ${listing.title}`} aria-pressed={saved} onClick={() => setSaved((value) => !value)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.4 5.4 0 0 0-7.6 0L12 5.8l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6l1.2 1.2L12 21l7.6-7.6 1.2-1.2a5.4 5.4 0 0 0 0-7.6Z" /></svg>
      </button>
    </div>
    <div className="trending-listing-copy">
      <strong className="trending-demo-price">{price}</strong>
      <h3>{listing.title}</h3>
      <p className="trending-listing-location">{listing.location}</p>
      <p className="trending-listing-specs">{listing.bedrooms} bedrooms <span>·</span> {listing.bathrooms} bathrooms <span>·</span> {new Intl.NumberFormat('en-IN').format(listing.areaSqFt)} sq. ft.</p>
      <Link className="trending-details-link" href="/real-estate">Explore properties <span>↗</span></Link>
    </div>
  </article>;
}

function TrendingSection() {
  const railRef = useRef<HTMLDivElement>(null);
  const moveRail = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector<HTMLElement>('.trending-listing-card');
    rail.scrollBy({ left: direction * ((card?.getBoundingClientRect().width ?? rail.clientWidth) + 18), behavior: 'smooth' });
  };

  return <section className="home-trending" aria-labelledby="trending-title">
    <div className="section-wrap">
      <div className="section-heading trending-heading">
        <div><h2 id="trending-title">Trending</h2></div>
        <div className="trending-controls" aria-label="Trending selections controls">
          <button type="button" onClick={() => moveRail(-1)} aria-label="Previous listings">←</button>
          <button type="button" onClick={() => moveRail(1)} aria-label="Next listings">→</button>
        </div>
      </div>
      <div className="trending-rail" ref={railRef} tabIndex={0} aria-label="Trending luxury listings">
        {TRENDING_DEMO_LISTINGS.map((listing) => <TrendingListingCard listing={listing} key={listing.id} />)}
      </div>
      <div className="trending-scroll-hint" aria-hidden="true"><span /> Scroll to explore</div>
    </div>
  </section>;
}

function PrivateAllocationsSection() {
  return <section className="private-allocations" aria-labelledby="private-allocations-title">
    <div className="section-wrap">
      <div className="section-heading"><div><p className="eyebrow">Art, jewellery, watches &amp; rare finds</p><h2 id="private-allocations-title">Private Allocations</h2></div><Link href="/category" className="text-link">Explore the collection <span>↗</span></Link></div>
      <div className="allocation-grid">{privateAllocations.map((item) => <Link className="allocation-card" href={item.href} key={item.title}>
        <div className="allocation-image"><Image src={item.image} alt={item.title} fill sizes="(max-width: 700px) 80vw, 25vw" style={{ objectFit: 'cover' }} /></div>
        <div className="allocation-copy"><h3>{item.title}</h3></div>
      </Link>)}</div>
    </div>
  </section>;
}

export default function HomePage() {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeHero, setActiveHero] = useState(0);
  const [outgoingHero, setOutgoingHero] = useState<number | null>(null);
  const activeHeroRef = useRef(0);
  const outgoingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const transitionHero = useCallback((nextIndex: number) => {
    if (nextIndex === activeHeroRef.current) return;
    setOutgoingHero(activeHeroRef.current);
    activeHeroRef.current = nextIndex;
    setActiveHero(nextIndex);
    if (outgoingTimeoutRef.current) clearTimeout(outgoingTimeoutRef.current);
    outgoingTimeoutRef.current = setTimeout(() => setOutgoingHero(null), 1250);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const interval = window.setInterval(() => transitionHero((activeHeroRef.current + 1) % heroSlides.length), 5600);
    return () => {
      window.clearInterval(interval);
      if (outgoingTimeoutRef.current) clearTimeout(outgoingTimeoutRef.current);
    };
  }, [transitionHero]);

  useEffect(() => {
    let cancelled = false;
    fetch('https://api.indianluxuryhouse.com/api/editorials')
      .then((response) => { if (!response.ok) throw new Error('Editorials unavailable'); return response.json() as Promise<Story[]>; })
      .then((data) => { if (!cancelled) setStories(data.filter((story) => story.isPublished)); })
      .catch((error) => console.error('Editorial fetch error:', error))
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);
  const ordered = useMemo(() => [...stories].sort((a, b) => (a.homepage?.heroPriority ?? a.homepage?.featuredRank ?? 999) - (b.homepage?.heroPriority ?? b.homepage?.featuredRank ?? 999) || Date.parse(b.createdAt) - Date.parse(a.createdAt)), [stories]);

  return <main className="home-page">
    <section className="home-masthead">
      {outgoingHero !== null && <Image key={`masthead-outgoing-${outgoingHero}`} className="masthead-slide masthead-slide-outgoing" src={heroSlides[outgoingHero].image} alt="" fill sizes="100vw" style={{ objectFit: 'cover', objectPosition: 'center 48%' }} />}
      <Image key={`masthead-active-${activeHero}`} className={`masthead-slide masthead-slide-active${activeHero > 0 ? ' masthead-slide-enter' : ''}`} src={heroSlides[activeHero].image} alt={heroSlides[activeHero].alt} fill preload={activeHero === 0} sizes="100vw" style={{ objectFit: 'cover', objectPosition: activeHero === 0 ? 'center 48%' : 'center 50%' }} />
      <div className="masthead-wash" />
      <div className="masthead-content"><p className="eyebrow">Indian Luxury House</p><h1>The Pinnacle of<br /><em>Global Luxury</em></h1><p className="masthead-tagline">“Gateway to the world&apos;s finest assets.”</p><Link className="button button-light" href={heroSlides[activeHero].href} aria-label={`Explore ${heroSlides[activeHero].caption.split(' · ')[0]} collection`}>Explore the collection <span>↗</span></Link></div>
      <div className="masthead-caption">{heroSlides[activeHero].caption}</div>
      <div className="masthead-pagination" aria-label="Homepage image slides">{heroSlides.map((slide, index) => <button key={slide.image} type="button" className={index === activeHero ? 'is-active' : ''} onClick={() => transitionHero(index)} aria-label={`Show ${slide.caption}`} aria-pressed={index === activeHero} />)}</div>
    </section>

    <section className="home-intro home-standard" aria-label="The Indian Luxury House difference"><div className="home-standard-copy section-wrap"><h2>Curator of the world&apos;s most exceptional assets</h2><p>Born in India with a borderless vision, ILH connects discerning collectors and global investors with the world&apos;s finest trophy real estate, rare hypercars, haute joaillerie, and bespoke experiences.Every asset in our portfolio is vetted for provenance, rarity, and distinction.</p></div><div className="home-standard-grid section-wrap">{standards.map((standard) => <article className="standard-card" key={standard.title}><div className="standard-icon"><StandardIcon name={standard.icon} /></div><h2>{standard.title}</h2><p>{standard.text}</p></article>)}</div></section>

    <section className="home-categories"><div className="section-wrap"><div className="section-heading"><div><p className="eyebrow">Explore the house</p><h2>Categories</h2></div><span className="section-index">01 — 20</span></div><div className="house-category-grid">{collectionCategories.map((category, index) => <Link href={category.href} className="house-category-card" aria-label={`Explore ${category.name}`} key={category.name}><div className="house-category-image">{category.image ? <Image src={category.image} alt={category.name} fill sizes="(max-width: 700px) 50vw, 20vw" style={{ objectFit: 'cover' }} onError={(event) => { event.currentTarget.style.visibility = 'hidden'; }} /> : <span className="house-category-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>}<span className="house-category-shade" /><span className="house-category-title"><small>Category {String(index + 1).padStart(2, '0')}</small><h2>{category.name}</h2></span></div></Link>)}</div></div></section>

    <section className="home-featured"><div className="section-wrap"><div className="section-heading"><div><p className="eyebrow">A considered selection</p><h2>Featured</h2></div></div><div className="featured-grid">{featuredListings.map((listing) => <Link className="featured-card" href={listing.href} key={listing.title}><div className="featured-image"><Image src={listing.image} alt={listing.title} fill sizes="(max-width: 700px) 88vw, (max-width: 1000px) 45vw, 25vw" style={{ objectFit: 'cover' }} /></div><div className="featured-copy"><p className="featured-price">{listing.price}</p><h3>{listing.title}</h3><p className="featured-location">{listing.location}</p><span className="featured-view">View details <span aria-hidden="true">↗</span></span></div></Link>)}</div></div></section>

    <TrendingSection />

    <PrivateAllocationsSection />

    <section className="home-experiences"><div className="section-wrap"><div className="section-heading"><div><p className="eyebrow">Beyond the collection</p><h2>Experiences, considered.</h2></div></div><div className="experience-grid">{experiences.map((experience) => <Link href={experience.href} className="experience-card" key={experience.title}><Image src={experience.image} alt="" fill sizes="(max-width: 700px) 80vw, 25vw" style={{ objectFit: 'cover' }} /><span className="experience-shade" /><span className="eyebrow">{experience.category}</span><h3>{experience.title}</h3><span className="experience-arrow" aria-hidden="true">↗</span></Link>)}</div></div></section>

    <section className="home-journal"><div className="section-wrap"><div className="section-heading"><div><p className="eyebrow">Perspectives & discoveries</p><h2>From the journal</h2></div><Link href="/news" className="text-link">All stories <span>↗</span></Link></div>{loading ? <div className="story-loading">A fresh edit is being prepared…</div> : ordered.length ? <div className="story-grid">{ordered.slice(0, 3).map((story, index) => <StoryCard key={story._id} story={story} featured={index === 0} />)}</div> : <div className="story-loading">New stories are on their way. In the meantime, explore the worlds of the house.</div>}</div></section>

    <section className="home-note"><p className="eyebrow">Indian Luxury House</p><h2>Rooted in India.<br /><em>Open to the world.</em></h2><Link className="text-link" href="/about">Our perspective <span>↗</span></Link></section>
  </main>;
}
