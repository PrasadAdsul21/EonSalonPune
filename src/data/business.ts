export type CategoryId =
  | 'face-threading'
  | 'face-waxing'
  | 'chocolate-waxing'
  | 'rica-waxing'
  | 'polishing'
  | 'massage'
  | 'manicure'
  | 'pedicure'
  | 'bleach-dtan'
  | 'cleanup'
  | 'facial'
  | 'hydra-facial'
  | 'hair-services'
  | 'hair-color'
  | 'makeup'
  | 'mans-services'

export type ServiceIconName = 'brow' | 'wax' | 'hand' | 'massage' | 'hair' | 'color' | 'makeup' | 'mens'

export type PriceOption = {
  id: string
  label?: string
  amount: number
  condition?: string
  basis: 'fixed' | 'from' | 'confirm'
}

export type Service = {
  id: string
  category: CategoryId
  name: string
  description?: string
  pricing: PriceOption[]
  icon: ServiceIconName
  image?: string
}

export type BusinessHour = {
  day: number // Sunday = 0, Saturday = 6
  open: string // 24-hour HH:mm
  close: string // 24-hour HH:mm
  closed?: boolean
}

export type SalonCategory = { id: CategoryId; label: string; icon: ServiceIconName; description: string; photoBrief: string }

export const business = {
  name: 'Eon Salon',
  identity: 'Unisex & Beauty',
  shortName: 'EON',
  locationLabel: 'Eon Salon, Opposite Indira National School, Shani Mandir Rd, Tathawade, Pimpri-Chinchwad, Maharashtra 411033, India',
  address: 'Eon Salon, Opposite Indira National School, Shani Mandir Rd, Tathawade, Pimpri-Chinchwad, Maharashtra 411033, India',
  addressAsPrintedOnRateCard: 'Eon Salon, Near Indra National School, Devkar Hostel, Shani Mandir Road, Bhumkar Chowk, Tathwade, Pune - 411033',
  phone: '+918299190223',
  phoneDisplay: '08299190223',
  rateCardPhoneNumbers: ['8299190223', '8467063143'],
  phoneConfirmed: true, // Supplied in the latest owner brief.
  whatsappNumber: '918299190223', // wa.me requires country code + national number, without + or the domestic trunk prefix.
  whatsappConfirmed: true,
  email: '',
  instagramUrl: 'https://www.instagram.com/eon_salon/',
  mapsUrl: 'https://www.google.com/maps/place/Eon+salon+unisex+%26+beauty/@18.607662,73.7478299,17z/data=!3m1!4b1!4m6!3m5!1s0x3bc2bb00381b91b1:0xfb59411d29b3d25e!8m2!3d18.607662!4d73.7478299!16s%2Fg%2F11yqf_k_qm',
  mapsEmbedUrl: 'https://maps.google.com/maps?q=18.607662%2C73.7478299&z=15&output=embed',
  timezone: 'Asia/Kolkata',
  hours: Array.from({ length: 7 }, (_, day) => ({ day, open: '09:00', close: '22:00' })) as BusinessHour[],
  hoursConfirmed: true,
  currencyCode: '', // No currency symbol is printed on the supplied rate card.
  enquiryNote: 'This is an appointment enquiry, not a confirmed reservation. The salon will follow up to confirm details.',
  reviewMode: true,
  reviewNote: 'Rates are transcribed from the supplied rate card. Currency and selected printed terms need owner confirmation. Address wording differs between the latest brief and the supplied rate card.',
}

