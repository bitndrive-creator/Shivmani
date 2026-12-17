'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { JEWELLERY_MAISONS, JEWELLERY_REFERENCE_FILTERS, WATCH_POPULAR_BRANDS, WATCH_POPULAR_MODELS } from '../../data/marketplace-navigation';

interface Brand { name: string; origin: string; specialty: string; img: string; slug: string; }
interface WatchSpotlight { name: string; brand: string; price: string; desc: string; img: string; slug: string; }

interface Post {
  _id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  author: string;
  readTime: number;
  isPublished: boolean;
  createdAt: string;
  coverImage?: string;
}

const THIS_CATEGORY = 'Jewellery & Watches';
const THIS_CAT_SLUG = 'jewellery-watches';
const API_BASE = 'https://api.indianluxuryhouse.com';

const CAT_IMAGE_MAP: Record<string, string> = {
  'Real Estate':         '/images/real-estate.jpg',
  'Automobiles':         '/images/automobiles.jpg',
  'Jewellery & Watches': '/images/Jewellery.png',
  'Weddings':            '/images/hero-weddings.jpg',
  'Curated Partners':    '/images/hero-partners.jpg',
};

function getImg(coverImage?: string, category?: string): string {
  if (coverImage && coverImage.trim() !== '') {
    if (coverImage.startsWith('http://') || coverImage.startsWith('https://')) return coverImage;
    const path = coverImage.startsWith('/') ? coverImage : `/${coverImage}`;
    return `${API_BASE}${path}`;
  }
  return CAT_IMAGE_MAP[category ?? ''] ?? '/images/Jewellery.png';
}

const BRIDAL_COLLECTIONS = [
  { title: 'Solitaire Diamonds',  sub: 'Timeless engagement rings',        img: '/images/Solitaire Diamonds.jpg' },
  { title: 'Bridal Sets',         sub: 'Perfectly matched ring ensembles', img: '/images/Bridal Sets.jpg'        },
  { title: 'Coloured Gemstones',  sub: 'Sapphires, rubies & emeralds',     img: '/images/Coloured Gemstones.jpg' },
  { title: 'Heirloom & Antique',  sub: 'Pieces with a storied past',       img: '/images/bulgari.jpg' },
];

const FINE_BRANDS: Brand[] = [
  { name: 'Cartier',            origin: 'Paris, 1847',    specialty: 'Love & Panthère collections',       img: '/images/Bridal Sets.jpg',           slug: 'cartier'       },
  { name: 'Van Cleef & Arpels', origin: 'Paris, 1906',    specialty: 'Alhambra & floral motifs',          img: '/images/Jewellery.png',             slug: 'van-cleef'     },
  { name: 'Bulgari',            origin: 'Rome, 1884',     specialty: 'Serpenti & B.zero1',                img: '/images/heirloom-antique.jpg',    slug: 'bvlgari'       },
  { name: 'Tiffany & Co.',      origin: 'New York, 1837', specialty: 'Setting & diamond expertise',       img: '/images/Coloured Gemstones.jpg',    slug: 'tiffany'       },
  { name: 'Chopard',            origin: 'Geneva, 1860',   specialty: 'Happy Diamonds & haute joaillerie', img: '/images/Solitaire Diamonds.jpg',    slug: 'chopard'       },
  { name: 'Harry Winston',      origin: 'New York, 1932', specialty: 'Rare diamonds & cluster designs',   img: '/images/Bridal Sets.jpg',           slug: 'harry-winston' },
];

