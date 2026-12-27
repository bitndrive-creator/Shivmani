export type FeaturedListing = {
  slug: string;
  title: string;
  price: string;
  location: string;
  image: string;
  category: string;
  categoryHref: string;
  description: string;
};

export const FEATURED_LISTINGS: FeaturedListing[] = [
  {
    slug: 'arabian-horizon-estate',
    title: 'The Arabian Horizon Estate',
    price: '₹45,00,00,000',
    location: 'Alibaug, Maharashtra',
    image: '/images/featured-arabian-horizon-estate.jpg',
    category: 'Real Estate',
    categoryHref: '/real-estate',
    description: 'A private coastal residence framed by open sea views, generous terraces and a refined contemporary design.',
  },
  {
    slug: 'rolls-royce-spectre-two-tone',
    title: 'Rolls-Royce Spectre Two-Tone',
    price: '₹7,50,00,000',
    location: 'Mayfair, London · Available for India Import',
    image: '/images/featured-rolls-royce-spectre.jpg',
    category: 'Bikes & Cars',
    categoryHref: '/automobiles',
    description: 'A two-tone electric grand tourer presented as a considered collector selection.',
  },
  {
    slug: 'awadh-imperial-polki-emerald-suite',
    title: 'The Awadh Imperial Polki & Emerald Suite',
    price: '₹4,85,00,000',
    location: 'Lucknow & Jaipur, India · Private Viewing in Mumbai / Dubai',
    image: '/images/featured-awadh-polki-emerald.jpg',
    category: 'Jewellery & Watches',
    categoryHref: '/jewellery-watches',
    description: 'An heirloom-inspired suite of Polki diamonds and emeralds, presented for private viewing.',
  },
  {
    slug: '2024-bombardier-global-7500',
    title: '2024 Bombardier Global 7500',
    price: '₹5,45,00,00,000',
    location: 'Al Maktoum International (DWC), Dubai · Ready for Mumbai (BOM) / London (FAB) Positioning',
    image: '/images/featured-bombardier-global-7500.jpg',
    category: 'Jets & Yachts',
    categoryHref: '/coming-soon/jets-yachts',
    description: 'A long-range private aircraft selection with positioning available from Dubai.',
  },
];
