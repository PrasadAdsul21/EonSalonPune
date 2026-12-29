export type Service = {
  id: string
  name: string
  category: string
  description: string
  duration: string
  price: number
  featured?: boolean
  image: string
}

export const business = {
  name: 'EonSalon',
  shortName: 'EON',
  locationLabel: 'Pune · Studio details to be confirmed',
  address: '',
  phone: '9763556066',
  whatsappNumber: '9763556066', // Add the verified WhatsApp number in international digits, without + or spaces.
  email: '',
  instagramUrl: '',
  hours: [
    { days: 'Mon – Sat', time: 'Hours to be confirmed' },
    { days: 'Sunday', time: 'Hours to be confirmed' },
  ],
  enquiryNote: 'This is an appointment enquiry, not a confirmed reservation. The salon will follow up to confirm details.',
  reviewMode: true,
}

// Review-only sample catalogue and prices. Replace with owner-confirmed details before launch.
export const services: Service[] = [
  { id: 'signature-cut', name: 'The signature cut', category: 'Hair', description: 'A considered cut shaped around your texture, routine and personal style.', duration: '45–60 min', price: 799, featured: true, image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=85' },
  { id: 'gloss-colour', name: 'Colour & gloss', category: 'Hair', description: 'Dimensional colour with a soft, luminous finish and a plan for upkeep.', duration: '90–150 min', price: 2499, featured: true, image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85' },
  { id: 'restorative-ritual', name: 'Restorative ritual', category: 'Care', description: 'A nourishing treatment designed to leave lengths feeling supple and cared for.', duration: '45 min', price: 1299, image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=900&q=85' },
  { id: 'occasion-glam', name: 'Occasion styling', category: 'Styling', description: 'A polished, event-ready look with time to settle every final detail.', duration: '60–90 min', price: 1799, image: 'https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=900&q=85' },
  { id: 'skin-reset', name: 'Skin reset facial', category: 'Skin', description: 'A gentle, refreshing facial ritual tailored to your skin on the day.', duration: '60 min', price: 1599, image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85' },
  { id: 'nail-detail', name: 'Nail detail', category: 'Nails', description: 'Thoughtful nail care and a clean finish, with colour options to explore.', duration: '45 min', price: 699, image: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=900&q=85' },
]

export const categories = ['All', ...new Set(services.map((service) => service.category))]

export const gallery = [
  { alt: 'Bright, calm salon interior', src: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1100&q=85', size: 'tall' },
  { alt: 'Stylist at work', src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85', size: 'wide' },
  { alt: 'Hair styling details', src: 'https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=900&q=85', size: 'normal' },
  { alt: 'A moment of self care', src: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85', size: 'normal' },
]

// No testimonials are published until owner-approved client feedback is supplied.
export const testimonials: { quote: string; name: string }[] = []
