export interface NavGroup {
  label: string;
  to?: string;
  children?: { label: string; to: string }[];
}

export interface RoomItem {
  slug: string;
  name: string;
  tagline: string;
  specs: string;
  rateMvr: string;
  rateUsd: string;
  image: string;
  gallery: string[];
  description: string;
  amenities: string[];
}

export interface ExperienceTab {
  id: 'food' | 'drink' | 'fun';
  label: string;
  copyBefore: string;
  linkText: string;
  linkTo: string;
  copyAfter: string;
  image: string;
  imageAlt: string;
}

export interface ExcursionItem {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  image: string;
  to: string;
}

export const SITE_INFO = {
  name: 'Kanditheemu Inn',
  shortName: 'KANDITHEEMU INN',
  tagline: 'Sh. Kanditheemu · Shaviyani Atoll · Maldives',
  operator: 'Crow Investment (SP)',
  established: '2024',
  phonePrimary: '+960 939-5777',
  phoneSecondary: '+960 941-6831',
  email: 'kanditheemuinn@gmail.com',
  emailAlt: 'Crowinvestment777@gmail.com',
  address: 'Kanditheemu Inn, Sh. Kanditheemu, Shaviyani Atoll, Maldives',
  coordinates: '6.4412634, 72.9143222',
  plusCode: 'CWQ7+VQ7, Kanditheemu',
  mapsUrl: 'https://maps.app.goo.gl/Q69UwbLmCHqAg6jz6',
  instagramUrl: 'https://www.instagram.com/kanditheemuinn',
  facebookUrl: 'https://www.facebook.com/571346869384254',
  tiktokHandle: '@kanditheemu.inn',
};

export const HERO_SLIDES = [
  {
    image: '/images/hero-exterior.jpg',
    alt: 'Kanditheemu Inn gated courtyard exterior under tropical palms',
  },
  {
    image: '/images/hero-twin-room.jpg',
    alt: 'Soundproofed Twin Bed Room with handcrafted wooden headboard',
  },
  {
    image: '/images/hero-beach-sign.jpg',
    alt: 'Kanditheemu island beach at golden morning light',
  },
  {
    image: '/images/hero-bicycle.jpg',
    alt: 'Island cruiser bicycle on the wooden deck at Kanditheemu Inn',
  },
];

export const NAV_GROUPS: NavGroup[] = [
  {
    label: 'The Rooms',
    to: '/our-rooms',
    children: [
      { label: 'All Rooms (4 Rooms / 8 Beds)', to: '/our-rooms' },
      { label: 'Twin Bed Room', to: '/rooms/twin' },
      { label: 'Double / Queen Room', to: '/rooms/double' },
      { label: 'The Living Lounge', to: '/rooms/living-lounge' },
      { label: 'Garden Courtyard', to: '/rooms/courtyard' },
    ],
  },
  {
    label: 'Food & Drink',
    children: [
      { label: 'Island Kitchen & Coffee', to: '/dining' },
    ],
  },
  {
    label: 'Curated Escapes',
    children: [
      { label: 'Holiday Packages', to: '/packages' },
      { label: 'Group Bookings', to: '/group-bookings' },
      { label: 'Direct Booking', to: '/book-online' },
    ],
  },
  {
    label: 'Experience',
    to: '/experiences',
    children: [
      { label: 'All Island Excursions', to: '/experiences' },
      { label: 'Snorkeling & Reefs', to: '/experiences' },
      { label: 'Bolikattafulhi Surf', to: '/things-to-do' },
    ],
  },
  {
    label: 'About Us',
    children: [
      { label: 'Our Story', to: '/about-us' },
      { label: 'Guest Reviews (4.9★)', to: '/reviews' },
    ],
  },
  {
    label: 'See & Do',
    children: [
      { label: 'Things To Do', to: '/things-to-do' },
      { label: 'Getting Here', to: '/getting-here' },
    ],
  },
  {
    label: 'House Rules',
    to: '/house-rules',
    children: [
      { label: 'Island Customs & Policies', to: '/house-rules' },
    ],
  },
  {
    label: 'Contact Us',
    to: '/contact-us',
    children: [
      { label: 'Location & Transfers', to: '/getting-here' },
    ],
  },
  {
    label: 'Book Stay',
    to: '/book-online',
  },
];

