export interface LuxuryProperty {
  slug: string;
  name: string;
  type: string;
  location: string;
  priceCrore: number | null;
  areaSqFt: number | null;
  bedrooms: number | null;
  image: string | null;
  tag: string | null;
  status: string | null;
  description: string | null;
  bathrooms: number | null;
  amenities: string[];
  listedAt: string | null;
}

/** Existing property records from the former /real-estate page. */
export const PROPERTIES: LuxuryProperty[] = [
  {
    slug: 'four-seasons-private-residences-mumbai',
    name: 'Four Seasons Private Residences',
    type: 'Penthouse',
    location: 'Worli, Mumbai',
    priceCrore: 42,
    areaSqFt: 4800,
    bedrooms: 4,
    // The former hero-home asset is a generic, unrelated interior, so it is not used as project photography.
    image: null,
    tag: 'Branded Residence',
    status: 'Ready to Move',
    description: null,
    bathrooms: null,
    amenities: [],
    listedAt: null,
  },
  {
    slug: 'dlf-camellias-gurugram',
    name: 'DLF The Camellias',
    type: 'Villa',
    location: 'Golf Course Road, Gurugram',
    priceCrore: 55,
    areaSqFt: 7200,
    bedrooms: 5,
    image: null,
    tag: 'Ultra Luxury',
    status: 'Limited Units',
    description: null,
    bathrooms: null,
    amenities: [],
    listedAt: null,
  },
  {
    slug: 'alibaug-beachfront-villa',
    name: 'Alibaug Beachfront Estate',
    type: 'Estate',
    location: 'Alibaug, Maharashtra',
    priceCrore: 18,
    areaSqFt: 12000,
    bedrooms: 6,
    // This is the image already associated with this record in the previous property data.
    image: '/images/real-estate.jpg',
    tag: 'Second Home',
    status: 'New Launch',
    description: null,
    bathrooms: null,
    amenities: [],
    listedAt: null,
  },
  {
    slug: 'oberoi-sky-city-borivali',
    name: 'Oberoi Sky City',
    type: 'Penthouse',
    location: 'Borivali East, Mumbai',
    priceCrore: 28,
    areaSqFt: 5600,
    bedrooms: 4,
    // The former hero-home asset is a generic, unrelated interior, so it is not used as project photography.
    image: null,
    tag: 'Branded Residence',
    status: 'Under Construction',
    description: null,
    bathrooms: null,
    amenities: [],
    listedAt: null,
  },
  {
    slug: 'lodha-malabar-hill',
    name: 'Lodha Malabar Hill',
    type: 'Penthouse',
    location: 'Malabar Hill, Mumbai',
    priceCrore: 75,
    areaSqFt: 9100,
    bedrooms: 5,
    image: null,
    tag: 'Ultra Luxury',
    status: 'Ready to Move',
    description: null,
    bathrooms: null,
    amenities: [],
    listedAt: null,
  },
];

export function formatIndianNumber(value: number): string {
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(value);
}

export function formatPropertyPrice(priceCrore: number | null): string {
  if (priceCrore === null) return 'Price on Request';
  const amountInRupees = priceCrore * 10_000_000;
  const amount = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amountInRupees);
  return `${amount} onwards`;
}

export function formatPropertyArea(areaSqFt: number | null): string | null {
  if (areaSqFt === null) return null;
  return `${formatIndianNumber(areaSqFt)} sq. ft.`;
}
