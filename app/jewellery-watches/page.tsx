'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';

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

function SMLogo({ size = 36, gold = '#C9A84C' }: { size?: number; gold?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <path d="M42 68C42 68 36 58 34 48C32 38 36 28 40 22C44 16 50 14 52 18C54 22 50 28 46 32C42 36 40 40 42 46C44 52 50 56 48 62C46 68 42 68 42 68Z" fill={gold} opacity="0.9"/>
      <path d="M44 30C50 24 60 18 64 20C68 22 64 32 56 36C50 39 44 38 44 38" stroke={gold} strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      <path d="M42 36C48 26 58 16 66 16C70 16 70 26 62 32C56 37 44 38 44 38" stroke={gold} strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.6"/>
      <ellipse cx="30" cy="46" rx="5" ry="2.5" fill={gold} transform="rotate(-30 30 46)" opacity="0.8"/>
      <ellipse cx="26" cy="52" rx="5" ry="2.5" fill={gold} transform="rotate(-20 26 52)" opacity="0.7"/>
      <ellipse cx="28" cy="40" rx="4.5" ry="2" fill={gold} transform="rotate(-45 28 40)" opacity="0.7"/>
      <circle cx="52" cy="12" r="1.5" fill={gold}/>
      <circle cx="56" cy="10" r="1.2" fill={gold} opacity="0.8"/>
    </svg>
  );
}

