'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const FILTERS = ['All', 'Real Estate', 'Automobiles', 'Jewellery & Watches', 'Weddings', 'Curated Partners'];

// ── API POST TYPE ──────────────────────────────────────────────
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
}

// Category ke hisab se accent colors
const CAT_COLORS: Record<string, string> = {
  'Real Estate':         '#1B4D45',
  'Automobiles':         '#8B6914',
  'Jewellery & Watches': '#2C4A7C',
  'Weddings':            '#7C2C5A',
  'Curated Partners':    '#3D3D3D',
};

// Category ke hisab se slug (URL mein use hoga)
const CAT_SLUG: Record<string, string> = {
  'Real Estate':         'real-estate',
  'Automobiles':         'automobiles',
  'Jewellery & Watches': 'jewellery-watches',
  'Weddings':            'weddings',
  'Curated Partners':    'curated-partners',
};

function formatDate(iso: string) {
  try { return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); }
  catch { return iso; }
}

// ── ARTICLE CARD ───────────────────────────────────────────────
function ArticleCard({ article, big = false }: { article: Post; big?: boolean }) {
  const [hov, setHov] = useState(false);
  const accent = CAT_COLORS[article.category] ?? '#1B4D45';
  const catSlug = CAT_SLUG[article.category] ?? 'news';
  const postUrl = `/${catSlug}/${article.slug}`;
  const isTargetEditorial = article.category === 'Real Estate' || article.category === 'Automobiles' || article.category === 'Bikes & Cars';
  const showAuthor = !(isTargetEditorial && /manish\s+tharwani/i.test(article.author?.trim() ?? ''));

  return (
    <a
      href={postUrl}
      style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', height: '100%' }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <div style={{
        background: hov ? '#F1EDE4' : '#FFFEFA',
        border: '1px solid',
        borderColor: hov ? 'transparent' : '#ececec',
        padding: big ? '40px 36px' : '32px 28px',
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.3s',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        height: '100%',
      }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: hov ? 'linear-gradient(90deg,#1B4D45,#C9A84C)' : accent, transition: 'background 0.3s' }} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <span style={{ fontSize: 16, letterSpacing: '0.35em', textTransform: 'uppercase', color: hov ? 'rgba(201,168,76,0.7)' : accent, fontFamily: 'sans-serif', fontWeight: 500 }}>{article.category}</span>
          <span style={{ fontSize: 15, color: hov ? 'rgba(255,255,255,0.25)' : '#bbb', fontFamily: 'sans-serif' }}>{formatDate(article.createdAt)}</span>
        </div>
        <h3 style={{ fontFamily: 'Georgia, serif', fontSize: big ? 'clamp(20px,2.5vw,28px)' : 18, fontWeight: 400, color: hov ? '#ffffff' : '#0a0a0a', marginBottom: 12, lineHeight: 1.4, transition: 'color 0.3s' }}>{article.title}</h3>
        <div style={{ width: hov ? 36 : 24, height: 1, background: '#C9A84C', marginBottom: 14, transition: 'width 0.3s' }} />
        <p style={{ fontSize: 14, lineHeight: 1.85, fontWeight: 300, fontFamily: 'sans-serif', color: hov ? 'rgba(255,255,255,0.45)' : '#666', marginBottom: 20, flex: 1 }}>{article.excerpt}</p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {showAuthor && <span style={{ fontSize: 14, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#C9A84C', fontFamily: 'sans-serif', fontWeight: 500 }}>{article.author}</span>}
          <span style={{ fontSize: 14, color: hov ? 'rgba(255,255,255,0.25)' : '#bbb', fontFamily: 'sans-serif' }}>{article.readTime} min read</span>
        </div>
      </div>
    </a>
  );
}

// ── SKELETON CARD ──────────────────────────────────────────────
function SkeletonCard({ big = false }: { big?: boolean }) {
  return (
    <div style={{ background: '#f8f8f8', border: '1px solid #ececec', padding: big ? '40px 36px' : '32px 28px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: '#e0e0e0' }} />
      <div style={{ height: 10, width: '30%', background: 'linear-gradient(90deg,#ececec 25%,#e0e0e0 50%,#ececec 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite', borderRadius: 2, marginBottom: 16 }} />
      <div style={{ height: big ? 28 : 20, width: '85%', background: 'linear-gradient(90deg,#ececec 25%,#e0e0e0 50%,#ececec 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite', borderRadius: 2, marginBottom: 8 }} />
      <div style={{ height: big ? 28 : 20, width: '65%', background: 'linear-gradient(90deg,#ececec 25%,#e0e0e0 50%,#ececec 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite', borderRadius: 2, marginBottom: 14 }} />
      <div style={{ height: 1, width: 24, background: '#C9A84C', marginBottom: 14 }} />
      <div style={{ height: 12, width: '90%', background: 'linear-gradient(90deg,#ececec 25%,#e0e0e0 50%,#ececec 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite', borderRadius: 2, marginBottom: 8 }} />
      <div style={{ height: 12, width: '75%', background: 'linear-gradient(90deg,#ececec 25%,#e0e0e0 50%,#ececec 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite', borderRadius: 2 }} />
    </div>
  );
}

// ── NEWS PAGE ──────────────────────────────────────────────────
export default function NewsPage() {
  const [active, setActive] = useState('All');
  const [email, setEmail] = useState('');
  const [subbed, setSubbed] = useState(false);

  // API state
  const [allPosts, setAllPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('category') === 'real-estate') {
      setActive('Real Estate');
    }
  }, []);

  // API se saare published posts fetch karo
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch('https://api.indianluxuryhouse.com/api/editorials');
        if (!res.ok) return;
        const data: Post[] = await res.json();
        // Sirf published posts
        setAllPosts(data.filter(p => p.isPublished));
      } catch (err) {
        console.error('News fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  // Active filter ke hisab se filter karo
  const filtered = active === 'All'
    ? allPosts
    : allPosts.filter(p => p.category === active);

  return (
    <>
      <main style={{ background: '#ffffff', minHeight: '100vh', paddingTop: 72 }}>

        {/* ══ HERO ══════════════════════════════════════════════ */}
        <section style={{
          position: 'relative',
          backgroundImage: 'url(/images/news.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          padding: '100px 32px 90px',
          overflow: 'hidden',
          textAlign: 'center',
        }}>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(10,10,10,0.72)' }} />
          <div style={{ position: 'absolute', inset: 0, opacity: 0.03, backgroundImage: 'repeating-linear-gradient(0deg,#C9A84C 0,#C9A84C 1px,transparent 0,transparent 60px),repeating-linear-gradient(90deg,#C9A84C 0,#C9A84C 1px,transparent 0,transparent 60px)' }} />
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg,transparent,#C9A84C,transparent)' }} />
          <div style={{ position: 'relative', zIndex: 10, maxWidth: 720, margin: '0 auto' }}>
            <p style={{ fontSize: 20, letterSpacing: '0.5em', textTransform: 'uppercase', color: '#C9A84C', marginBottom: 24, fontFamily: 'sans-serif' }}>Editorial</p>
            <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(38px,6vw,76px)', fontWeight: 300, color: '#282722', lineHeight: 1.1, letterSpacing: '0.02em', marginBottom: 28 }}>
              Luxury News <em style={{ color: '#C9A84C' }}>&amp; Insights</em>
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginBottom: 24 }}>
              <div style={{ width: 64, height: 1, background: 'rgba(201,168,76,0.35)' }} />
              <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#1B4D45' }} />
              <div style={{ width: 64, height: 1, background: 'rgba(201,168,76,0.35)' }} />
            </div>
            <p style={{ fontSize: 16, color: 'rgba(40,39,34,0.4)', fontWeight: 300, fontFamily: 'sans-serif' }}>Intelligence, trends, and stories from the world of Indian luxury.</p>
          </div>
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg,transparent,rgba(201,168,76,0.3),transparent)' }} />
        </section>

        {/* ══ FILTERS ════════════════════════════════════════════ */}
        <div style={{ background: '#F7F4ED', borderBottom: '1px solid rgba(201,168,76,0.1)', position: 'sticky', top: 72, zIndex: 50 }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px', display: 'flex', overflowX: 'auto' }}>
            {FILTERS.map((f, i) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  padding: '18px 22px', fontSize: 15, letterSpacing: '0.2em',
                  textTransform: 'uppercase', fontFamily: 'sans-serif', fontWeight: 500,
                  color: active === f ? '#C9A84C' : 'rgba(255,255,255,0.3)',
                  borderBottom: active === f ? '2px solid #C9A84C' : '2px solid transparent',
                  borderRight: i < FILTERS.length - 1 ? '1px solid rgba(201,168,76,0.08)' : 'none',
                  transition: 'all 0.2s', whiteSpace: 'nowrap',
                }}
                onMouseEnter={e => { if (active !== f) e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; }}
                onMouseLeave={e => { if (active !== f) e.currentTarget.style.color = 'rgba(255,255,255,0.3)'; }}
              >{f}</button>
            ))}
          </div>
        </div>

        {/* ══ ARTICLES ═══════════════════════════════════════════ */}
        <section style={{ maxWidth: 1200, margin: '0 auto', padding: '64px 32px 80px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 40 }}>
            <p style={{ fontSize: 15, color: '#aaa', fontFamily: 'sans-serif' }}>
              {loading
                ? <span style={{ color: 'rgba(201,168,76,0.5)' }}>Loading…</span>
                : <><span style={{ color: '#C9A84C', fontWeight: 600 }}>{filtered.length}</span> {filtered.length === 1 ? 'story' : 'stories'}</>
              }
            </p>
            <div style={{ width: 40, height: 1, background: 'rgba(201,168,76,0.3)' }} />
          </div>

          {/* ── Loading skeletons ── */}
          {loading && (
            <>
              <div style={{ marginBottom: 24 }}>
                <SkeletonCard big />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }} className="news-grid">
                {[1, 2, 3].map(i => <SkeletonCard key={i} />)}
              </div>
            </>
          )}

          {/* ── No posts ── */}
          {!loading && filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '80px 0' }}>
              <p style={{ fontFamily: 'Georgia, serif', fontSize: 22, color: '#0a0a0a', marginBottom: 10 }}>No stories found.</p>
              <p style={{ fontSize: 15, color: '#aaa', fontFamily: 'sans-serif' }}>
                {active === 'All'
                  ? 'Check back soon for new editorial content.'
                  : `No published stories in "${active}" yet. Check back soon.`
                }
              </p>
            </div>
          )}

          {/* ── Posts grid: big featured + rest in 3-col ── */}
          {!loading && filtered.length > 0 && (
            <>
              {/* Featured top card (only on All view or single category) */}
              <div style={{ marginBottom: 24 }}>
                <ArticleCard article={filtered[0]} big />
              </div>

              {filtered.length > 1 && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }} className="news-grid">
                  {filtered.slice(1).map(a => <ArticleCard key={a._id} article={a} />)}
                </div>
              )}
            </>
          )}
        </section>

        {/* ══ NEWSLETTER CTA ════════════════════════════════════ */}
        <section style={{ background: '#F7F4ED', padding: '80px 32px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg,transparent,#C9A84C,transparent)' }} />
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 2, background: '#1B4D45' }} />
          <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 2, background: '#1B4D45' }} />
          <div style={{ maxWidth: 520, margin: '0 auto' }}>
            <p style={{ fontSize: 15, letterSpacing: '0.5em', textTransform: 'uppercase', color: '#C9A84C', marginBottom: 20, fontFamily: 'sans-serif' }}>Weekly Intelligence</p>
            <h2 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(26px,4vw,44px)', fontWeight: 300, color: '#282722', marginBottom: 12, letterSpacing: '0.01em' }}>
              Join India&apos;s <em style={{ color: '#C9A84C' }}>Luxury Circle</em>
            </h2>
            <div style={{ width: 40, height: 1, background: '#C9A84C', margin: '0 auto 20px' }} />
            <p style={{ fontSize: 14, color: 'rgba(40,39,34,0.35)', marginBottom: 32, lineHeight: 1.8, fontFamily: 'sans-serif' }}>Curated stories, market intelligence, and exclusive insights — every Thursday.</p>
            {subbed ? (
              <p style={{ color: '#C9A84C', fontFamily: 'Georgia, serif', fontSize: 18, fontWeight: 300 }}>Welcome to the Circle. ✦</p>
            ) : (
              <div style={{ display: 'flex', maxWidth: 420, margin: '0 auto' }}>
                <input
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  type="email"
                  placeholder="your@email.com"
                  style={{ flex: 1, background: '#141414', border: '1px solid rgba(201,168,76,0.2)', borderRight: 'none', color: '#fff', fontSize: 13, padding: '14px 18px', outline: 'none', fontFamily: 'sans-serif' }}
                />
                <button
                  onClick={() => email && setSubbed(true)}
                  style={{ background: '#C9A84C', border: 'none', color: '#0a0a0a', fontSize: 15, letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: 'sans-serif', fontWeight: 600, padding: '14px 24px', cursor: 'pointer', transition: 'background 0.2s', whiteSpace: 'nowrap' }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#DFC27A')}
                  onMouseLeave={e => (e.currentTarget.style.background = '#C9A84C')}
                >Subscribe</button>
              </div>
            )}
          </div>
        </section>

        {/* ══ BACK LINK ══════════════════════════════════════════ */}
        <div style={{ textAlign: 'center', padding: '36px 32px 52px', borderTop: '1px solid #f0f0f0' }}>
          {/* ✅ plain <a> — no Link hover handler issues */}
          <Link href="/" style={{ fontSize: 15, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#1B4D45', textDecoration: 'none', fontFamily: 'sans-serif', borderBottom: '1px solid rgba(27,77,69,0.3)', paddingBottom: 3 }}>← Back to Journal</Link>
        </div>

      </main>

      <style>{`
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
        @media (max-width: 767px)                        { .news-grid { grid-template-columns: 1fr !important; } }
        @media (min-width: 768px) and (max-width: 1023px){ .news-grid { grid-template-columns: repeat(2,1fr) !important; } }
        input::placeholder { color: rgba(255,255,255,0.2); }
      `}</style>
    </>
  );
}
