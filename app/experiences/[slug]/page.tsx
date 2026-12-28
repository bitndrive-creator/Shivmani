import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { EXPERIENCES } from '@/data/experiences';

export function generateStaticParams() {
  return EXPERIENCES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const experience = EXPERIENCES.find((item) => item.slug === slug);
  return { title: experience ? `${experience.title} | Experiences` : 'Experiences' };
}

export default async function ExperiencePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const experience = EXPERIENCES.find((item) => item.slug === slug);
  if (!experience) notFound();

  return <main className="property-page property-detail-page experience-detail-page">
    <div className="detail-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/#experiences">Experiences</Link><span>/</span><span>{experience.title}</span></div>
    <section className="featured-detail-layout section-wrap">
      <div className="featured-detail-image"><Image src={experience.image} alt={experience.title} fill priority sizes="(max-width: 800px) 100vw, 58vw" style={{ objectFit: 'cover' }} /></div>
      <div className="featured-detail-copy">
        <p className="eyebrow">Indian Luxury House · {experience.category}</p>
        <p className="featured-detail-category">A considered experience</p>
        <h1>{experience.title}</h1>
        <p className="featured-detail-description">{experience.description}</p>
        <div className="experience-detail-highlights"><h2>Plan your experience</h2><ul>{experience.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul></div>
        <div className="featured-detail-actions"><Link className="button button-dark" href={`/partner-with-us?category=${encodeURIComponent(experience.category)}&listing=${encodeURIComponent(experience.title)}`}>Enquire about this experience <span>↗</span></Link><Link className="text-link" href="/#experiences">Explore more experiences <span>↗</span></Link></div>
      </div>
    </section>
  </main>;
}