const WATCH_SPOTLIGHTS: WatchSpotlight[] = [
  { name: 'Royal Oak',         brand: 'Audemars Piguet', price: 'From $30,000',  desc: "The octagonal bezel that changed watchmaking forever. Genta's masterpiece remains untouchable.",   img: '/images/hero-watches.jpg',      slug: 'audemars-royal-oak'   },
  { name: 'Nautilus 5711',     brand: 'Patek Philippe',  price: 'From $150,000', desc: 'Discontinued. Mythologised. The most coveted sports watch ever made — and still climbing.',          img: '/images/placeholder-watch.jpg', slug: 'patek-nautilus-5711'  },
  { name: 'Daytona 116500LN',  brand: 'Rolex',           price: 'From $75,000',  desc: "The Panda dial on a ceramic bezel. Every serious collector's non-negotiable.",                     img: '/images/watch.jpg',             slug: 'rolex-daytona-116500' },
  { name: 'Santos de Cartier', brand: 'Cartier',         price: 'From $8,000',   desc: 'Born for aviation in 1904. Still the most elegant dress-sport watch money can buy.',                img: '/images/hero-watches.jpg',      slug: 'cartier-santos'       },
];

type TrendingCollection = { id: string; title: string; category: string; subtitle: string; image: string; price?: string; searchText: string };
const TRENDING_COLLECTIONS: TrendingCollection[] = [
  ...FINE_BRANDS.map((brand) => ({ id: `brand-${brand.slug}`, title: brand.name, category: 'Maison', subtitle: `${brand.origin} · ${brand.specialty}`, image: brand.img, searchText: `${brand.name} ${brand.origin} ${brand.specialty}` })),
  ...WATCH_SPOTLIGHTS.map((watch) => ({ id: `watch-${watch.slug}`, title: watch.name, category: 'Timepiece', subtitle: `${watch.brand} · ${watch.desc}`, image: watch.img, price: watch.price, searchText: `${watch.brand} ${watch.name} ${watch.desc}` })),
];
const NEW_TO_MARKET_COLLECTIONS = [
  ...TRENDING_COLLECTIONS.filter((item) => item.category === 'Maison').slice(0, 2),
  ...TRENDING_COLLECTIONS.filter((item) => item.category === 'Timepiece').slice(0, 2),
];

function FeaturedCollectionCard({ item }: { item: typeof BRIDAL_COLLECTIONS[number] }) {
  return <article className="featured-card jewellery-featured-card">
    <div className="featured-image"><Image src={item.img} alt={item.title} fill sizes="(max-width: 700px) 90vw, 25vw" style={{ objectFit:'cover' }} onError={(event) => { event.currentTarget.style.opacity = '0'; }} /></div>
    <div className="featured-copy"><h3>{item.title}</h3><p className="featured-location">{item.sub}</p></div>
  </article>;
}

