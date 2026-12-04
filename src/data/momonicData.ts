export type VarietyCategory = 'all' | 'styles' | 'wholesome' | 'fillings';

export interface MomoItem {
  id: string;
  name: string;
  category: Exclude<VarietyCategory, 'all'>;
  tag: string;
  description: string;
  features: string[];
  image: string;
  badgeColor: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  span?: 'tall' | 'wide' | 'normal';
}

export const BRAND_INFO = {
  name: 'Momonic',
  tagline: 'More Than Just Momo',
  founded: '2025',
  city: 'Jamshedpur, Jharkhand',
  address: 'Ganesh Puja Maidan, near Sangam Chat, BH Area, Kadma, Jamshedpur, Jharkhand 831005',
  secondaryArea: 'Also serving customers around Bistupur',
  phoneDisplay: '+91-8252155986',
  phoneHref: 'tel:+918252155986',
  email: 'info@momonic.com',
  whatsappLink: 'https://wa.link/nfdq5v',
  whatsappNumber: '918252155986',
  googleMapsUrl:
    'https://www.google.com/maps/place/Momonic/@22.8031522,86.1706365,17z/data=!4m6!3m5!1s0x39f5e5f8f1b8233d:0xba6189f537fa3b6c!8m2!3d22.8033018!4d86.1707196!16s%2Fg%2F11ywq88gh6',
  facebookUrl: 'https://www.facebook.com/momonicdelights/',
  instagramUrl: 'https://www.instagram.com/momonic_delights/',
  hoursNote: 'Evening Hours (Typically 6:00 PM onwards)',
};

export const MOMO_VARIETIES: MomoItem[] = [
  {
    id: 'steam',
    name: 'Steam Momos',
    category: 'styles',
    tag: 'Classic Favourite',
    description:
      'Soft, juicy, and delicately steamed in small batches for an authentic, comforting momo experience.',
    features: ['Freshly Steamed', 'Soft & Juicy Texture', 'Authentic Flavours', 'Served with Special Chutney'],
    image: '/images/slider-2.jpeg',
    badgeColor: 'bg-[#F5ECE2] text-[#3A1808]',
  },
  {
    id: 'kurkure',
    name: 'Kurkure Momos',
    category: 'styles',
    tag: 'Extra Crunchy',
    description:
      'Golden, extra-crispy outer crunch wrapped around a juicy, spiced filling — made for serious crunch lovers.',
    features: ['Extra Crunchy', 'Golden Fried', 'Special Coating', 'Customer Favourite'],
    image: '/images/kur.jfif',
    badgeColor: 'bg-[#F2A224]/20 text-[#7A4400]',
  },
  {
    id: 'tandoori',
    name: 'Tandoori Momos',
    category: 'styles',
    tag: 'Smoky & Spicy',
    description:
      'Charred, smoky, and coated in bold tandoori spices for an irresistible street-style finish.',
    features: ['Smoky Flavour', 'Special Marinade', 'Rich Spices', 'Perfectly Grilled'],
    image: '/images/tan.jfif',
    badgeColor: 'bg-[#C83E2B]/15 text-[#9B2616]',
  },
  {
    id: 'jhol',
    name: 'Jhol Momos',
    category: 'styles',
    tag: 'Rich & Saucy',
    description:
      'Tender momos served swimming in a rich, aromatic house jhol broth that warms every bite.',
    features: ['Authentic Nepali Style', 'Spicy Jhol Gravy', 'Rich Taste', 'Unique Experience'],
    image: '/images/jhol-momo.jpg',
    badgeColor: 'bg-[#C83E2B]/15 text-[#9B2616]',
  },
  {
    id: 'fried',
    name: 'Fried Momos',
    category: 'styles',
    tag: 'Golden Crisp',
    description:
      'Crisp golden exterior with a hot, savoury centre — paired with our signature spicy chutneys.',
    features: ['Crispy Outer Layer', 'Rich Flavour', 'Perfect Crunch', 'Served Hot & Fresh'],
    image: '/images/fry.jpg',
    badgeColor: 'bg-[#F2A224]/20 text-[#7A4400]',
  },
  {
    id: 'ragi',
    name: 'Ragi Aata Momos',
    category: 'wholesome',
    tag: 'Millet Craft',
    description:
      'Crafted with wholesome ragi flour for an earthy, nutritious twist without compromising on taste.',
    features: ['Nutritious Ragi Flour', 'Healthy Option', 'Rich in Fibre', 'Unique Taste'],
    image: '/images/raggi.jfif',
    badgeColor: 'bg-[#3D5A3C]/15 text-[#2B422A]',
  },
  {
    id: 'palak',
    name: 'Palak Momos',
    category: 'wholesome',
    tag: 'Spinach Infused',
    description:
      'Vibrant green wrappers infused with fresh spinach, bringing a fresh, wholesome touch to every plate.',
    features: ['Spinach Rich', 'Healthy Choice', 'Fresh Ingredients', 'Unique Green Dough'],
    image: '/images/palak.jfif',
    badgeColor: 'bg-[#3D5A3C]/15 text-[#2B422A]',
  },
  {
    id: 'chicken',
    name: 'Chicken Momos',
    category: 'fillings',
    tag: 'Juicy Filling',
    description:
      'Seasoned minced chicken folded into hand-pleated wrappers and served steaming hot.',
    features: ['Fresh Chicken Filling', 'Rich Taste', 'Juicy & Tender', 'Customer Favourite'],
    image: '/images/chicken.jfif',
    badgeColor: 'bg-[#F5ECE2] text-[#3A1808]',
  },
  {
    id: 'paneer',
    name: 'Paneer Momos',
    category: 'fillings',
    tag: 'Rich & Creamy',
    description:
      'Soft, spiced cottage cheese filling crafted for paneer lovers across classic and crunchy styles.',
    features: ['Fresh Paneer Filling', 'Rich Taste', 'Soft Texture', 'Perfectly Seasoned'],
    image: '/images/pan.jfif',
    badgeColor: 'bg-[#F2A224]/20 text-[#7A4400]',
  },
  {
    id: 'corn',
    name: 'Corn Momos',
    category: 'fillings',
    tag: 'Sweet & Savoury',
    description:
      'Tender sweet corn kernels blended with mild herbs and aromatics for a delightfully balanced bite.',
    features: ['Sweet Corn Filling', 'Unique Flavour', 'Soft & Juicy', 'Kids Favourite'],
    image: '/images/corn.png',
    badgeColor: 'bg-[#F2A224]/20 text-[#7A4400]',
  },
];