export const categories: SalonCategory[] = [
  { id: 'face-threading', label: 'Face Threading', icon: 'brow', description: 'Threading services by area, as listed on the salon rate card.', photoBrief: 'Close, clear threading treatment at the brow or upper lip.' },
  { id: 'face-waxing', label: 'Face Waxing', icon: 'wax', description: 'Facial waxing options and area-wise prices from the rate card.', photoBrief: 'Facial waxing treatment, clean salon setting.' },
  { id: 'chocolate-waxing', label: 'Chocolate Waxing', icon: 'wax', description: 'Area-wise chocolate waxing prices from the rate card.', photoBrief: 'Chocolate wax product and professional application.' },
  { id: 'rica-waxing', label: 'Rica Waxing', icon: 'wax', description: 'Area-wise Rica waxing prices from the rate card.', photoBrief: 'Professional Rica waxing service.' },
  { id: 'polishing', label: 'Polishing', icon: 'hand', description: 'Hand, leg, back and body polishing options.', photoBrief: 'Body polishing treatment with spa products.' },
  { id: 'massage', label: 'Massage', icon: 'massage', description: 'Massage options by area, as listed on the rate card.', photoBrief: 'Relaxing salon massage treatment.' },
  { id: 'manicure', label: 'Manicure', icon: 'hand', description: 'Three manicure variants are listed on the rate card.', photoBrief: 'Hands receiving a manicure.' },
  { id: 'pedicure', label: 'Pedicure', icon: 'hand', description: 'Three pedicure variants are listed on the rate card.', photoBrief: 'Professional pedicure treatment.' },
  { id: 'bleach-dtan', label: 'Bleach / D-Tan', icon: 'brow', description: 'Bleach and D-Tan options by area.', photoBrief: 'Face or skin D-Tan treatment.' },
  { id: 'cleanup', label: 'Cleanup', icon: 'brow', description: 'Cleanup options and prices as printed on the rate card.', photoBrief: 'Gentle facial cleansing treatment.' },
  { id: 'facial', label: 'Facial & Advance Facial', icon: 'brow', description: 'Facial variants and prices as printed on the rate card.', photoBrief: 'Facial treatment in a salon room.' },
  { id: 'hydra-facial', label: 'Hydra Facial', icon: 'brow', description: 'Hydra Facial options include the skin notes printed on the rate card.', photoBrief: 'Hydra facial equipment and skin treatment.' },
  { id: 'hair-services', label: 'Hair Services', icon: 'hair', description: 'Haircut, styling, wash and treatment prices from the rate card.', photoBrief: 'Stylist cutting or styling a client’s hair.' },
  { id: 'hair-color', label: 'Hair Color', icon: 'color', description: 'Hair color services and the printed length/measurement notes.', photoBrief: 'Color application or finished salon hair color.' },
  { id: 'makeup', label: 'Makeup', icon: 'makeup', description: 'Makeup and saree-draping services from the rate card.', photoBrief: 'Professional party or bridal makeup application.' },
  { id: 'mans-services', label: "Man's Services", icon: 'mens', description: "Men's services, using the category wording printed on the rate card.", photoBrief: 'Men’s haircut or grooming service.' },
]

const categoryDescription = Object.fromEntries(categories.map((category) => [category.id, category.description])) as Record<CategoryId, string>
const single = (id: string, category: CategoryId, name: string, amount: number, condition?: string): Service => ({
  id,
  category,
  name,
  description: categoryDescription[category],
  pricing: [{ id: 'standard', amount, basis: condition?.toLowerCase().includes('onwords') || condition?.toLowerCase().includes('depend on length') ? 'from' : condition?.toLowerCase().includes('printed nearby') || condition?.toLowerCase().includes('pre stric') || condition?.toLowerCase().includes('per locks') || condition?.toLowerCase().includes('locks free') ? 'confirm' : 'fixed', ...(condition ? { condition } : {}) }],
  icon: categories.find((entry) => entry.id === category)!.icon,
})

