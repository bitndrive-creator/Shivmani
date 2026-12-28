export type Experience = {
  slug: string;
  title: string;
  category: string;
  image: string;
  description: string;
  highlights: string[];
};

export const EXPERIENCES: Experience[] = [
  {
    slug: 'hot-air-balloon',
    title: 'Hot Air Balloon',
    category: 'Bespoke Experiences',
    image: '/images/exp-air.jpeg',
    description: 'Take in the first light of day from above. This experience is a slower, more personal way to see the landscape unfold, with the journey arranged around your preferred pace and occasion.',
    highlights: ['A private flight enquiry', 'Sunrise-led timings', 'A tailored plan for your occasion'],
  },
  {
    slug: 'wimbledon',
    title: 'Wimbledon',
    category: 'Sport & Culture',
    image: '/images/wimbledon.jpeg',
    description: 'Make a day at Wimbledon part of a considered London visit. Share your preferred dates and party size and our team can help shape the details around the championship experience.',
    highlights: ['Championship date planning', 'A tailored London itinerary', 'Private assistance with arrangements'],
  },
  {
    slug: 'monaco-grand-prix',
    title: 'Monaco Grand Prix',
    category: 'Motorsport',
    image: '/images/monaco.jpeg',
    description: 'Experience Monaco during its defining motorsport week. From race viewing preferences to the wider stay, tell us what matters most and we will help plan a fitting enquiry.',
    highlights: ['Race-week planning', 'Viewing preferences considered', 'A tailored Monaco stay enquiry'],
  },
  {
    slug: 'haute-couture-week',
    title: 'Haute Couture Week',
    category: 'Fashion',
    image: '/images/haut.jpeg',
    description: 'Discover the craft, ateliers and creative vision behind couture. Share the designers or moments you hope to experience and we can help shape a personal fashion-week itinerary.',
    highlights: ['Atelier and show interests', 'A personal fashion-week itinerary', 'Private assistance with planning'],
  },
];
