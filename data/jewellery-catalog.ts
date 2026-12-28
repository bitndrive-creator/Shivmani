export type FeaturedJewelleryItem = {
  slug: string;
  title: string;
  price: string;
  specs: string;
  img: string;
  galleryImages?: string[];
};

export type JewellerySelection = {
  slug: string;
  title: string;
  category: string;
  subtitle: string;
  image: string;
  price?: string;
  specs: string;
  galleryImages?: string[];
  imageFit?: 'cover' | 'contain';
};

export const FEATURED_JEWELLERY: FeaturedJewelleryItem[] = [
  {
    slug: 'rubellite-diamond-sculptural-wave-floral-collar-suite',
    title: 'Rubellite & Diamond Sculptural Wave Floral Collar Suite',
    price: '₹52,50,000',
    specs: '18K rose gold and platinum engineered in a fluid, spiralling ribbon silhouette densely pavé-set with VVS1-EF round brilliant diamonds, punctuated by three-dimensional crimson ruby and pink sapphire floral rosettes with matching cluster earrings.',
    img: '/images/jewellery/featured-rubellite-diamond-wave-collar.jpg',
    galleryImages: ['/images/jewellery/rubellite-model-gallery.jpg'],
  },
  {
    slug: 'haute-joaillerie-muzo-emerald-vvs-diamond-lattice-collar',
    title: 'Haute Joaillerie Muzo Emerald & VVS Diamond Lattice Collar',
    price: '₹55,00,000',
    specs: '18K white gold and platinum set with vivid green octagonal-cut emeralds framed by emerald-cut and pear-shaped VVS1-EF diamonds. Includes collar necklace and matching drop earrings.',
    img: '/images/jewellery/featured-muzo-emerald-diamond-lattice.jpg',
  },
  {
    slug: 'patek-philippe-nautilus-ref-5719-10g-010-full-baguette-diamond',
    title: 'Patek Philippe Nautilus Ref. 5719/10G-010 Full Baguette Diamond',
    price: '₹8,50,00,000',
    specs: '40mm 18K white gold case and bracelet completely set with 1,343 diamonds (~18.73 carats, including 255 baguette diamonds on the dial and bracelet), Caliber 324 S self-winding movement.',
    img: '/images/jewellery/featured-patek-nautilus-5719-baguette.jpg',
  },
  {
    slug: 'nizam-inspired-satlada-pearl-polki-bridal-trousseau-set',
    title: 'Nizam-Inspired Satlada Pearl & Polki Bridal Trousseau Set',
    price: '₹55,00,000',
    specs: '22K hand-crafted gold featuring a seven-strand pearl and uncut diamond Rani Haar, heavy bridal choker, maang tikka, and matching earrings accented with Burmese rubies and emeralds.',
    img: '/images/jewellery/featured-nizam-satlada-pearl-polk.jpg',
  },
];

export const FINE_BRANDS = [
  { name: 'Cartier', origin: 'Paris, 1847', specialty: 'Love & Panthère collections', img: '/images/jewellery/earrings.png', slug: 'cartier' },
  { name: 'Van Cleef & Arpels', origin: 'Paris, 1906', specialty: 'Alhambra & floral motifs', img: '/images/jewellery/emerald-display.png', slug: 'van-cleef' },
  { name: 'Bulgari', origin: 'Rome, 1884', specialty: 'Serpenti & B.zero1', img: '/images/jewellery/kundan-choker.png', slug: 'bvlgari' },
  { name: 'Tiffany & Co.', origin: 'New York, 1837', specialty: 'Setting & diamond expertise', img: '/images/jewellery/sapphire-ring.png', slug: 'tiffany' },
  { name: 'Chopard', origin: 'Geneva, 1860', specialty: 'Happy Diamonds & haute joaillerie', img: '/images/jewellery/ruby-chandbali.png', slug: 'chopard' },
  { name: 'Harry Winston', origin: 'New York, 1932', specialty: 'Rare diamonds & cluster designs', img: '/images/jewellery/kundan-jhumka.png', slug: 'harry-winston' },
];

