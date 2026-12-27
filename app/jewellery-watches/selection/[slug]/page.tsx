import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ALL_JEWELLERY_SELECTIONS } from '../../../../data/jewellery-catalog';

export function generateStaticParams() {
  return ALL_JEWELLERY_SELECTIONS.map((item) => ({ slug: item.slug }));
}

export default async function JewellerySelectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = ALL_JEWELLERY_SELECTIONS.find((entry) => entry.slug === slug);

  if (!item) notFound();

  return (
    <main className="jewellery-detail-page">
      <section className="jewellery-detail-hero">
        <div className="jewellery-detail-image">
          <Image src={item.image} alt={item.title} fill priority sizes="(max-width: 760px) 100vw, 55vw" style={{ objectFit: item.imageFit ?? 'cover', background: '#181715' }} />
        </div>
        <div className="jewellery-detail-shade" />
        <div className="jewellery-detail-copy">
          <Link href="/jewellery-watches#featured" className="jewellery-detail-back">← Jewellery &amp; Watches</Link>
          <p className="eyebrow">{item.category}</p>
          <h1>{item.title}</h1>
          <p className="jewellery-detail-subtitle">{item.subtitle}</p>
          {item.price && <p className="jewellery-detail-price">{item.price}</p>}
          <Link href="/contact" className="jewellery-detail-enquire">Enquire privately <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
      <section className="jewellery-detail-description">
        <p className="eyebrow">The details</p>
        <h2>A closer look</h2>
        <p>{item.specs}</p>
        <Link href="/jewellery-watches#trending" className="jewellery-detail-return">Explore more jewellery &amp; watches <span aria-hidden="true">↗</span></Link>
      </section>
      {item.galleryImages?.length ? <section className="jewellery-detail-gallery" aria-label="On-model jewellery gallery">
        <p className="eyebrow">The piece, worn</p>
        <h2>In view</h2>
        <div className="jewellery-detail-gallery-grid">
          {item.galleryImages.map((image, index) => <div className="jewellery-detail-gallery-image" key={image}>
            <Image src={image} alt={`${item.title} on model, view ${index + 1}`} fill sizes="(max-width: 760px) 100vw, 70vw" style={{ objectFit: 'contain', background: '#181715' }} />
          </div>)}
        </div>
      </section> : null}
      <style>{`
        .jewellery-detail-page{background:#f7f4ed;color:#282722;min-height:100vh}
        .jewellery-detail-hero{min-height:620px;height:min(78svh,850px);position:relative;display:grid;grid-template-columns:1.05fr .95fr;background:#292722;overflow:hidden}
        .jewellery-detail-image{position:relative;min-height:100%;background:#211e1a}
        .jewellery-detail-image img{object-position:center}
        .jewellery-detail-shade{position:absolute;inset:0 0 0 48%;background:linear-gradient(90deg,transparent,rgba(18,17,15,.68) 24%,rgba(18,17,15,.91) 100%)}
        .jewellery-detail-copy{position:relative;z-index:1;grid-column:2;grid-row:1;align-self:center;padding:78px clamp(30px,7vw,112px) 78px 24px;color:#fffefa}
        .jewellery-detail-back{display:inline-block;margin-bottom:66px;color:#e5d7bb;text-decoration:none;font-size:11px;letter-spacing:.12em;text-transform:uppercase}
        .jewellery-detail-copy .eyebrow{color:#d0b57b}
        .jewellery-detail-copy h1{max-width:680px;margin:0;color:#fffefa;font:400 clamp(40px,5.1vw,72px)/1.02 var(--font-cormorant),Georgia,serif;letter-spacing:-.02em}
        .jewellery-detail-subtitle{margin:22px 0 0;color:rgba(255,254,250,.72);font-size:14px;line-height:1.75}
        .jewellery-detail-price{margin:22px 0 0;color:#e5d7bb;font:400 25px/1.2 var(--font-cormorant),Georgia,serif}
        .jewellery-detail-enquire,.jewellery-detail-return{display:inline-flex;align-items:center;gap:22px;margin-top:34px;padding:13px 0;border-bottom:1px solid #c9a84c;color:inherit;text-decoration:none;text-transform:uppercase;font-size:10px;letter-spacing:.16em}
        .jewellery-detail-description{max-width:930px;margin:0 auto;padding:100px 32px 120px}
        .jewellery-detail-description .eyebrow{color:#846e48}
        .jewellery-detail-description h2{margin:0 0 22px;font:400 clamp(35px,4vw,52px)/1.08 var(--font-cormorant),Georgia,serif}
        .jewellery-detail-description>p:not(.eyebrow){max-width:760px;margin:0;color:#625f58;font-size:15px;line-height:1.9}
        .jewellery-detail-return{color:#504735}
        .jewellery-detail-gallery{max-width:1250px;margin:0 auto;padding:0 32px 110px}
        .jewellery-detail-gallery .eyebrow{color:#846e48}
        .jewellery-detail-gallery h2{margin:0 0 24px;font:400 clamp(35px,4vw,52px)/1.08 var(--font-cormorant),Georgia,serif}
        .jewellery-detail-gallery-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));gap:18px}
        .jewellery-detail-gallery-image{position:relative;aspect-ratio:4/5;max-width:700px;background:#181715;overflow:hidden}
        @media(max-width:760px){.jewellery-detail-hero{height:auto;min-height:0;display:flex;flex-direction:column}.jewellery-detail-image{height:57svh;min-height:360px}.jewellery-detail-shade{inset:35% 0 0;background:linear-gradient(180deg,transparent,rgba(18,17,15,.96) 27%)}.jewellery-detail-copy{margin-top:-140px;padding:0 26px 62px}.jewellery-detail-back{margin-bottom:36px}.jewellery-detail-description{padding:68px 26px 84px}}
        @media(max-width:760px){.jewellery-detail-gallery{padding:0 26px 78px}}
      `}</style>
    </main>
  );
}