export const BRAND_PILLARS = [
  {
    title: 'Delicious & Quality Food',
    description: 'Every batch is prepared fresh with carefully selected ingredients and bold house chutneys.',
  },
  {
    title: 'Unique Flavours & Innovation',
    description: 'From fiery Tandoori and crunchy Kurkure to wholesome Ragi Aata and Palak wrappers.',
  },
  {
    title: 'Consistent Taste',
    description: 'Reliable flavour, texture, and temperature whether you dine in Kadma or order to your door.',
  },
  {
    title: 'Warm Hospitality',
    description: 'Friendly, fast service built around Jamshedpur’s evening street-food culture.',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gmaps-1',
    src: '/images/gmaps-momonic-1.jpg',
    alt: 'Momonic store and freshly served momos from Google Maps',
    caption: 'Momonic, Kadma — Jamshedpur',
    span: 'tall',
  },
  {
    id: 'sli',
    src: '/images/sli.webp',
    alt: 'Platter of Momonic signature momos with dipping sauces',
    caption: 'Signature Platter & Chutneys',
    span: 'wide',
  },
  {
    id: 'g1',
    src: '/images/g1.jfif',
    alt: 'Freshly prepared momos at Momonic',
    caption: 'Steaming Hot Batches',
    span: 'normal',
  },
  {
    id: 'g3',
    src: '/images/g3.jfif',
    alt: 'Crispy golden momos served with spicy dip',
    caption: 'Golden Crunch',
    span: 'normal',
  },
  {
    id: 'g4',
    src: '/images/g4.jfif',
    alt: 'Assorted Momonic varieties',
    caption: 'More Than Just Momo',
    span: 'normal',
  },
  {
    id: 'g6',
    src: '/images/g6.jfif',
    alt: 'Jhol and spiced momo creation',
    caption: 'Bold Evening Cravings',
    span: 'normal',
  },
  {
    id: 'g7',
    src: '/images/g7.jpeg',
    alt: 'Handcrafted momos ready to serve',
    caption: 'Fresh Off the Steamer',
    span: 'wide',
  },
  {
    id: 'g8',
    src: '/images/g8.jfif',
    alt: 'Momonic flavourful momo plate',
    caption: 'Crowd Favourite',
    span: 'normal',
  },
];

export function buildWhatsAppOrderUrl(itemName?: string): string {
  if (!itemName) return BRAND_INFO.whatsappLink;
  const text = encodeURIComponent(`Hi Momonic! I'd like to enquire / order ${itemName}.`);
  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${text}`;
}
