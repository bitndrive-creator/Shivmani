'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { JEWELLERY_MAISONS, JEWELLERY_REFERENCE_FILTERS, WATCH_POPULAR_BRANDS, WATCH_POPULAR_MODELS } from '../../data/marketplace-navigation';
import { EDITORIAL_JEWELLERY, FEATURED_JEWELLERY, NEW_TO_MARKET_JEWELLERY, TRENDING_JEWELLERY, type FeaturedJewelleryItem, type JewellerySelection } from '../../data/jewellery-catalog';

type TrendingCollection = JewellerySelection & { id: string; searchText: string };
const BRIDAL_COLLECTIONS = FEATURED_JEWELLERY;
const TRENDING_COLLECTIONS: TrendingCollection[] = TRENDING_JEWELLERY.map((item) => ({ ...item, id: item.slug, searchText: `${item.title} ${item.subtitle} ${item.specs}` }));
const NEW_TO_MARKET_COLLECTIONS = NEW_TO_MARKET_JEWELLERY.map((item) => ({ ...item, id: item.slug, searchText: `${item.title} ${item.subtitle} ${item.specs}` }));

function FeaturedCollectionCard({ item }: { item: FeaturedJewelleryItem }) {
  return <Link className="featured-card jewellery-featured-card" href={`/jewellery-watches/selection/${item.slug}`}>
    <div className="featured-image"><Image src={item.img} alt={item.title} fill sizes="(max-width: 700px) 90vw, 25vw" style={{ objectFit:'cover' }} /></div>
    <div className="featured-copy"><p className="featured-price">{item.price}</p><h3>{item.title}</h3><p className="featured-location jewellery-featured-specs">{item.specs}</p><span className="featured-view">View details <span aria-hidden="true">↗</span></span></div>
  </Link>;
}

