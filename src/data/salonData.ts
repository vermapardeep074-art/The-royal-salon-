export type CurrencyCode = 'USD' | 'GBP';

export interface SalonService {
  id: string;
  index: string;
  name: string;
  category: 'Hair & Color' | 'Bridal & Skin' | 'Spa & Nails';
  duration: string;
  demoPriceUsd: number;
  demoPriceGbp: number;
  summary: string;
  highlights: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Hair Artistry' | 'Bridal & Skin' | 'Spa & Sanctuaries';
  caption: string;
  credit: string;
  image: string;
  alt: string;
  aspect: 'wide' | 'standard';
  objectPosition?: string;
}

export interface PrincipalDirector {
  id: string;
  name: string;
  role: string;
  origins: string;
  experience: string;
  specialties: string[];
  bio: string;
  image: string;
  alt: string;
}

export interface SeniorSpecialist {
  id: string;
  initials: string;
  name: string;
  role: string;
  specialty: string;
  origins: string;
  summary: string;
}

export interface SampleTestimonial {
  id: string;
  clientName: string;
  conceptCity: string;
  service: string;
  quote: string;
}

export const SALON_IMAGES = {
  heroInterior: '/src/assets/images/hero_royal_salon_1796362328130.jpg',
  hairColor: '/src/assets/images/editorial_hair_color_1796362329167.jpg',
  bridalSkincare: '/src/assets/images/editorial_bridal_skincare_1796362328582.jpg',
  spaNails: '/src/assets/images/editorial_spa_nails_1796362329051.jpg',
  directorJulian: '/src/assets/images/director_julian_1796362329260.jpg',
  directorSerena: '/src/assets/images/director_serena_1796362330219.jpg',
} as const;