function TrendingCollectionCard({ item }: { item: TrendingCollection }) {
  const [saved, setSaved] = useState(false);
  return <article className="trending-listing-card jewellery-listing-card" id={item.id}>
    <div className="trending-listing-image"><Image src={item.image} alt={item.title} fill sizes="(max-width: 700px) 82vw, 20vw" style={{ objectFit:'cover' }} onError={(event) => { event.currentTarget.style.opacity = '0'; }} />
      <span className="trending-category-tag">{item.category}</span>
      <button className={`trending-favourite${saved ? ' is-saved' : ''}`} type="button" aria-label={saved ? `Remove ${item.title} from saved items` : `Save ${item.title}`} aria-pressed={saved} onClick={() => setSaved((value) => !value)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" /></svg></button>
    </div>
    <div className="trending-listing-copy">{item.price && <strong className="trending-demo-price">{item.price}</strong>}<h3>{item.title}</h3><p className="trending-listing-location jewellery-listing-subtitle">{item.subtitle}</p><Link className="trending-details-link" href={`/jewellery-watches?search=${encodeURIComponent(item.title)}#trending`}>View details <span aria-hidden="true">↗</span></Link></div>
  </article>;
}

function EditorialCard({ post, big = false }: { post: Post; big?: boolean }) {
  const [hov, setHov] = useState(false);
  const imgSrc = getImg(post.coverImage, post.category);
  const postUrl = `/${THIS_CAT_SLUG}/${post.slug}`;
  const authorName = /manish\s+tharwani/i.test(post.author.trim()) ? '' : post.author;

  const formatDate = (iso: string) => {
    try { return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); }
    catch { return iso; }
  };

  return (
    <a
      href={postUrl}
      style={{ display:'block', textDecoration:'none', background: hov ? '#F5F0E8' : '#FAFAF8', transition:'background .2s', border:'1px solid rgba(0,0,0,0.06)', height:'100%' }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
    >
      <div style={{ position:'relative', paddingBottom: big ? '55%' : '62%', overflow:'hidden', background:'#1A1A1A' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imgSrc}
          alt={post.title}
          style={{
            position:'absolute', inset:0, width:'100%', height:'100%',
            objectFit:'cover',
            transition:'transform .6s',
            transform: hov ? 'scale(1.05)' : 'scale(1)',
          }}
          onError={e => {
            (e.target as HTMLImageElement).src = CAT_IMAGE_MAP[post.category] ?? '/images/Jewellery.png';
          }}
        />
        {big && <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top, rgba(10,10,10,0.65) 0%, transparent 55%)' }} />}
        <span style={{ position:'absolute', top:14, left:14, fontSize:8, letterSpacing:'0.22em', textTransform:'uppercase', color:'#C9A84C', background:'rgba(10,10,10,0.85)', padding:'5px 10px', border:'1px solid rgba(201,168,76,0.25)' }}>
          {post.category}
        </span>
      </div>
      <div className="editorial-card-copy" style={{ padding: big ? '26px 28px 30px' : '18px 20px 22px' }}>
        <div style={{ width: hov ? 40 : 20, height:1, background:'#C9A84C', marginBottom:14, transition:'width .35s ease' }} />
        <h3 style={{ fontFamily:'Georgia,serif', fontWeight:400, fontSize: big ? 22 : 17, lineHeight:1.4, color:'#171714', marginBottom:10, transition:'color .25s', letterSpacing:'0.01em', display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden' }}>
          {post.title}
        </h3>
        <p style={{ fontSize:16, color:'#6B6560', lineHeight:1.75, marginBottom:16, fontWeight:300, display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden' }}>
          {post.excerpt}
        </p>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', borderTop:'1px solid rgba(201,168,76,0.1)', paddingTop:12 }}>
          {authorName && <span style={{ fontSize:15, letterSpacing:'0.14em', textTransform:'uppercase', color:'#25231e', fontWeight:500 }}>{authorName}</span>}
          <span style={{ fontSize:15, color:'#5a564e' }}>{formatDate(post.createdAt)} · {post.readTime} min</span>
        </div>
      </div>
    </a>
  );
}

function EditorialSkeleton({ big = false }: { big?: boolean }) {
  return (
    <div style={{ background:'#FAFAF8', border:'1px solid rgba(0,0,0,0.06)', height:'100%' }}>
      <div style={{ paddingBottom: big ? '55%' : '62%', background:'linear-gradient(90deg,#f0ebe0 25%,#e8e2d4 50%,#f0ebe0 75%)', backgroundSize:'200% 100%', animation:'shimmer 1.5s infinite' }} />
      <div style={{ padding: big ? '26px 28px' : '18px 20px' }}>
        <div style={{ height:1, width:20, background:'#C9A84C', marginBottom:14 }} />
        <div style={{ height:16, background:'#e8e2d4', borderRadius:2, marginBottom:8, width:'85%' }} />
        <div style={{ height:16, background:'#e8e2d4', borderRadius:2, marginBottom:16, width:'65%' }} />
        <div style={{ height:12, background:'#ede8dd', borderRadius:2, width:'50%' }} />
      </div>
    </div>
  );
}

export default function JewelleryWatchesPage() {
  const [editorialPosts, setEditorialPosts] = useState<Post[]>([]);
  const [editorialLoading, setEditorialLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const trendingRailRef = useRef<HTMLDivElement>(null);
  const newMarketRailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSearchTerm(new URLSearchParams(window.location.search).get('search') ?? '');
    const fetchPosts = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/editorials`);
        if (!res.ok) return;
        const data: Post[] = await res.json();
        // Filter: sirf published aur isi category ke posts
        const filtered = data.filter(p => p.isPublished && p.category === THIS_CATEGORY);
        console.log('Total posts from API:', data.length);
        console.log('Filtered posts:', filtered.length, filtered.map(p => p.title));
        setEditorialPosts(filtered);
      } catch (err) {
        console.error('Editorial fetch error:', err);
      } finally {
        setEditorialLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const matchingFeatured = BRIDAL_COLLECTIONS.filter((item) => !searchTerm || `${item.title} ${item.sub}`.toLocaleLowerCase().includes(searchTerm.toLocaleLowerCase()));
  const matchingTrending = TRENDING_COLLECTIONS.filter((item) => !searchTerm || item.searchText.toLocaleLowerCase().includes(searchTerm.toLocaleLowerCase()));
  const popularSearchTerms = [...new Set([...JEWELLERY_MAISONS, ...JEWELLERY_REFERENCE_FILTERS, ...WATCH_POPULAR_BRANDS, ...WATCH_POPULAR_MODELS])];
  const moveTrending = (direction: -1 | 1) => {
    const rail = trendingRailRef.current;
    const card = rail?.querySelector<HTMLElement>('.jewellery-listing-card');
    if (rail) rail.scrollBy({ left: direction * ((card?.getBoundingClientRect().width ?? rail.clientWidth) + 26), behavior: 'smooth' });
  };
  const moveNewMarket = (direction: -1 | 1) => {
    const rail = newMarketRailRef.current;
    const card = rail?.querySelector<HTMLElement>('.jewellery-listing-card');
    if (rail) rail.scrollBy({ left: direction * ((card?.getBoundingClientRect().width ?? rail.clientWidth) + 26), behavior: 'smooth' });
  };
  const applyPopularSearch = (term: string) => {
    setSearchTerm(term);
    document.getElementById('trending')?.scrollIntoView({ behavior: 'smooth' });
  };

  // First post = big featured (left)
  // Posts 2 & 3 = side column (right)
  // Posts 4+ = 3-column grid below
  const firstPost   = editorialPosts[0];
  const sidePosts   = editorialPosts.slice(1, 3);       // index 1 & 2
  const extraPosts  = editorialPosts.slice(3);           // index 3, 4, 5 ...

  return (
    <>
      <main style={{ background:'#F7F4ED', color:'#fff', fontFamily:'system-ui,sans-serif' }}>

        {/* ══ HERO ════════════════════════════════════════════════ */}
        <section style={{ position:'relative', height:'100vh', minHeight:700, maxHeight:960, overflow:'hidden', background:'#F7F4ED' }}>
          <Image src="/images/Jewellery.png" alt="Jewellery & Watches" fill priority
            style={{ objectFit:'cover', objectPosition:'center' }} quality={95}
          />
          <div style={{ position:'absolute', inset:0, background:'linear-gradient(to bottom, rgba(8,8,8,0.35) 0%, rgba(8,8,8,0.15) 40%, rgba(8,8,8,0.75) 100%)' }} />
          <div style={{ position:'absolute', inset:0, background:'linear-gradient(to right, rgba(8,8,8,0.5) 0%, transparent 50%)' }} />
          <div style={{ position:'absolute', top:0, right:'30%', width:1, height:'100%', background:'linear-gradient(to bottom,transparent 0%,rgba(201,168,76,0.12) 40%,rgba(201,168,76,0.25) 60%,transparent 100%)', transform:'rotate(8deg)', transformOrigin:'top center' }} />

          <div style={{ position:'relative', zIndex:10, height:'100%', display:'flex', flexDirection:'column', justifyContent:'flex-end', padding:'0 80px 100px', maxWidth:780 }}>
            {/* <p style={{ fontSize:15, letterSpacing:'0.45em', textTransform:'uppercase', color:'rgba(201,168,76,0.65)', marginBottom:16 }}>Indian Luxury House · Collections</p> */}
            <h1 style={{ fontFamily:'Georgia,serif', fontSize:'clamp(48px,7vw,92px)', fontWeight:300, color:'#FAF7F0', lineHeight:1.05, marginBottom:24, letterSpacing:'0.01em' }}>
              Jewellery<br />&amp; <em style={{ color:'#C9A84C', fontStyle:'italic' }}>Watches</em>
            </h1>
            <div style={{ display:'flex', alignItems:'center', gap:16, marginBottom:20 }}>
              
            </div>
            <p style={{ fontFamily:'Georgia,serif', fontSize:'clamp(16px,2vw,22px)', color:'rgba(255,255,255,0.88)', fontWeight:300, fontStyle:'italic', letterSpacing:'0.04em', marginBottom:36 }}>
              Timeless assets. Enduring style.
            </p>
          </div>

          <div style={{ position:'absolute', bottom:36, right:40, zIndex:10, display:'flex', flexDirection:'column', alignItems:'center', gap:10 }}>
            <span style={{ fontSize:8, letterSpacing:'0.3em', textTransform:'uppercase', color:'rgba(201,168,76,0.4)', writingMode:'vertical-rl' }}>Scroll</span>
            <div style={{ width:1, height:48, background:'linear-gradient(to bottom,rgba(201,168,76,0.5),transparent)' }} />
          </div>
        </section>

        <style>{`
          @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
          .jwl-cta-primary        { font-size:9px; letter-spacing:0.22em; text-transform:uppercase; color:#080808; background:#C9A84C; padding:14px 32px; text-decoration:none; font-weight:600; transition:background .25s; display:inline-block; }
          .jwl-cta-primary:hover  { background:#DFC27A; }
          .jwl-cta-secondary      { font-size:9px; letter-spacing:0.22em; text-transform:uppercase; color:#C9A84C; background:transparent; border:1px solid rgba(201,168,76,0.45); padding:14px 32px; text-decoration:none; transition:all .25s; display:inline-block; }
          .jwl-cta-secondary:hover{ background:rgba(201,168,76,0.1); }
          .jwl-section-btn        { font-size:9px; letter-spacing:0.2em; text-transform:uppercase; color:#C9A84C; text-decoration:none; border:1px solid rgba(201,168,76,0.3); padding:10px 20px; transition:all .2s; white-space:nowrap; display:inline-block; }
          .jwl-section-btn:hover  { background:#C9A84C; color:#080808; }
          .jwl-footer-link        { font-size:9px; letter-spacing:0.15em; text-transform:uppercase; color:rgba(201,168,76,0.3); text-decoration:none; transition:color .2s; }
          .jwl-footer-link:hover  { color:#C9A84C; }
          @media(max-width:767px){
            .jwl-bridal-grid    { grid-template-columns:repeat(2,1fr)!important }
            .jwl-brands-grid    { grid-template-columns:1fr!important }
            .jwl-editorial      { grid-template-columns:1fr!important }
            .jwl-editorial-grid { grid-template-columns:1fr!important }
            .watch-row          { grid-template-columns:1fr!important }
          }
          @media(min-width:768px) and (max-width:1023px){
            .jwl-brands-grid    { grid-template-columns:repeat(2,1fr)!important }
            .jwl-editorial-grid { grid-template-columns:repeat(2,1fr)!important }
          }
        `}</style>

        <section className="home-featured jewellery-featured" id="featured">
          <div className="section-wrap">
            <div className="section-heading"><div><p className="eyebrow">For the Bride</p><h2>Featured</h2></div><a className="text-link" href="#trending">Explore the collection <span>↗</span></a></div>
            {searchTerm && matchingFeatured.length === 0 ? <p className="market-discovery-empty">No featured collection matches “{searchTerm}”.</p> : <div className="featured-grid">{matchingFeatured.map((item) => <FeaturedCollectionCard key={item.title} item={item} />)}</div>}
          </div>
        </section>

        <section className="home-trending jewellery-trending" id="trending">
          <div className="section-wrap">
            <div className="section-heading trending-heading"><div><p className="eyebrow">The Maisons &amp; Horological Excellence</p><h2>Trending</h2></div><div className="trending-controls" aria-label="Trending jewellery and watches controls"><button type="button" aria-label="Previous items" onClick={() => moveTrending(-1)}>←</button><button type="button" aria-label="Next items" onClick={() => moveTrending(1)}>→</button></div></div>
            {matchingTrending.length ? <div className="trending-rail" ref={trendingRailRef} tabIndex={0} aria-label="Trending jewellery maisons and timepieces">{matchingTrending.map((item) => <TrendingCollectionCard key={item.id} item={item} />)}</div> : <p className="market-discovery-empty">No jewellery or watch collection matches “{searchTerm}”.</p>}
            <div className="trending-scroll-hint" aria-hidden="true"><span /> Scroll to explore</div>
          </div>
        </section>

        <section className="home-trending jewellery-new-market" id="new-to-market">
          <div className="section-wrap">
            <div className="section-heading trending-heading"><div><p className="eyebrow">Recently introduced</p><h2>New to the Market</h2></div><div className="trending-controls" aria-label="New to the Market controls"><button type="button" aria-label="Previous new jewellery and watches" onClick={() => moveNewMarket(-1)}>←</button><button type="button" aria-label="Next new jewellery and watches" onClick={() => moveNewMarket(1)}>→</button></div></div>
            <div className="trending-rail" ref={newMarketRailRef} tabIndex={0} aria-label="New jewellery and timepieces">{NEW_TO_MARKET_COLLECTIONS.map((item) => <TrendingCollectionCard key={`new-${item.id}`} item={item} />)}</div>
            <div className="trending-scroll-hint" aria-hidden="true"><span /> Scroll to explore</div>
          </div>
        </section>

        <section className="real-estate-popular jewellery-popular" id="popular-searches">
          <div className="section-wrap">
            <div className="section-heading"><div><p className="eyebrow">Explore the maisons and collections</p><h2>Popular Searches</h2></div></div>
            {searchTerm && <div className="market-search-selection"><span>{matchingTrending.length || matchingFeatured.length ? `Showing results for ${searchTerm}` : `No listings match “${searchTerm}”`}</span><button type="button" onClick={() => setSearchTerm('')}>Clear search</button></div>}
            <div className="real-estate-search-group"><h3>Maisons, References &amp; Models</h3><div className="market-popular-searches">{popularSearchTerms.map((term) => <button key={term} type="button" className={searchTerm === term ? 'is-selected' : ''} onClick={() => applyPopularSearch(term)}>{term}</button>)}</div></div>
          </div>
        </section>

        {/* ══ EDITORIAL STORIES (API DATA) ════════════════════════ */}
        <section id="stories" className="jewellery-editorial-section" style={{ padding:'96px 0 80px', background:'#F7F4ED' }}>
          <div style={{ maxWidth:1400, margin:'0 auto', padding:'0 40px' }}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr auto', alignItems:'flex-end', marginBottom:52, borderBottom:'1px solid rgba(255,255,255,0.05)', paddingBottom:24 }}>
              <div>
                <p style={{ fontSize:15, letterSpacing:'0.38em', textTransform:'uppercase', color:'#4b4841', marginBottom:10 }}>Heritage &amp; Insight</p>
                <h2 style={{ fontFamily:'Georgia,serif', fontSize:'clamp(28px,4vw,52px)', fontWeight:300, color:'#171714', letterSpacing:'0.01em', margin:0 }}>Editorial Stories</h2>
              </div>
              <a href={`/news?category=${THIS_CAT_SLUG}`} className="jwl-section-btn">All Stories →</a>
            </div>

            {/* LOADING */}
            {editorialLoading && (
              <div style={{ display:'grid', gridTemplateColumns:'1.3fr 1fr', gap:20 }} className="jwl-editorial">
                <EditorialSkeleton big />
                <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
                  <EditorialSkeleton />
                  <EditorialSkeleton />
                </div>
              </div>
            )}

            {/* EMPTY */}
            {!editorialLoading && editorialPosts.length === 0 && (
              <div style={{ textAlign:'center', padding:'60px 0', color:'#3f3c36' }}>
                <p style={{ fontFamily:'Georgia,serif', fontSize:20, marginBottom:8, color:'rgba(40,39,34,0.4)' }}>No stories published yet.</p>
                <p style={{ fontSize:16, }}>Check back soon for {THIS_CATEGORY} editorial content.</p>
              </div>
            )}

            {/* ✅ FIXED: Saari posts dikhegi — koi limit nahi */}
            {!editorialLoading && editorialPosts.length > 0 && (
              <>
                {/* ── Row 1: 1 big featured + up to 2 side posts ── */}
                <div
                  style={{
                    display:'grid',
                    gridTemplateColumns:'1.3fr 1fr',
                    gap:20,
                    marginBottom: extraPosts.length > 0 ? 20 : 0
                  }}
                  className="jwl-editorial"
                >
                  {/* Big featured post */}
                  <EditorialCard post={firstPost} big />

                  {/* Side column: posts 2 & 3 */}
                  <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
                    {sidePosts.length > 0
                      ? sidePosts.map(p => <EditorialCard key={p._id} post={p} />)
                      : (
                        <div style={{ flex:1, background:'rgba(201,168,76,0.04)', border:'1px solid rgba(201,168,76,0.1)', display:'flex', alignItems:'center', justifyContent:'center', minHeight:200 }}>
                          <p style={{ fontSize:12, color:'rgba(201,168,76,0.3)', letterSpacing:'0.06em', textTransform:'uppercase' }}>More stories coming soon</p>
                        </div>
                      )
                    }
                  </div>
                </div>

                {/* ── Row 2+: all remaining posts in 3-column grid ── */}
                {/* FIX: slice(3) mein jo bhi hai sab dikhao — length check hataya */}
                {extraPosts.length > 0 && (
                  <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:20 }} className="jwl-editorial-grid">
                    {extraPosts.map(post => (
                      <EditorialCard key={post._id} post={post} />
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        {/* ══ CTA ═════════════════════════════════════════════════ */}
        <section style={{ position:'relative', padding:'120px 40px', background:'#F7F4ED', overflow:'hidden' }}>
          <div style={{ position:'absolute', top:'50%', left:'10%', transform:'translateY(-50%)', width:400, height:400, borderRadius:'50%', background:'radial-gradient(circle,rgba(201,168,76,0.06) 0%,transparent 70%)', pointerEvents:'none' }} />
          <div style={{ position:'absolute', top:'50%', right:'10%', transform:'translateY(-50%)', width:300, height:300, borderRadius:'50%', background:'radial-gradient(circle,rgba(31,92,82,0.12) 0%,transparent 70%)', pointerEvents:'none' }} />
          <div style={{ position:'relative', zIndex:2, maxWidth:720, margin:'0 auto', textAlign:'center' }}>
            <div style={{ display:'flex', justifyContent:'center', marginBottom:28 }}></div>
            <p style={{ fontSize:15, letterSpacing:'0.42em', textTransform:'uppercase', color:'rgba(201,168,76,0.5)', marginBottom:18 }}>Premium Partnership</p>
            <h2 style={{ fontFamily:'Georgia,serif', fontSize:'clamp(28px,4vw,52px)', fontWeight:300, color:'#fff', lineHeight:1.2, marginBottom:16, letterSpacing:'0.01em' }}>
              Connect with<br /><em style={{ color:'#C9A84C' }}>Premium Brands</em>
            </h2>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:16, marginBottom:24 }}>
              <div style={{ width:48, height:1, background:'rgba(201,168,76,0.3)' }} />
              <div style={{ width:5, height:5, borderRadius:'50%', background:'#C9A84C', opacity:0.6 }} />
              <div style={{ width:48, height:1, background:'rgba(201,168,76,0.3)' }} />
            </div>
            <p style={{ fontSize:14, color:'rgba(40,39,34,0.4)', lineHeight:1.8, marginBottom:40, fontWeight:300 }}>
              We connect discerning collectors, bridal couples, and gifting connoisseurs with the world&apos;s most prestigious jewellery and watch maisons.
            </p>
            <div style={{ display:'flex', gap:16, justifyContent:'center', flexWrap:'wrap' }}>
              <Link href="/contact" className="jwl-cta-primary">Get in Touch</Link>
              <Link href="/jewellery" className="jwl-cta-secondary">Browse Collections</Link>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}
