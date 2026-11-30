'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';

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

export default function HomePage() {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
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
      <Image src="/images/heroimg-1.png" alt="An invitation to discover considered luxury" fill priority sizes="100vw" style={{ objectFit: 'cover', objectPosition: 'center 44%' }} />
      <div className="masthead-wash" />
      <div className="masthead-content"><p className="eyebrow">The Indian Luxury House Journal</p><h1>A considered view<br />of <em>exceptional living.</em></h1><p className="masthead-intro">Stories, places and objects that shape the way we live — seen through an Indian lens.</p><Link className="button button-light" href="/news">Enter the journal <span>↗</span></Link></div>
      <div className="masthead-caption">India · Culture · Connoisseurship</div>
    </section>

    <section className="home-intro section-wrap"><p className="eyebrow">A point of view</p><h2>Luxury, with a sense of place.</h2><p>From enduring craft to new destinations, we bring together the people, ideas and experiences shaping contemporary luxury in India and beyond.</p></section>

    <section className="home-categories section-wrap"><div className="section-heading"><div><p className="eyebrow">Explore the house</p><h2>Worlds of distinction</h2></div><span className="section-index">01 — 06</span></div><div className="category-grid">{categories.map((category, index) => <Link href={category.href} className={`category-tile category-tile-${index + 1}`} key={category.href}><div className="category-image"><Image src={category.image} alt={category.name} fill sizes="(max-width: 680px) 100vw, 33vw" style={{ objectFit: 'cover' }} onError={(event) => { event.currentTarget.style.visibility = 'hidden'; }} /></div><div className="category-overlay"><p className="eyebrow">{category.note}</p><h3>{category.name}</h3><span>Discover <b>↗</b></span></div></Link>)}</div></section>

    <section className="home-journal"><div className="section-wrap"><div className="section-heading"><div><p className="eyebrow">Perspectives & discoveries</p><h2>From the journal</h2></div><Link href="/news" className="text-link">All stories <span>↗</span></Link></div>{loading ? <div className="story-loading">A fresh edit is being prepared…</div> : ordered.length ? <div className="story-grid">{ordered.slice(0, 3).map((story, index) => <StoryCard key={story._id} story={story} featured={index === 0} />)}</div> : <div className="story-loading">New stories are on their way. In the meantime, explore the worlds of the house.</div>}</div></section>

    <section className="home-note"><p className="eyebrow">Indian Luxury House</p><h2>Rooted in India.<br /><em>Open to the world.</em></h2><Link className="text-link" href="/about">Our perspective <span>↗</span></Link></section>
  </main>;
}
