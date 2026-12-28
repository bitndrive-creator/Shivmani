export type AutomobileListing = {
  slug: string;
  type: string;
  segment: 'Cars' | 'Bikes';
  name: string;
  brand: string;
  price: string;
  power: string;
  img: string;
  tag: string;
  highlight: string;
};

export const AUTOMOBILE_LISTINGS: AutomobileListing[] = [
  { slug: 'rolls-royce-spectre-india', type: 'Electric Coupe', segment: 'Cars', name: 'Rolls-Royce Spectre', brand: 'Rolls-Royce', price: '₹7.5 Cr onwards', power: '577 bhp', img: '/images/hero-cars.jpg', tag: 'New Launch', highlight: 'First all-electric ultra-luxury' },
  { slug: 'bentley-bentayga-ewb-india', type: 'Ultra Luxury SUV', segment: 'Cars', name: 'Bentley Bentayga EWB', brand: 'Bentley', price: '₹5.25 Cr onwards', power: '542 bhp', img: '/images/automobiles.jpg', tag: 'New Arrival', highlight: 'Extended wheelbase, rear sanctuary' },
  { slug: 'lamborghini-urus-se-india', type: 'Super SUV', segment: 'Cars', name: 'Lamborghini Urus SE', brand: 'Lamborghini', price: '₹4.18 Cr onwards', power: '789 bhp', img: '/images/placeholder-car.jpg', tag: 'Hybrid', highlight: 'Plug-in hybrid super SUV' },
  { slug: 'ferrari-roma-spider-india', type: 'Grand Tourer', segment: 'Cars', name: 'Ferrari Roma Spider', brand: 'Ferrari', price: '₹4.02 Cr onwards', power: '620 bhp', img: '/images/automobiles.jpg', tag: 'Limited', highlight: 'Open-top Italian perfection' },
  { slug: 'ducati-panigale-v4-sp2', type: 'Superbike', segment: 'Bikes', name: 'Ducati Panigale V4 SP2', brand: 'Ducati', price: '₹64.98 L onwards', power: '215.5 bhp', img: '/images/bike.jpeg', tag: 'Track Ready', highlight: 'Track-derived performance' },
];