export const WATCH_SPOTLIGHTS = [
  { name: 'Royal Oak', brand: 'Audemars Piguet', price: 'From $30,000', desc: "The octagonal bezel that changed watchmaking forever. Genta's masterpiece remains untouchable.", img: '/images/hero-watches.jpg', slug: 'audemars-royal-oak' },
  { name: 'Nautilus 5711', brand: 'Patek Philippe', price: 'From $150,000', desc: 'Discontinued. Mythologised. The most coveted sports watch ever made — and still climbing.', img: '/images/placeholder-watch.jpg', slug: 'patek-nautilus-5711' },
  { name: 'Daytona 116500LN', brand: 'Rolex', price: 'From $75,000', desc: "The Panda dial on a ceramic bezel. Every serious collector's non-negotiable.", img: '/images/watch.jpg', slug: 'rolex-daytona-116500' },
  { name: 'Santos de Cartier', brand: 'Cartier', price: 'From $8,000', desc: 'Born for aviation in 1904. Still the most elegant dress-sport watch money can buy.', img: '/images/watches.jpeg', slug: 'cartier-santos' },
];

export const TRENDING_JEWELLERY: JewellerySelection[] = [
  {
    slug: 'trending-maharani-jaipur-jadau-meenakari-chandbali-set',
    title: 'Maharani Jaipur Jadau & Meenakari Chandbali Set',
    category: 'Bridal Jewellery',
    subtitle: '22K pure gold · Kundan · Meenakari · Basra pearls',
    image: '/images/jewellery/trending-jaipur-jadau-chandbali.jpg',
    price: '₹49,00,000',
    specs: '22K pure gold hand-set with Kundan uncut diamonds, crimson and emerald enamel detailing, and natural Basra pearl fringes. Includes collar necklace and statement Chandbali earrings.',
  },
  {
    slug: 'trending-dakshin-heritage-ashtalakshmi-nakshi-temple-haram-set',
    title: 'Dakshin Heritage Ashtalakshmi Nakshi Temple Haram Set',
    category: 'Bridal Jewellery',
    subtitle: '22K antique matte gold · Hand-carved temple motifs',
    image: '/images/jewellery/trending-dakshin-ashtalakshmi-haram.jpg',
    price: '₹51,50,000',
    specs: 'Heavy 22K antique matte yellow gold featuring deep-relief hand-carved Goddess Lakshmi and peacock motifs, accented with cabochon Kemp rubies and emeralds. Includes Kasu Mala choker, long Haram, and temple jhumkas.',
  },
  {
    slug: 'trending-crimson-rose-pave-diamond-sculptural-collar-set',
    title: 'Crimson Rose & Pavé Diamond Sculptural Collar Set',
    category: 'High Jewellery',
    subtitle: '18K rose gold & platinum · Ruby and rubellite roses',
    image: '/images/jewellery/trending-crimson-rose-diamond-collar.jpg',
    galleryImages: ['/images/jewellery/crimson-rose-model-trending.jpg'],
    price: '₹49,50,000',
    specs: '18K rose gold and platinum engineered with a dense pavé-set VVS1-EF white diamond collar framing three-dimensional sculpted Burmese ruby and rubellite rose blooms, complete with matching floral cluster stud earrings.',
  },
  {
    slug: 'trending-richard-mille-rm-07-01-white-gold-snow-set-diamond-carbon-tpt',
    title: 'Richard Mille RM 07-01 White Gold Snow-Set Diamond & Carbon TPT',
    category: 'Timepiece',
    subtitle: '18K white gold · Snow-set diamonds · Automatic caliber CRMA2',
    image: '/images/jewellery/trending-richard-mille-rm07-01.jpg',
    price: '₹3,40,00,000',
    specs: 'Tonneau-shaped 18K white gold bezel and caseband snow-set with hundreds of varying-diameter brilliant diamonds, skeletonized automatic caliber CRMA2 with variable-geometry rotor.',
  },
  {
    slug: 'trending-rolex-cosmograph-daytona-116595rbow-everose-rainbow',
    title: 'Rolex Cosmograph Daytona Ref. 116595RBOW Everose Rainbow',
    category: 'Collector Timepiece',
    subtitle: '40mm 18K Everose gold · Rainbow sapphires · Caliber 4130',
    image: '/images/jewellery/trending-rolex-daytona-rainbow.jpg',
    price: '₹4,90,00,000',
    specs: '40mm 18K Everose gold case set with 36 baguette-cut rainbow-graduated sapphires on the bezel, 56 brilliant-cut diamonds on the lugs and crown guards, black lacquer dial with baguette sapphire hour markers, Caliber 4130.',
  },
  {
    slug: 'trending-cartier-panthere-haute-joaillerie-diamond-emerald-onyx-watch',
    title: 'Cartier Panthère Haute Joaillerie Diamond, Emerald & Onyx Watch',
    category: 'High Jewellery Timepiece',
    subtitle: '18K white gold · Diamond panther cuff · Emerald eyes',
    image: '/images/jewellery/editorial-cartier-panthere-watch.jpg',
    price: '₹4,20,00,000',
    specs: '18K white gold sculpted panther cuff set with over 1,100 brilliant-cut diamonds, buff-top onyx spots, pear-shaped emerald eyes, and a concealed diamond-pavé dial.',
  },
  {
    slug: 'trending-begum-e-awadh-flat-cut-polki-carved-emerald-choker-suite',
    title: 'Begum-e-Awadh Flat-Cut Polki & Carved Emerald Choker Suite',
    category: 'Bridal Jewellery',
    subtitle: '22K antique yellow gold · Polki diamonds · Zambian emerald',
    image: '/images/jewellery/trending-begum-awadh-emerald-choker.jpg',
    price: '₹54,00,000',
    specs: '22K antique yellow gold set with large syndicate Polki diamonds, fluted Zambian emerald drops, and woven natural pearl clusters. Includes statement guluband choker and chandelier earrings.',
  },
  {
    slug: 'trending-heritage-bikaneri-jadau-red-spinel-bridal-set',
    title: 'Heritage Bikaneri Jadau & Red Spinel Bridal Set',
    category: 'Bridal Jewellery',
    subtitle: '22K pure gold · Kundan · Hand-painted Meenakari',
    image: '/images/jewellery/trending-bikaneri-jadau-spinel-set.jpg',
    price: '₹46,00,000',
    specs: '22K pure gold crafted with traditional 24K gold-foil Kundan setting, uncut diamonds, hand-painted Meenakari reverse work, and deep red spinel drops. Includes necklace, earrings, and bridal nath.',
  },
];