function TrendingCollectionCard({ item }: { item: TrendingCollection }) {
  const [saved, setSaved] = useState(false);
  return <article className="trending-listing-card jewellery-listing-card" id={item.id}>
    <div className="trending-listing-image"><Image src={item.image} alt={item.title} fill sizes="(max-width: 700px) 82vw, 20vw" style={{ objectFit:item.imageFit ?? 'cover', background:'#181715' }} onError={(event) => { event.currentTarget.style.opacity = '0'; }} />
      <span className="trending-category-tag">{item.category}</span>
      <button className={`trending-favourite${saved ? ' is-saved' : ''}`} type="button" aria-label={saved ? `Remove ${item.title} from saved items` : `Save ${item.title}`} aria-pressed={saved} onClick={() => setSaved((value) => !value)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" /></svg></button>
    </div>
    <div className="trending-listing-copy">{item.price && <strong className="trending-demo-price">{item.price}</strong>}<h3>{item.title}</h3><p className="trending-listing-location jewellery-listing-subtitle">{item.subtitle}</p><Link className="trending-details-link" href={`/jewellery-watches/selection/${item.slug}`}>View details <span aria-hidden="true">↗</span></Link></div>
  </article>;
}

function EditorialListingCard({ item }: { item: JewellerySelection }) {
  return <Link className="jewellery-editorial-card" href={`/jewellery-watches/selection/${item.slug}`}>
    <div className="jewellery-editorial-image">
      <Image src={item.image} alt={item.title} fill sizes="(max-width: 700px) 92vw, (max-width: 1100px) 45vw, 42vw" style={{ objectFit:'cover' }} />
      <span className="jewellery-editorial-category">{item.category}</span>
    </div>
    <div className="jewellery-editorial-copy">
      <p className="jewellery-editorial-price">{item.price}</p>
      <h3>{item.title}</h3>
      <p className="jewellery-editorial-specs">{item.specs}</p>
      <span className="jewellery-editorial-view">View details <span aria-hidden="true">↗</span></span>
    </div>
  </Link>;
}

export default function JewelleryWatchesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const trendingRailRef = useRef<HTMLDivElement>(null);
  const newMarketRailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSearchTerm(new URLSearchParams(window.location.search).get('search') ?? '');
  }, []);

  const matchingFeatured = BRIDAL_COLLECTIONS.filter((item) => !searchTerm || `${item.title} ${item.specs}`.toLocaleLowerCase().includes(searchTerm.toLocaleLowerCase()));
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

  return (
    <>
      <main style={{ background:'#F7F4ED', color:'#fff', fontFamily:'system-ui,sans-serif' }}>

        {/* ══ HERO ════════════════════════════════════════════════ */}
        <section style={{ position:'relative', height:'100vh', minHeight:700, maxHeight:960, overflow:'hidden', background:'#F7F4ED' }}>
          <Image src="/images/pvt-jwell.jpeg" alt="Emerald necklace from the Indian Luxury House collection" fill priority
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
          .jewellery-featured-specs { display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:3; overflow:hidden; min-height:55px; }
          .editorial-jewellery-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:24px; }
          .jewellery-editorial-card { display:block; min-width:0; height:100%; color:#171714; text-decoration:none; background:#FAFAF8; border:1px solid rgba(0,0,0,.07); }
          .jewellery-editorial-image { position:relative; aspect-ratio:1.62; overflow:hidden; background:#e9e6df; }
          .jewellery-editorial-image img { transition:transform .6s cubic-bezier(.2,.7,.2,1); }
          .jewellery-editorial-card:hover .jewellery-editorial-image img { transform:scale(1.035); }
          .jewellery-editorial-category { position:absolute; top:16px; left:16px; padding:7px 11px; color:#C9A84C; background:rgba(10,10,10,.85); border:1px solid rgba(201,168,76,.25); font-size:9px; letter-spacing:.18em; text-transform:uppercase; }
          .jewellery-editorial-copy { padding:22px 24px 24px; }
          .jewellery-editorial-price { margin:0 0 8px; color:#282722; font-size:15px; letter-spacing:.04em; }
          .jewellery-editorial-copy h3 { margin:0 0 10px; color:#171714; font:400 clamp(21px,2vw,27px)/1.2 Georgia,serif; }
          .jewellery-editorial-specs { margin:0 0 18px; color:#6B6560; font-size:14px; line-height:1.65; display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:3; overflow:hidden; min-height:69px; }
          .jewellery-editorial-view { display:inline-flex; align-items:center; gap:10px; padding-bottom:5px; border-bottom:1px solid #C9A84C; color:#5a564e; font-size:10px; letter-spacing:.16em; text-transform:uppercase; }
          .jewellery-editorial-view span { transition:transform .2s ease; }
          .jewellery-editorial-card:hover .jewellery-editorial-view span { transform:translate(2px,-2px); }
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
            .editorial-jewellery-grid { grid-template-columns:1fr!important; gap:18px; }
            .watch-row          { grid-template-columns:1fr!important }
          }
          @media(min-width:768px) and (max-width:1023px){
            .jwl-brands-grid    { grid-template-columns:repeat(2,1fr)!important }
            .jwl-editorial-grid { grid-template-columns:repeat(2,1fr)!important }
            .editorial-jewellery-grid { grid-template-columns:repeat(2,minmax(0,1fr)); gap:18px; }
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

        {/* ══ EDITORIAL STORIES ═══════════════════════════════════ */}
        <section id="stories" className="jewellery-editorial-section" style={{ padding:'96px 0 80px', background:'#F7F4ED' }}>
          <div style={{ maxWidth:1400, margin:'0 auto', padding:'0 40px' }}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr auto', alignItems:'flex-end', marginBottom:52, borderBottom:'1px solid rgba(255,255,255,0.05)', paddingBottom:24 }}>
              <div>
                <p style={{ fontSize:15, letterSpacing:'0.38em', textTransform:'uppercase', color:'#4b4841', marginBottom:10 }}>Selected Pieces</p>
                <h2 style={{ fontFamily:'Georgia,serif', fontSize:'clamp(28px,4vw,52px)', fontWeight:300, color:'#171714', letterSpacing:'0.01em', margin:0 }}>Editorial Stories</h2>
              </div>
              <a href="#featured" className="jwl-section-btn">Explore collection →</a>
            </div>
            <div className="editorial-jewellery-grid">
              {EDITORIAL_JEWELLERY.map((item) => <EditorialListingCard key={item.slug} item={item} />)}
            </div>
          </div>
        </section>

      </main>
    </>
  );
}