export const ROOMS: RoomItem[] = [
  {
    slug: 'twin',
    name: 'Twin Bed Room',
    tagline: 'Quiet, soundproofed comfort for friends or family',
    specs: 'Twin Beds | Soundproofed | AC | Free Breakfast & Wi-Fi | MVR 755',
    rateMvr: 'MVR 755',
    rateUsd: '~$49–55 / night',
    image: '/images/room-twin.jpg',
    gallery: ['/images/room-twin.jpg', '/images/room-living.jpg'],
    description:
      'Designed for restful island sleep, our Twin Bed Room pairs two crisp single beds with a warm handcrafted timber headboard, full air conditioning, and acoustic soundproofing praised by families and travelers alike.',
    amenities: [
      'Two single beds with wooden headboard',
      'Full air conditioning & soundproofing',
      'Private bathroom with walk-in shower',
      'Complimentary daily breakfast',
      'Free high-speed Wi-Fi & flat-screen TV',
      'Free coffee & tea service',
      'Shared living room & courtyard access',
    ],
  },
  {
    slug: 'double',
    name: 'Double / Queen Room',
    tagline: 'Spacious island sanctuary for couples or solo retreats',
    specs: 'Queen Bed | Soundproofed | AC | Free Breakfast & Wi-Fi | MVR 831',
    rateMvr: 'MVR 831',
    rateUsd: '~$54–65 / night',
    image: '/images/room-double.jpg',
    gallery: ['/images/room-double.jpg', '/images/room-courtyard.jpg'],
    description:
      'A calm, sunlit retreat featuring a comfortable Queen bed, warm timber accents, and peaceful garden or courtyard views. Ideal for couples seeking quiet rest just 200m from Kanditheemu’s island center.',
    amenities: [
      'Queen / Double bed with crisp linens',
      'Full air conditioning & soundproofing',
      'Private bathroom with walk-in shower',
      'Complimentary daily breakfast',
      'Tea/coffee maker, wardrobe & TV',
      'Access to indoor-outdoor living lounge',
    ],
  },
  {
    slug: 'living-lounge',
    name: 'The Living Lounge',
    tagline: 'Indoor-outdoor timber lounge for morning coffee & slow afternoons',
    specs: 'Shared Lounge | Free Coffee & Tea | Woven Seating | Garden View',
    rateMvr: 'Included',
    rateUsd: 'For all guests',
    image: '/images/room-living.jpg',
    gallery: ['/images/room-living.jpg', '/images/exp-drink.jpg'],
    description:
      'Step out of your room into our airy wooden-floored living lounge. Furnished with woven chairs, plush sofas, and tropical greenery, it is where guests gather for a welcome drink, morning espresso, or quiet reading.',
    amenities: [
      'Complimentary fresh coffee & tea station',
      'Indoor-outdoor shaded seating',
      'High-speed Wi-Fi workspace',
      'Warm hospitality in English & Japanese',
    ],
  },
  {
    slug: 'courtyard',
    name: 'Garden Courtyard',
    tagline: 'Palm-shaded sand courtyard with island bicycles',
    specs: 'Outdoor Dining | Island Bicycles | Tropical Palms | Private Gate',
    rateMvr: 'Included',
    rateUsd: 'For all guests',
    image: '/images/room-courtyard.jpg',
    gallery: ['/images/room-courtyard.jpg', '/images/place-to-be.jpg'],
    description:
      'Framed by coconut palms, potted tropical foliage, and whitewashed coral walls, our walled courtyard offers a private, peaceful island atmosphere from sunrise coffee to starlit evenings.',
    amenities: [
      'Shaded courtyard walkway & woven chairs',
      'Island bicycles for exploring Kanditheemu',
      'Laundry service available on request',
      '24/7 guest check-in support',
    ],
  },
];

export const EXPERIENCE_TABS: ExperienceTab[] = [
  {
    id: 'food',
    label: 'Food',
    copyBefore:
      'Waking up on Sh. Kanditheemu begins with a complimentary breakfast—choose from Maldivian, Asian, or continental plates prepared fresh each morning. Throughout your stay, our ',
    linkText: 'Island Kitchen',
    linkTo: '/dining',
    copyAfter:
      ' serves varied daily dishes that guests consistently describe as exquisite—every day bringing something new to the table, paired with warm, unhurried hospitality.',
    image: '/images/room-living.jpg',
    imageAlt: 'Airy timber living lounge and dining space at Kanditheemu Inn',
  },
  {
    id: 'drink',
    label: 'Drink',
    copyBefore:
      'Starting with a refreshing welcome drink on arrival, comfort is always within reach. Whether you are easing into the morning before a reef swim or returning from a sunset cycle, enjoy ',
    linkText: 'Free Coffee & Tea',
    linkTo: '/dining',
    copyAfter:
      ' in our timber living lounge—a little cup of comfort to start the day, served alongside fresh island juices and mocktails in a calm, alcohol-free local island setting.',
    image: '/images/exp-drink.jpg',
    imageAlt: 'Freshly brewed coffee on the live-edge timber table at Kanditheemu Inn',
  },
  {
    id: 'fun',
    label: 'Fun',
    copyBefore:
      'From the quiet of our courtyard, the northern atoll opens up. Head out for ',
    linkText: 'Snorkeling & Watersports',
    linkTo: '/experiences',
    copyAfter:
      ' with special guest pricing on jetskis, fun tubes, night fishing, and dolphin cruises—or paddle out to Bolikattafulhi, one of the Maldives’ rarest uncrowded beach-break surf points.',
    image: '/images/exp-fun.jpg',
    imageAlt: 'Watersports and turquoise lagoon on Sh. Kanditheemu',
  },
];

