/**
 * Temporary, illustrative homepage properties. These are not verified listings.
 * Replace this array with approved inventory when production property media and
 * pricing are available; the Trending presentation consumes the same shape.
 * Images are representative Unsplash photography, not photos of these homes.
 */
export type TrendingDemoListing = {
  id: string;
  propertyType: 'Villa' | 'Penthouse' | 'Apartment' | 'Mansion';
  title: string;
  location: string;
  priceINR: number;
  bedrooms: number;
  bathrooms: number;
  areaSqFt: number;
  image: string;
  imageAlt: string;
  rotationImages?: { src: string; alt: string }[];
  imageSource: string;
  badge?: 'Video' | 'Directly from Developer';
};

export const TRENDING_DEMO_LISTINGS: TrendingDemoListing[] = [
  {
    id: 'demo-sea-cliff-villa', propertyType: 'Villa', title: 'The Sea Cliff Villa',
    location: 'Alibaug, Maharashtra', priceINR: 385_000_000, bedrooms: 5, bathrooms: 6, areaSqFt: 8_400,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=82',
    imageAlt: 'Illustrative tropical luxury villa with a pool', imageSource: 'Unsplash', badge: 'Video',
    rotationImages: [
      { src: '/images/trending-rotation/villa-pool.png', alt: 'Illustrative modern villa beside a reflecting pool' },
      { src: '/images/trending-rotation/villa-angular-night.png', alt: 'Illustrative angular modern villa illuminated at night' },
    ],
  },
  {
    id: 'demo-palace-estate', propertyType: 'Mansion', title: 'The Palace Garden Estate',
    location: 'Jaipur, Rajasthan', priceINR: 920_000_000, bedrooms: 7, bathrooms: 8, areaSqFt: 14_200,
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=82',
    imageAlt: 'Illustrative expansive estate among mature trees', imageSource: 'Unsplash', badge: 'Directly from Developer',
    rotationImages: [
      { src: '/images/trending-rotation/grand-estate.png', alt: 'Illustrative grand residence on the Mediterranean coast' },
      { src: '/images/trending-rotation/modern-apartment.png', alt: 'Illustrative contemporary apartment with city views' },
    ],
  },
  {
    id: 'demo-skyline-penthouse', propertyType: 'Penthouse', title: 'The Skyline Penthouse',
    location: 'Worli, Mumbai, Maharashtra', priceINR: 560_000_000, bedrooms: 4, bathrooms: 5, areaSqFt: 5_600,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=82',
    imageAlt: 'Illustrative light-filled contemporary penthouse interior', imageSource: 'Unsplash',
    rotationImages: [
      { src: '/images/trending-rotation/penthouse-terrace.png', alt: 'Illustrative penthouse terrace overlooking the city' },
      { src: '/images/trending-rotation/city-residence.png', alt: 'Illustrative rooftop pool at a city residence' },
    ],
  },
  {
    id: 'demo-palm-residence', propertyType: 'Apartment', title: 'The Palm Court Residence',
    location: 'Bandra West, Mumbai, Maharashtra', priceINR: 245_000_000, bedrooms: 3, bathrooms: 4, areaSqFt: 3_250,
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=82',
    imageAlt: 'Illustrative refined contemporary apartment interior', imageSource: 'Unsplash', badge: 'Video',
    rotationImages: [
      { src: '/images/trending-rotation/penthouse-living.png', alt: 'Illustrative bright contemporary apartment living room' },
      { src: '/images/trending-rotation/grand-interior.png', alt: 'Illustrative luxury apartment dining interior' },
    ],
  },
  {
    id: 'demo-aravalli-villa', propertyType: 'Villa', title: 'The Aravalli House',
    location: 'Gurugram, Haryana', priceINR: 315_000_000, bedrooms: 5, bathrooms: 6, areaSqFt: 7_100,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=82',
    imageAlt: 'Illustrative modern villa framed by landscaped grounds', imageSource: 'Unsplash',
    rotationImages: [
      { src: '/images/trending-rotation/villa-white-pool.png', alt: 'Illustrative white villa with a lit swimming pool' },
      { src: '/images/trending-rotation/grand-estate.png', alt: 'Illustrative grand residence on the Mediterranean coast' },
    ],
  },
  {
    id: 'demo-lake-palace-residence', propertyType: 'Mansion', title: 'The Lakeview Manor',
    location: 'Udaipur, Rajasthan', priceINR: 675_000_000, bedrooms: 6, bathrooms: 7, areaSqFt: 10_800,
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1000&q=82',
    imageAlt: 'Illustrative contemporary residence with a landscaped pool', imageSource: 'Unsplash', badge: 'Video',
    rotationImages: [
      { src: '/images/trending-rotation/mansion-evening.png', alt: 'Illustrative mansion illuminated at evening' },
      { src: '/images/trending-rotation/dining-suite.png', alt: 'Illustrative private dining suite in a coastal residence' },
    ],
  },
  {
    id: 'demo-garden-penthouse', propertyType: 'Penthouse', title: 'The Garden Terrace Penthouse',
    location: 'Golf Course Road, Gurugram, Haryana', priceINR: 198_000_000, bedrooms: 4, bathrooms: 4, areaSqFt: 4_300,
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=82',
    imageAlt: 'Illustrative modern residence with generous terrace views', imageSource: 'Unsplash', badge: 'Directly from Developer',
    rotationImages: [
      { src: '/images/trending-rotation/city-residence.png', alt: 'Illustrative rooftop pool at a city residence' },
      { src: '/images/trending-rotation/penthouse-living.png', alt: 'Illustrative bright contemporary apartment living room' },
    ],
  },
  {
    id: 'demo-coastal-mansion', propertyType: 'Mansion', title: 'The Coastal Grove Mansion',
    location: 'Candolim, Goa', priceINR: 740_000_000, bedrooms: 6, bathrooms: 7, areaSqFt: 11_500,
    image: 'https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?auto=format&fit=crop&w=1000&q=82',
    imageAlt: 'Illustrative private residence surrounded by lush gardens', imageSource: 'Unsplash',
    rotationImages: [
      { src: '/images/trending-rotation/dining-suite.png', alt: 'Illustrative private dining suite in a coastal residence' },
      { src: '/images/trending-rotation/penthouse-terrace.png', alt: 'Illustrative penthouse terrace overlooking the city' },
    ],
  },
];