export const NEW_TO_MARKET_JEWELLERY = [
  {
    slug: 'new-market-cascade-marquise-pear-diamond-high-jewellery-suite',
    title: 'Cascade Marquise & Pear Diamond High-Jewellery Suite',
    category: 'High Jewellery',
    subtitle: '18K white gold · VVS1-EF diamonds · Floral lattice',
    image: '/images/jewellery/trending-cascade-diamond-suite.jpg',
    price: '₹48,50,000',
    specs: '18K white gold set with VVS1-EF clarity pear-shaped, marquise, and round brilliant diamonds in a fluid floral lattice. Includes collar necklace and chandelier drop earrings.',
  },
  {
    slug: 'new-market-bvlgari-serpenti-misteriosi-emerald-diamond-cuff',
    title: 'Bvlgari Serpenti Misteriosi High-Jewellery Emerald & Diamond Cuff',
    category: 'High Jewellery Timepiece',
    subtitle: 'Double-coil 18K white gold · Emeralds · Piccolissimo calibre',
    image: '/images/jewellery/new-market-bvlgari-serpenti-cuff.jpg',
    price: '₹5,75,00,000',
    specs: 'Double-coil 18K white gold articulated serpent bracelet pavé-set with 32+ carats of brilliant and marquise diamonds, pear-cut Zambian emerald eyes, concealed Piccolissimo mechanical micro-caliber BVL 100.',
  },
  {
    slug: 'new-market-ruby-red-high-jewellery-timepiece',
    title: 'Ruby-Red High-Jewellery Timepiece',
    category: 'Timepiece',
    subtitle: 'Red gemstone-set dial and case · Private enquiry',
    image: '/images/jewellery/new-market-ruby-red-timepiece.jpg',
    price: 'Price on enquiry',
    specs: 'A red gemstone-set dial and case presented on a dark leather strap. Further details are available by private enquiry.',
  },
  {
    slug: 'new-market-van-cleef-arpels',
    title: 'Van Cleef & Arpels',
    category: 'Maison',
    subtitle: 'Paris, 1906 · Alhambra & floral motifs',
    image: '/images/jewellery/emerald-display.png',
    specs: 'Van Cleef & Arpels is recognised for its Alhambra signature and poetic floral motifs. Explore the maison and its distinctive approach to fine jewellery.',
  },
];