export const EXCURSIONS: ExcursionItem[] = [
  {
    id: 'snorkeling',
    title: 'Snorkeling Trips',
    subtitle: 'House reef & nearby coral gardens',
    tag: 'Guest Favorite',
    image: '/images/exp-snorkeling.jpg',
    to: '/experiences',
  },
  {
    id: 'watersports',
    title: 'Watersports',
    subtitle: 'Jetski, fun tube & wingfoil',
    tag: 'Special Guest Rates',
    image: '/images/exp-fun.jpg',
    to: '/experiences',
  },
  {
    id: 'dolphin',
    title: 'Dolphin Cruise',
    subtitle: 'Golden hour across Shaviyani Atoll',
    tag: 'Evening Excursion',
    image: '/images/exp-island-1.jpg',
    to: '/experiences',
  },
  {
    id: 'fishing',
    title: 'Night Fishing',
    subtitle: 'Traditional Maldivian line fishing',
    tag: 'Island Tradition',
    image: '/images/exp-watersports-2.jpg',
    to: '/experiences',
  },
  {
    id: 'photoshoot',
    title: 'Island Photo Shoot',
    subtitle: 'Bikini beach & mangrove boardwalk',
    tag: 'On Request',
    image: '/images/exp-island-2.jpg',
    to: '/experiences',
  },
];

export const REVIEWS = [
  {
    author: 'Tommaso Conte',
    rating: 5,
    date: 'Feb 2026',
    tripType: 'Vacation · Family',
    quote:
      'An unforgettable Maldivian escape—a hidden gem! Warm welcome with a refreshing drink, spacious, clean and fully soundproofed rooms, fluent English and Japanese staff, free snorkeling trip, and food that was amazing—every day we got something different and exquisite.',
  },
  {
    author: 'Ahmed Yasim',
    rating: 5,
    date: 'Oct 2026',
    tripType: 'Vacation · Family · Great value',
    quote: 'Very nice. Quiet, welcoming, and great value for a family island stay.',
  },
  {
    author: 'Mohd Irey',
    rating: 5,
    date: '2025',
    tripType: 'Friends · Quiet · Kid-friendly',
    quote: 'Rooms 5/5 · Service 5/5 · Location 5/5. Luxury, great view, quiet and kid-friendly.',
  },
  {
    author: 'Mohamed Aboobakur',
    rating: 5,
    date: 'Jan 2026',
    tripType: 'Vacation · Family · Quiet',
    quote: 'Rooms 5/5 · Service 5/5 · Location 4/5. Peaceful stay in Kanditheemu.',
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: 'DISCOVER',
    links: [
      { label: 'Rooms', to: '/our-rooms' },
      { label: 'Food & Drink', to: '/dining' },
      { label: 'Experiences', to: '/experiences' },
      { label: 'Packages', to: '/packages' },
      { label: 'About Us', to: '/about-us' },
    ],
  },
  {
    heading: 'ESSENTIALS',
    links: [
      { label: 'Getting Here', to: '/getting-here' },
      { label: 'Contact', to: '/contact-us' },
      { label: 'Guest Reviews', to: '/reviews' },
      { label: 'House Rules', to: '/house-rules' },
      { label: 'Book Online', to: '/book-online' },
    ],
  },
  {
    heading: 'POPULAR',
    links: [
      { label: 'Twin Bed Room', to: '/rooms/twin' },
      { label: 'Double / Queen Room', to: '/rooms/double' },
      { label: 'Things to do', to: '/things-to-do' },
      { label: 'Bolikattafulhi Surf', to: '/things-to-do' },
    ],
  },
];