export const SALON_SERVICES: SalonService[] = [
  {
    id: 'haircut-styling',
    index: '01',
    name: 'Haircut & Styling',
    category: 'Hair & Color',
    duration: '75 min',
    demoPriceUsd: 145,
    demoPriceGbp: 115,
    summary:
      'Architectural dry-and-wet precision cutting tailored to bone structure, natural texture, and effortless longevity.',
    highlights: ['Bespoke face-framing diagnostic', 'Botanical cleanse & scalp massage', 'Runway blowout or sculpted finish'],
  },
  {
    id: 'hair-coloring',
    index: '02',
    name: 'Hair Coloring',
    category: 'Hair & Color',
    duration: '150 min',
    demoPriceUsd: 260,
    demoPriceGbp: 205,
    summary:
      'Hand-painted dimensional balayage, luminous gloss toning, and bond-building colour artistry formulated for mirror shine.',
    highlights: ['Custom pigment formulation', 'Bond-protecting amino complex', 'Silk gloss seal & trim polish'],
  },
  {
    id: 'hair-spa',
    index: '03',
    name: 'Hair Spa',
    category: 'Spa & Nails',
    duration: '60 min',
    demoPriceUsd: 130,
    demoPriceGbp: 105,
    summary:
      'Restorative micro-mist steam therapy infused with cold-pressed argan, camellia, and neroli elixirs for deep follicle renewal.',
    highlights: ['Micro-mist steam infusion', 'Acupressure cranial ritual', 'Ceramide strand restoration'],
  },
  {
    id: 'bridal-makeup',
    index: '04',
    name: 'Bridal Makeup',
    category: 'Bridal & Skin',
    duration: '120 min',
    demoPriceUsd: 380,
    demoPriceGbp: 300,
    summary:
      'Editorial couture complexion and luminous soft-focus artistry engineered to photograph flawlessly from ceremony to candlelight.',
    highlights: ['Skin barrier prep & hydro-sculpt', 'Waterproof editorial finish', 'Chignon veil & pin placement'],
  },
  {
    id: 'facial-skincare',
    index: '05',
    name: 'Facial & Skincare',
    category: 'Bridal & Skin',
    duration: '75 min',
    demoPriceUsd: 195,
    demoPriceGbp: 155,
    summary:
      'Sculptural lymphatic drainage paired with 24k peptide serums and oxygenating botanicals for immediate glass-skin clarity.',
    highlights: ['Buccal & sculptural lifting massage', 'Cold cryo-wand depuffing', 'Peptide LED luminosity mask'],
  },
  {
    id: 'nail-art',
    index: '06',
    name: 'Nail Art',
    category: 'Spa & Nails',
    duration: '65 min',
    demoPriceUsd: 95,
    demoPriceGbp: 75,
    summary:
      'Couture cuticle architecture, sheer mineral builder gel, and minimalist obsidian or gold-leaf French detailing.',
    highlights: ['Precision Russian-style cuticle care', 'Breathable builder gel overlay', 'Bespoke gold-foil detailing'],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'sanctuary-suite',
    title: 'The Obsidian Sanctuary',
    category: 'Spa & Sanctuaries',
    caption: 'Backlit travertine arches and tailored black leather suites designed for quiet privacy.',
    credit: 'Atelier Architecture Showcase',
    image: SALON_IMAGES.heroInterior,
    alt: 'Ultra-luxury black marble and brushed gold interior of THE ROYAL STUDIO salon',
    aspect: 'wide',
    objectPosition: 'center center',
  },
  {
    id: 'sculpted-balayage',
    title: 'Warm Honey Balayage & Sculpted Wave',
    category: 'Hair Artistry',
    caption: 'Seamless hand-painted golden warmth layered through glossy, movement-rich waves.',
    credit: 'Hair Coloring & Styling Study',
    image: SALON_IMAGES.hairColor,
    alt: 'Editorial portrait of woman with glossy sculpted waves and golden balayage highlights',
    aspect: 'standard',
    objectPosition: 'center top',
  },
  {
    id: 'bridal-chignon',
    title: 'Luminous Glass Skin & Gold Chignon',
    category: 'Bridal & Skin',
    caption: 'Weightless bridal radiance paired with a sleek low chignon and brushed brass pin.',
    credit: 'Bridal Couture Study',
    image: SALON_IMAGES.bridalSkincare,
    alt: 'Bridal editorial portrait with luminous skin, gold shimmer makeup, and sleek chignon',
    aspect: 'standard',
    objectPosition: 'center top',
  },
  {
    id: 'gold-french-elixir',
    title: '24K French Tip & Botanical Elixir',
    category: 'Spa & Sanctuaries',
    caption: 'Minimalist obsidian and gold-foil nail art paired with cold-pressed argan hair oil.',
    credit: 'Nail Art & Hair Spa Ritual',
    image: SALON_IMAGES.spaNails,
    alt: 'Manicured hands with black and gold French tips beside botanical hair elixir bottle on marble',
    aspect: 'wide',
    objectPosition: 'center center',
  },
  {
    id: 'director-craft',
    title: 'Precision Tailored Silhouettes',
    category: 'Hair Artistry',
    caption: 'Editorial direction led by senior London and New York session stylists.',
    credit: 'Creative Direction Portrait',
    image: SALON_IMAGES.directorJulian,
    alt: 'Creative Hair Director Julian Vance in tailored black attire',
    aspect: 'standard',
    objectPosition: 'center top',
  },
  {
    id: 'color-atelier',
    title: 'Bespoke Pigment & Bridal Direction',
    category: 'Bridal & Skin',
    caption: 'Individualised tonal mapping under calibrated daylight-balanced studio mirrors.',
    credit: 'Master Colorist Portrait',
    image: SALON_IMAGES.directorSerena,
    alt: 'Master Colorist Serena Kensington holding colour brushes in black silk blazer',
    aspect: 'standard',
    objectPosition: 'center top',
  },
];