export const EDITORIAL_JEWELLERY: JewellerySelection[] = [
  {
    slug: 'editorial-heritage-bikaneri-jadau-red-spinel-bridal-set',
    title: 'Heritage Bikaneri Jadau & Red Spinel Bridal Set',
    category: 'Bridal Jewellery',
    subtitle: '22K pure gold · Kundan · Hand-painted Meenakari',
    image: '/images/jewellery/editorial-bikaneri-jadau-spinel.jpg',
    price: '₹46,00,000',
    specs: '22K pure gold crafted with traditional 24K gold-foil Kundan setting, uncut diamonds, hand-painted Meenakari reverse work, and deep red spinel drops. Includes necklace, earrings, and bridal nath.',
  },
  {
    slug: 'editorial-imperial-invisible-set-baguette-diamond-haute-joaillerie-watch',
    title: 'Imperial Invisible-Set Baguette Diamond Haute Joaillerie Watch',
    category: 'High Jewellery Timepiece',
    subtitle: '18K white gold & platinum · 42.50 carats · Manual-wind movement',
    image: '/images/jewellery/editorial-invisible-baguette-watch.jpg',
    price: '₹6,80,00,000',
    specs: '18K white gold and platinum case and integrated bracelet invisibly set with 42.50 carats of VVS1-EF emerald-cut and tapered baguette diamonds, full pavé dial, manual-wind Swiss mechanical movement.',
  },
  {
    slug: 'editorial-cartier-panthere-haute-joaillerie-diamond-emerald-onyx-watch',
    title: 'Cartier Panthère Haute Joaillerie Diamond, Emerald & Onyx Watch',
    category: 'High Jewellery Timepiece',
    subtitle: '18K white gold · Diamond panther cuff · Emerald eyes',
    image: '/images/jewellery/editorial-cartier-panthere-watch.jpg',
    price: '₹4,20,00,000',
    specs: '18K white gold sculpted panther cuff set with over 1,100 brilliant-cut diamonds, buff-top onyx spots, pear-shaped emerald eyes, and a concealed diamond-pavé dial.',
  },
  {
    slug: 'editorial-begum-e-awadh-flat-cut-polki-carved-emerald-choker-suite',
    title: 'Begum-e-Awadh Flat-Cut Polki & Carved Emerald Choker Suite',
    category: 'Bridal Jewellery',
    subtitle: '22K antique yellow gold · Polki diamonds · Zambian emerald',
    image: '/images/jewellery/editorial-begum-awadh-polki-emerald.jpg',
    price: '₹54,00,000',
    specs: '22K antique yellow gold set with large syndicate Polki diamonds, fluted Zambian emerald drops, and woven natural pearl clusters. Includes statement guluband choker and chandelier earrings.',
  },
];

export const ALL_JEWELLERY_SELECTIONS: JewellerySelection[] = [
  ...FEATURED_JEWELLERY.map((item) => ({
    slug: item.slug,
    title: item.title,
    category: 'Featured High Jewellery',
    subtitle: 'A considered selection from Indian Luxury House',
    image: item.img,
    price: item.price,
    specs: item.specs,
    galleryImages: item.galleryImages,
  })),
  ...TRENDING_JEWELLERY,
  ...NEW_TO_MARKET_JEWELLERY.filter((item) => item.slug.startsWith('new-market-')),
  ...EDITORIAL_JEWELLERY,
];