// Transcribed from the supplied nine-page rate card. Names, casing, spelling and printed notes are retained as shown.
export const services: Service[] = [
  single('thread-eyebrows', 'face-threading', 'Eyebrows', 50),
  single('thread-upper-lips', 'face-threading', 'Upper Lips', 30),
  single('thread-forehead', 'face-threading', 'Forehead', 30),
  single('thread-chin', 'face-threading', 'Chin', 30),
  single('thread-lower-lips', 'face-threading', 'Lower Lips', 30),
  single('thread-full-face', 'face-threading', 'Full Face', 200),

  single('face-wax-eyebrows', 'face-waxing', 'Eyebrows', 100),
  single('face-wax-upper-lips', 'face-waxing', 'Upper Lips', 50),
  single('face-wax-forehead', 'face-waxing', 'Forehead', 50),
  single('face-wax-full-chin', 'face-waxing', 'Full Chin', 70),
  single('face-wax-lower-lips', 'face-waxing', 'Lower Lips', 50),
  single('face-wax-side-locks', 'face-waxing', 'Side Locks', 100),
  single('face-wax-neck', 'face-waxing', 'Neck', 100),
  single('face-wax-full-face', 'face-waxing', 'Full Face', 300),

  single('chocolate-underarms', 'chocolate-waxing', 'Underarms', 70),
  single('chocolate-hands', 'chocolate-waxing', 'Hands', 250),
  single('chocolate-half-legs', 'chocolate-waxing', 'Half Legs', 300),
  single('chocolate-full-legs', 'chocolate-waxing', 'Full Legs', 450),
  single('chocolate-full-back', 'chocolate-waxing', 'Full Back', 500),
  single('chocolate-tummy', 'chocolate-waxing', 'Tummy', 400),
  single('chocolate-full-body', 'chocolate-waxing', 'Full Body', 1500),

  single('rica-underarms', 'rica-waxing', 'Underarms', 100),
  single('rica-hands', 'rica-waxing', 'Hands', 400),
  single('rica-half-legs', 'rica-waxing', 'Half Legs', 400),
  single('rica-full-legs', 'rica-waxing', 'Full Legs', 600),
  single('rica-full-back', 'rica-waxing', 'Full Back', 700),
  single('rica-full-front', 'rica-waxing', 'Full Front', 700),
  single('rica-tummy', 'rica-waxing', 'Tummy', 500),
  single('rica-bikni-wax', 'rica-waxing', 'Bikni Wax', 1600),

  single('polishing-hands', 'polishing', 'Hands', 400),
  single('polishing-underarms', 'polishing', 'Underarms', 250),
  single('polishing-full-legs', 'polishing', 'Full Legs', 550),
  single('polishing-full-back', 'polishing', 'Full Back', 500),
  single('body-polishing', 'polishing', 'Body Polishing', 2500),

  single('massage-head', 'massage', 'Head Massages', 400),
  single('massage-hands', 'massage', 'Hands Massages', 300),
  single('massage-back', 'massage', 'Back Massages', 500),
  single('massage-full-legs', 'massage', 'Full Legs Massages', 600),
  single('massage-feet', 'massage', 'Feet Massages', 200),
  single('massage-full-body', 'massage', 'Full Body Massages', 2200),

  {
    id: 'manicure', category: 'manicure', name: 'Manicure', description: categoryDescription.manicure, pricing: [
      { id: 'basic', label: 'Basic', amount: 500, basis: 'fixed' }, { id: 'marine', label: 'Marine', amount: 600, basis: 'fixed' }, { id: 'crystal', label: 'Crystal', amount: 800, basis: 'fixed' },
    ], icon: 'hand'
  },
  {
    id: 'pedicure', category: 'pedicure', name: 'Pedicure', description: categoryDescription.pedicure, pricing: [
      { id: 'basic', label: 'Basic', amount: 500, basis: 'fixed' }, { id: 'marine', label: 'Marine', amount: 650, basis: 'fixed' }, { id: 'crystal', label: 'Crystal', amount: 850, basis: 'fixed' },
    ], icon: 'hand'
  },

  single('bleach-face', 'bleach-dtan', 'Face', 200),
  single('bleach-face-neck', 'bleach-dtan', 'Face Neck', 300),
  single('bleach-full-back', 'bleach-dtan', 'Full Back', 700),
  single('bleach-full-body', 'bleach-dtan', 'Full Body', 1500),
  single('dtan-face', 'bleach-dtan', 'D-Tan Face', 350),
  single('o3-dtan', 'bleach-dtan', 'O3+ D-Tan', 600),
  single('bleach-face-plus-neck', 'bleach-dtan', 'Face + Neck', 750),

  single('cleanup-herbal', 'cleanup', 'Herbal', 400),
  single('cleanup-aroma', 'cleanup', 'Aroma', 550),
  single('cleanup-richfeel', 'cleanup', 'Richfeel', 800),
  single('cleanup-lotus', 'cleanup', 'Lotus', 800),
  single('cleanup-o3', 'cleanup', 'O3+', 1000),

  single('facial-herbal', 'facial', 'Herbal', 800),
  single('facial-richfeel', 'facial', 'Richfeel', 1000),
  single('facial-lotus', 'facial', 'Lotus', 1200),
  single('facial-gold', 'facial', 'Gold', 1500),
  single('facial-pigmentation', 'facial', 'Pigmentation', 1500),
  single('facial-anti-ageing', 'facial', 'Anti Ageing', 1600),
  single('facial-brightening', 'facial', 'Brightening', 1600),
  single('facial-vitamin-c', 'facial', 'Vitamin-C', 1800),
  single('facial-o3', 'facial', 'O3+', 2000),

  single('hydra-o3-facial', 'hydra-facial', 'O3+ Facial', 2500, 'All Type Skin'),
  single('hydra-skin-lighting', 'hydra-facial', 'Skin Lighting', 2700, 'Oily Skin + Pigmentation + Marks Dark Spots'),
  single('hydra-boost', 'hydra-facial', 'Hydra Boost', 3000, 'All Types Skin + Radiance Glow Glass Shine'),
  single('hydra-glow-4-sure', 'hydra-facial', 'Glow 4 Sure', 3500, 'All Type Skin + Glass Shine + Skin Brightening'),
  single('hydra-anti-ageing-mature', 'hydra-facial', 'Anti Ageing / Mature Skin', 4000, 'All Type Skin + Dry Skin + Wrinkles + Ageing + Tightening'),

  single('hair-basic-cut', 'hair-services', 'Basic Hair Cut', 250),
  single('hair-baby-cut', 'hair-services', 'Baby Hair Cut', 250),
  single('hair-wash', 'hair-services', 'Hair Wash', 250),
  single('blow-dry', 'hair-services', 'Blow Dry', 250),
  single('oil-hair-wash', 'hair-services', 'Oil Hair Wash', 300),
  single('advance-haircut', 'hair-services', 'Advance Haircut', 500),
  single('anti-dandruff', 'hair-services', 'Anti Dandruff', 1000),
  single('crimping-hair-style', 'hair-services', 'Crimping & Hair Style', 500, 'onwords'),
  single('tongs', 'hair-services', 'Tongs', 600, 'onwords'),
  single('ironing', 'hair-services', 'Ironing', 600, 'onwords'),
  single('hair-spa', 'hair-services', 'Hair Spa', 1500, 'Depend on length'),
  single('smothing-straighting', 'hair-services', 'Smothing / Straighting', 2999, 'Depend On Length'),
  single('keratin', 'hair-services', 'Keratin', 2999, 'Depend On Length'),
  single('botox', 'hair-services', 'Botox', 3999, 'Depend On Length'),
  single('nanoplastia', 'hair-services', 'Nanoplastia', 5999, 'Depend On Length'),

  single('root-touchup', 'hair-color', 'Root Touchup', 799, '4 inch'),
  single('amonia-free', 'hair-color', 'Amonia Free', 1000),
  single('global-hair-color', 'hair-color', 'Global Hair Color', 1999, 'Printed nearby: Shot To Mid; Depend On Length (scope to confirm)'),
  single('highlights', 'hair-color', 'Highlights', 99, 'Pre Stric (printed; wording to confirm)'),
  single('balayage', 'hair-color', 'Balayage', 4999),
  single('ombre', 'hair-color', 'Ombre', 4999),

  single('saree-draping', 'makeup', 'Saree Draping', 350),
  single('soft-party-makeup', 'makeup', 'Soft Party Makeup', 2999),
  single('party-makeup', 'makeup', 'Party Makeup', 3499, 'Glitter & Smoke Eyes'),
  single('bridre-makeup', 'makeup', 'Bridre Makeup', 5000, 'Per Locks (printed)'),
  single('bridre-makeup-package', 'makeup', 'Bridre Makeup Package', 15000, '3 Locks & 1 Locks Free (printed)'),

  single('mens-hair-wash', 'mans-services', 'Hair Wash', 50),
  single('mens-hair-cut', 'mans-services', 'Hair Cut', 199),
  single('mens-beard', 'mans-services', 'Beard', 120),
  single('mens-hair-color', 'mans-services', 'Hair Color', 400),
  single('mens-hair-spa', 'mans-services', 'Hair Spa', 700),
  single('mens-highlight', 'mans-services', 'Highlight', 500),
  single('mens-treading', 'mans-services', 'Treading', 100),
  single('mens-dtan', 'mans-services', 'D-tan', 700),
  single('mens-nose-strips', 'mans-services', 'Nose Strips', 100),
  single('mens-charcoal-mask', 'mans-services', 'Charcoal Mask', 199),
  single('mens-facial', 'mans-services', 'Facial', 1200),
  single('mens-hydra-facial', 'mans-services', 'Hydra Facial', 2500),
]

export const serviceCount = services.reduce((sum, service) => sum + service.pricing.length, 0)
export const allEnquiryOptions = services.flatMap((service) => service.pricing.map((price) => ({
  key: `${service.id}:${price.id}`,
  service,
  price,
})))

export const gallery: { alt: string; src: string; category: CategoryId }[] = []
export const testimonials: { quote: string; name: string }[] = []