export const PRINCIPAL_DIRECTORS: PrincipalDirector[] = [
  {
    id: 'julian-vance',
    name: 'Julian Vance',
    role: 'Creative Hair Director',
    origins: 'London & New York Editorial Background',
    experience: '16 Years Session & Atelier Experience',
    specialties: ['Precision Dry Cutting', 'Editorial Silhouettes', 'Restorative Texture'],
    bio: 'Trained across Mayfair and SoHo fashion week backstages, Julian approaches every haircut as bespoke tailoring—calibrating proportion, movement, and effortless home styling.',
    image: SALON_IMAGES.directorJulian,
    alt: 'Editorial studio portrait of Creative Hair Director Julian Vance',
  },
  {
    id: 'serena-kensington',
    name: 'Serena Kensington',
    role: 'Master Colorist & Bridal Director',
    origins: 'Knightsbridge & Fifth Avenue Concept Lead',
    experience: '14 Years Color Chemistry & Bridal Artistry',
    specialties: ['Dimensional Balayage', 'Bridal Couture', 'Luminous Complexion'],
    bio: 'Renowned for undetectable tonal transitions and radiant bridal artistry, Serena blends bond-building pigment science with understated, camera-ready warmth.',
    image: SALON_IMAGES.directorSerena,
    alt: 'Editorial studio portrait of Master Colorist Serena Kensington',
  },
];

export const SENIOR_SPECIALISTS: SeniorSpecialist[] = [
  {
    id: 'camille-laurent',
    initials: 'CL',
    name: 'Camille Laurent',
    role: 'Botanical Hair Spa Specialist',
    specialty: 'Scalp Micro-Mist & Lipid Renewal',
    origins: 'Paris & London Concept Training',
    summary: 'Designs restorative aromatherapy and amino-lipid hair spa rituals that revive lustre without heaviness.',
  },
  {
    id: 'clara-sterling',
    initials: 'CS',
    name: 'Clara Sterling',
    role: 'Lead Clinical Aesthetician',
    specialty: 'Sculptural Lymphatic & Glass-Skin Facials',
    origins: 'New York & Zurich Wellness Study',
    summary: 'Combines buccal facial sculpting with gentle cryo-infusion for calm, luminous pre-event skin.',
  },
  {
    id: 'elena-marceau',
    initials: 'EM',
    name: 'Elena Marceau',
    role: 'Couture Nail Artist',
    specialty: 'Minimalist Foil & Structured Gel',
    origins: 'London Editorial Runway Team',
    summary: 'Specializes in precision cuticle work, sheer neutral overlays, and delicate 24k gold-leaf finishes.',
  },
];

export const SAMPLE_TESTIMONIALS: SampleTestimonial[] = [
  {
    id: 'review-1',
    clientName: 'Victoria H.',
    conceptCity: 'London Sample Client',
    service: 'Hair Coloring & Cut',
    quote:
      'Every detail felt unhurried and deeply considered. My dimensional balayage still looks seamless ten weeks later, and the private suite atmosphere sets an entirely different standard.',
  },
  {
    id: 'review-2',
    clientName: 'Genevieve M.',
    conceptCity: 'New York Sample Client',
    service: 'Bridal Makeup & Facial',
    quote:
      'The pre-wedding sculptural facial left my skin calm and luminous, and the bridal complexion held through twelve hours of photography without ever feeling heavy.',
  },
  {
    id: 'review-3',
    clientName: 'Nadia K.',
    conceptCity: 'London Sample Client',
    service: 'Hair Spa & Nail Art',
    quote:
      'From the warm neroli hair steam ritual to the subtle obsidian and gold-leaf French manicure, it felt like stepping out of the city into a quiet private sanctuary.',
  },
];

export const SAMPLE_CONTACT_INFO = {
  bannerLabel: 'Demonstration Showcase · Sample Contact Details Only',
  addressLine1: '000 Atelier Row, Concept Beauty District',
  addressLine2: 'London / New York Showcase Edition (Sample Address)',
  phone: '+00 (0) 000 000 0000 (Demo Number)',
  whatsappNumber: '+00 0000 000 000 (Demo Placeholder)',
  email: 'concierge@theroyalstudio.example',
  hours: [
    { days: 'Tuesday – Friday', time: '09:00 – 20:00 (Sample)' },
    { days: 'Saturday – Sunday', time: '10:00 – 18:00 (Sample)' },
    { days: 'Monday', time: 'Private Editorial Bookings (Sample)' },
  ],
};
