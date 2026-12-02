'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { TRENDING_DEMO_LISTINGS, type TrendingDemoListing } from '@/data/trending-demo-listings';

type Story = {
  _id: string; title: string; slug: string; coverImage?: string; category: string;
  excerpt: string; author: string; readTime: number; isPublished: boolean;
  createdAt: string; homepage?: { heroPriority?: number; featuredRank?: number };
};

const categories = [
  { name: 'Real Estate', href: '/real-estate', image: '/images/real-estate.jpg', note: 'Exceptional addresses' },
  { name: 'Automobiles', href: '/automobiles', image: '/images/automobiles.jpg', note: 'Design in motion' },
  { name: 'Watches & Jewellery', href: '/jewellery-watches', image: '/images/Jewellery.png', note: 'Objects to treasure' },
  { name: 'Weddings', href: '/weddings', image: '/images/hero-weddings.jpg', note: 'Celebrations with meaning' },
  { name: 'Hospitality', href: '/hospitality', image: '/images/Hospitality.jpg', note: 'Remarkable escapes' },
  { name: 'Beauty', href: '/beauty', image: '/images/beauty-elton.jpg', note: 'The art of wellbeing' },
  { name: 'Elite N Class', href: '/automobiles', image: '/images/hero-cars.jpg', note: 'A considered class of motoring' },
];

const heroSlides = [
  { image: '/images/real-estate.jpg', alt: 'A coastal home with a private pool', caption: 'Architecture · Private residences' },
  { image: '/images/hero-cars.jpg', alt: 'A grand touring car in a garden setting', caption: 'Automobiles · Design in motion' },
  { image: '/images/hotel-taj.jpg', alt: 'An Indian palace hotel framed by gardens', caption: 'Hospitality · A sense of place' },
  { image: '/images/hero-watches.jpg', alt: 'A fine mechanical watch in warm evening light', caption: 'Watches · Objects of precision' },
  { image: '/images/spa-ananda.jpg', alt: 'A quiet moment in a forest retreat', caption: 'Wellbeing · The art of restoration' },
];

const categoryImages: Record<string, string> = {
  'Real Estate': '/images/real-estate.jpg', Automobiles: '/images/automobiles.jpg',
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
  const price = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(listing.priceINR);

  return <article className="trending-listing-card">
    <div className="trending-listing-image">
      <span className="listing-image-fallback" aria-hidden="true">Property image unavailable</span>
      <Image src={listing.image} alt={listing.imageAlt} fill unoptimized sizes="(min-width: 1500px) 18vw, (min-width: 1000px) 19vw, (min-width: 700px) 42vw, 86vw" style={{ objectFit: 'cover' }} onError={(event) => { event.currentTarget.style.visibility = 'hidden'; }} />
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
      <div className="masthead-content"><p className="eyebrow">The Indian Luxury House Journal</p><h1>A considered view<br />of <em>exceptional living.</em></h1><p className="masthead-intro">Stories, places and objects that shape the way we live — seen through an Indian lens.</p><Link className="button button-light" href="/news">Enter the journal <span>↗</span></Link></div>
      <div className="masthead-caption">{heroSlides[activeHero].caption}</div>
      <div className="masthead-pagination" aria-label="Homepage image slides">{heroSlides.map((slide, index) => <button key={slide.image} type="button" className={index === activeHero ? 'is-active' : ''} onClick={() => transitionHero(index)} aria-label={`Show ${slide.caption}`} aria-pressed={index === activeHero} />)}</div>
    </section>

    <section className="home-intro"><div className="home-intro-inner section-wrap"><p className="eyebrow">A point of view</p><h2>Luxury, with a sense of place.</h2><p>From enduring craft to new destinations, we bring together the people, ideas and experiences shaping contemporary luxury in India and beyond.</p></div></section>

    <section className="home-categories"><div className="section-wrap"><div className="section-heading"><div><p className="eyebrow">Explore the house</p><h2>Worlds of distinction</h2></div><span className="section-index">01 — 07</span></div><div className="category-grid">{categories.map((category, index) => <Link href={category.href} className={`category-tile category-tile-${index + 1}`} key={category.name}><div className="category-image"><Image src={category.image} alt={category.name} fill sizes="(max-width: 680px) 100vw, 33vw" style={{ objectFit: 'cover' }} onError={(event) => { event.currentTarget.style.visibility = 'hidden'; }} /></div><div className="category-overlay"><p className="eyebrow">{category.note}</p><h3>{category.name}</h3><span>Discover <b>↗</b></span></div></Link>)}</div></div></section>

    <TrendingSection />

    <section className="home-journal"><div className="section-wrap"><div className="section-heading"><div><p className="eyebrow">Perspectives & discoveries</p><h2>From the journal</h2></div><Link href="/news" className="text-link">All stories <span>↗</span></Link></div>{loading ? <div className="story-loading">A fresh edit is being prepared…</div> : ordered.length ? <div className="story-grid">{ordered.slice(0, 3).map((story, index) => <StoryCard key={story._id} story={story} featured={index === 0} />)}</div> : <div className="story-loading">New stories are on their way. In the meantime, explore the worlds of the house.</div>}</div></section>

    <section className="home-note"><p className="eyebrow">Indian Luxury House</p><h2>Rooted in India.<br /><em>Open to the world.</em></h2><Link className="text-link" href="/about">Our perspective <span>↗</span></Link></section>
  </main>;
}