function BridalCard({ item }: { item: typeof BRIDAL_COLLECTIONS[0] }) {
  const [hov, setHov] = useState(false);
  return (
    <div id={`bridal-${item.title.toLowerCase().replace(/[^a-z0-9]+/g,'-')}`} style={{ position:'relative', overflow:'hidden', cursor:'default' }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
    >
      <div style={{ position:'relative', paddingBottom:'130%', background:'#111' }}>
        <Image src={item.img} alt={item.title} fill
          style={{ objectFit:'cover', transition:'transform .8s ease', transform: hov ? 'scale(1.07)' : 'scale(1)' }}
          sizes="25vw"
          onError={e => { (e.target as HTMLImageElement).style.display='none'; }}
        />
        <div style={{ position:'absolute', inset:0, background: hov ? 'linear-gradient(to top,rgba(0,0,0,0.75) 0%,rgba(0,0,0,0.1) 60%)' : 'linear-gradient(to top,rgba(0,0,0,0.6) 0%,transparent 55%)', transition:'background .5s' }} />
        <div style={{ position:'absolute', bottom:0, left:0, right:0, padding:'24px 22px' }}>
          <div style={{ width: hov ? 32 : 0, height:1, background:'#C9A84C', marginBottom:10, transition:'width .4s ease' }} />
          <h3 style={{ fontFamily:'Georgia,serif', fontSize:20, fontWeight:400, color:'#fff', margin:0, letterSpacing:'0.02em', transform: hov ? 'translateY(-3px)' : 'translateY(0)', transition:'transform .35s' }}>{item.title}</h3>
          <p style={{ fontSize:14, color:'rgba(40,39,34,0.6)', margin:'6px 0 0', letterSpacing:'0.06em', fontWeight:300 }}>{item.sub}</p>
        </div>
      </div>
    </div>
  );
}

function BrandCard({ brand }: { brand: Brand }) {
  const [hov, setHov] = useState(false);
  return (
    <div id={`brand-${brand.slug}`}
      style={{ display:'block', background: hov ? '#111' : '#0D0D0D', border: hov ? '1px solid rgba(201,168,76,0.35)' : '1px solid rgba(255,255,255,0.06)', transition:'all .3s', overflow:'hidden', cursor:'default' }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
    >
      <div style={{ position:'relative', paddingBottom:'65%', background:'#1a1a1a', overflow:'hidden' }}>
        <Image src={brand.img} alt={brand.name} fill
          style={{ objectFit:'cover', transition:'transform .7s', transform: hov ? 'scale(1.05)' : 'scale(1)', filter: hov ? 'brightness(1)' : 'brightness(0.85)' }}
          sizes="33vw"
          onError={e => { (e.target as HTMLImageElement).style.display='none'; }}
        />
      </div>
      <div style={{ padding:'20px 22px 22px' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:8 }}>
          <h3 style={{ fontFamily:'Georgia,serif', fontSize:18, fontWeight:400, color:'#fff', margin:0, letterSpacing:'0.01em' }}>{brand.name}</h3>
          <span style={{ fontSize:15, color:'rgba(201,168,76,0.5)', letterSpacing:'0.12em', textTransform:'uppercase', marginTop:3 }}>{brand.origin}</span>
        </div>
        <div style={{ width:24, height:1, background:'#C9A84C', marginBottom:10, opacity:0.6 }} />
        <p style={{ fontSize:12, color:'rgba(40,39,34,0.4)', margin:0, fontWeight:300, letterSpacing:'0.03em' }}>{brand.specialty}</p>
      </div>
    </div>
  );
}

function WatchCard({ watch, idx }: { watch: WatchSpotlight; idx: number }) {
  const [hov, setHov] = useState(false);
  const isEven = idx % 2 === 0;
  return (
    <div id={`watch-${watch.slug}`}
      style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:0, background:'#0A0A0A', borderWidth:1, borderStyle:'solid', borderColor:hov ? 'rgba(201,168,76,0.2)' : 'rgba(255,255,255,0.05)', overflow:'hidden', transition:'border-color .3s' }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      className="watch-row"
    >
      <div style={{ order: isEven ? 0 : 1, position:'relative', minHeight:320, background:'#111', overflow:'hidden' }}>
        <Image src={watch.img} alt={watch.name} fill
          style={{ objectFit:'cover', transition:'transform .8s', transform: hov ? 'scale(1.04)' : 'scale(1)' }}
          sizes="50vw"
          onError={e => { (e.target as HTMLImageElement).style.display='none'; }}
        />
        <div style={{ position:'absolute', inset:0, background: isEven ? 'linear-gradient(to right,transparent 60%,rgba(10,10,10,0.8))' : 'linear-gradient(to left,transparent 60%,rgba(10,10,10,0.8))' }} />
      </div>
      <div style={{ order: isEven ? 1 : 0, padding:'48px 44px', display:'flex', flexDirection:'column', justifyContent:'center' }}>
        <p style={{ fontSize:15, letterSpacing:'0.3em', textTransform:'uppercase', color:'rgba(201,168,76,0.55)', marginBottom:12 }}>{watch.brand}</p>
        <h3 style={{ fontFamily:'Georgia,serif', fontSize:'clamp(22px,3vw,34px)', fontWeight:300, color:'#fff', lineHeight:1.2, marginBottom:16, letterSpacing:'0.01em' }}>{watch.name}</h3>
        <div style={{ width: hov ? 48 : 28, height:1, background:'#C9A84C', marginBottom:18, transition:'width .4s ease' }} />
        <p style={{ fontSize:16, color:'rgba(40,39,34,0.5)', lineHeight:1.8, marginBottom:24, fontWeight:300 }}>{watch.desc}</p>
        <div>
          <p style={{ fontSize:8, letterSpacing:'0.16em', textTransform:'uppercase', color:'rgba(201,168,76,0.4)', marginBottom:4 }}>Starting from</p>
          <span style={{ fontFamily:'Georgia,serif', fontSize:18, color:'#C9A84C', letterSpacing:'0.04em' }}>{watch.price}</span>
        </div>
      </div>
    </div>
  );
}

function EditorialCard({ post, big = false }: { post: Post; big?: boolean }) {
  const [hov, setHov] = useState(false);
  const imgSrc = getImg(post.coverImage, post.category);
  const postUrl = `/${THIS_CAT_SLUG}/${post.slug}`;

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
      <div style={{ padding: big ? '26px 28px 30px' : '18px 20px 22px' }}>
        <div style={{ width: hov ? 40 : 20, height:1, background:'#C9A84C', marginBottom:14, transition:'width .35s ease' }} />
        <h3 style={{ fontFamily:'Georgia,serif', fontWeight:400, fontSize: big ? 22 : 17, lineHeight:1.4, color: hov ? '#8B6914' : '#1A1A1A', marginBottom:10, transition:'color .25s', letterSpacing:'0.01em', display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden' }}>
          {post.title}
        </h3>
        <p style={{ fontSize:16, color:'#6B6560', lineHeight:1.75, marginBottom:16, fontWeight:300, display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden' }}>
          {post.excerpt}
        </p>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', borderTop:'1px solid rgba(201,168,76,0.1)', paddingTop:12 }}>
          <span style={{ fontSize:15, letterSpacing:'0.14em', textTransform:'uppercase', color:'#C9A84C', fontWeight:500 }}>{post.author}</span>
          <span style={{ fontSize:15, color:'rgba(107,101,88,0.45)' }}>{formatDate(post.createdAt)} · {post.readTime} min</span>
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

  useEffect(() => {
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
            <p style={{ fontFamily:'Georgia,serif', fontSize:'clamp(16px,2vw,22px)', color:'rgba(40,39,34,0.65)', fontWeight:300, fontStyle:'italic', letterSpacing:'0.04em', marginBottom:36 }}>
              Timeless assets. Enduring style.
            </p>
            <nav aria-label="Jewellery and watches sections" style={{ display:'flex', gap:10, flexWrap:'wrap' }}>
              {[['Featured','#featured'],['Trending','#trending'],['New to the Market','#new-to-market'],['Popular Searches','#popular-searches']].map(([label,href]) => <a key={label} href={href} className="jwl-cta-secondary">{label}</a>)}
            </nav>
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

        {/* ══ INTRO STRIP ═════════════════════════════════════════ */}
        <div style={{ background:'#F7F4ED', borderTop:'1px solid rgba(201,168,76,0.12)', borderBottom:'1px solid rgba(201,168,76,0.12)' }}>
          <nav aria-label="Browse jewellery and watches" style={{ maxWidth:1400, margin:'0 auto', padding:'22px 40px', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:16 }}>
            {[['Featured','#featured'],['Trending','#trending'],['New to the Market','#new-to-market'],['Popular Searches','#popular-searches']].map(([label,href]) => <a key={label} href={href} style={{ color:'#5e574a', textDecoration:'none', fontSize:10, letterSpacing:'.16em', textTransform:'uppercase' }}>{label}</a>)}
          </nav>
        </div>

        {/* ══ BRIDAL JEWELLERY ════════════════════════════════════ */}
        <section id="featured" style={{ padding:'96px 0 80px', scrollMarginTop:90 }}>
          <div style={{ maxWidth:1400, margin:'0 auto', padding:'0 40px' }}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr auto', alignItems:'flex-end', marginBottom:48, borderBottom:'1px solid rgba(255,255,255,0.06)', paddingBottom:24 }}>
              <div>
                <p style={{ fontSize:15, letterSpacing:'0.38em', textTransform:'uppercase', color:'rgba(201,168,76,0.5)', marginBottom:10 }}>For the Bride</p>
                <h2 style={{ fontFamily:'Georgia,serif', fontSize:'clamp(28px,4vw,52px)', fontWeight:300, color:'#fff', letterSpacing:'0.01em', margin:0 }}>Featured · Bridal Jewellery</h2>
              </div>
              <a href="#brands" className="jwl-section-btn">View All →</a>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:3 }} className="jwl-bridal-grid">
              {BRIDAL_COLLECTIONS.map(item => <BridalCard key={item.title} item={item} />)}
            </div>
          </div>
        </section>

        {/* ══ FINE JEWELLERY BRANDS ═══════════════════════════════ */}
        <section id="trending" style={{ padding:'80px 0', background:'#F7F4ED', scrollMarginTop:90 }}>
          <div style={{ maxWidth:1400, margin:'0 auto', padding:'0 40px' }}>
            <span id="brands" />
            <div style={{ display:'grid', gridTemplateColumns:'1fr auto', alignItems:'flex-end', marginBottom:48, borderBottom:'1px solid rgba(255,255,255,0.05)', paddingBottom:24 }}>
              <div>
                <p style={{ fontSize:15, letterSpacing:'0.38em', textTransform:'uppercase', color:'rgba(201,168,76,0.5)', marginBottom:10 }}>The Maisons</p>
                <h2 style={{ fontFamily:'Georgia,serif', fontSize:'clamp(28px,4vw,52px)', fontWeight:300, color:'#fff', letterSpacing:'0.01em', margin:0 }}>Trending · Fine Jewellery Brands</h2>
              </div>
              <a href="#watches" className="jwl-section-btn">All Brands →</a>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:16 }} className="jwl-brands-grid">
              {FINE_BRANDS.map(b => <BrandCard key={b.slug} brand={b} />)}
            </div>
            <div id="watches" style={{ marginTop:72, scrollMarginTop:90 }}>
              <div style={{ marginBottom:32, borderBottom:'1px solid rgba(255,255,255,0.06)', paddingBottom:20 }}>
                <p style={{ fontSize:13, letterSpacing:'0.32em', textTransform:'uppercase', color:'rgba(201,168,76,0.5)', marginBottom:10 }}>Horological Excellence</p>
                <h3 style={{ fontFamily:'Georgia,serif', fontSize:'clamp(25px,3.5vw,42px)', fontWeight:300, color:'#fff', margin:0 }}>Trending Timepieces</h3>
              </div>
              <div style={{ display:'flex', flexDirection:'column', gap:3 }}>
                {WATCH_SPOTLIGHTS.map((w, i) => <WatchCard key={w.slug} watch={w} idx={i} />)}
              </div>
            </div>
          </div>
        </section>

        <section id="new-to-market" style={{ padding:'76px 24px', background:'#fffefa', borderTop:'1px solid rgba(54,49,39,.1)', borderBottom:'1px solid rgba(54,49,39,.1)', scrollMarginTop:90 }}>
          <div style={{ maxWidth:1200, margin:'0 auto', textAlign:'center' }}>
            <p style={{ fontSize:11, letterSpacing:'.34em', textTransform:'uppercase', color:'#8a7041', marginBottom:10 }}>Recently introduced</p>
            <h2 style={{ fontFamily:'Georgia,serif', fontSize:'clamp(28px,4vw,48px)', fontWeight:300, color:'#282722', margin:'0 0 14px' }}>New to the Market</h2>
            <p style={{ maxWidth:560, margin:'0 auto', color:'#77736a', fontSize:13, lineHeight:1.8 }}>Newly available jewellery and timepiece listings have not been supplied yet. This section will feature them when confirmed inventory is ready.</p>
          </div>
        </section>

        <section id="popular-searches" style={{ padding:'72px 24px', background:'#F7F4ED', scrollMarginTop:90 }}>
          <div style={{ maxWidth:1200, margin:'0 auto' }}>
            <p style={{ fontSize:11, letterSpacing:'.34em', textTransform:'uppercase', color:'#8a7041', marginBottom:10 }}>Explore the maisons and collections</p>
            <h2 style={{ fontFamily:'Georgia,serif', fontSize:'clamp(28px,4vw,48px)', fontWeight:300, color:'#282722', margin:'0 0 26px' }}>Popular Searches</h2>
            <div style={{ display:'flex', flexWrap:'wrap', gap:10 }}>
              {FINE_BRANDS.map(brand => <a key={brand.slug} href={`#brand-${brand.slug}`} style={{ padding:'11px 16px', color:'#37342d', background:'#fffefa', border:'1px solid rgba(54,49,39,.16)', textDecoration:'none', fontSize:11 }}>{brand.name}</a>)}
              {WATCH_SPOTLIGHTS.map(watch => <a key={watch.slug} href={`#watch-${watch.slug}`} style={{ padding:'11px 16px', color:'#37342d', background:'#fffefa', border:'1px solid rgba(54,49,39,.16)', textDecoration:'none', fontSize:11 }}>{watch.brand} · {watch.name}</a>)}
            </div>
          </div>
        </section>

        {/* ══ EDITORIAL STORIES (API DATA) ════════════════════════ */}
        <section id="stories" style={{ padding:'96px 0 80px', background:'#F7F4ED' }}>
          <div style={{ maxWidth:1400, margin:'0 auto', padding:'0 40px' }}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr auto', alignItems:'flex-end', marginBottom:52, borderBottom:'1px solid rgba(255,255,255,0.05)', paddingBottom:24 }}>
              <div>
                <p style={{ fontSize:15, letterSpacing:'0.38em', textTransform:'uppercase', color:'rgba(201,168,76,0.5)', marginBottom:10 }}>Heritage &amp; Insight</p>
                <h2 style={{ fontFamily:'Georgia,serif', fontSize:'clamp(28px,4vw,52px)', fontWeight:300, color:'#fff', letterSpacing:'0.01em', margin:0 }}>Editorial Stories</h2>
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
              <div style={{ textAlign:'center', padding:'60px 0', color:'rgba(201,168,76,0.35)' }}>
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

        {/* ══ FOOTER STRIP ════════════════════════════════════════ */}
        {/* <div style={{ background:'#F7F4ED', borderTop:'1px solid rgba(201,168,76,0.1)', padding:'28px 40px', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:12 }}>
          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            <SMLogo size={24} />
            <span style={{ fontFamily:'Georgia,serif', fontSize:16, color:'rgba(201,168,76,0.4)', letterSpacing:'0.15em' }}>Indian Luxury House · Jewellery &amp; Watches</span>
          </div>
          <div style={{ display:'flex', gap:24 }}>
            {['Bridal','Fine Brands','Watch Spotlights','Stories'].map(l => (
              <a key={l} href={`#${l.toLowerCase().replace(' ','-')}`} className="jwl-footer-link">{l}</a>
            ))}
          </div>
          <a href="/" className="jwl-footer-link">← Back to Indian
Luxury House </a>
        </div> */}

      </main>
    </>
  );
}
