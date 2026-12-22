import { PageContentKey } from './permissions';

export const DEFAULT_SITE_CONTENT: Readonly<Record<PageContentKey, Record<string, unknown>>> = {
  home: {
    badgeText: 'Award-Winning Studio',
    heroTitle: 'Transform Your',
    heroHighlight: 'Skin Into Art',
    heroSubtitle:
      'Experience premium tattoo artistry in a sterile, professional environment. Our award-winning artists specialize in custom designs that tell your story.',
    heroImageUrl: '/images/hero-tattoo.jpg',
    stats: [
      { value: '15+', label: 'Years Experience' },
      { value: '5K+', label: 'Tattoos Done' },
      { value: '98%', label: 'Client Satisfaction' },
    ],
    ctaTitle: 'Ready to Start Your Tattoo Journey?',
    ctaSubtitle:
      "Book your free consultation today and let's create something amazing together.",
    testimonials: [
      {
        name: 'Sarah Johnson',
        role: 'Custom Sleeve',
        content:
          'Absolutely incredible experience! The attention to detail and professionalism was beyond my expectations. My sleeve tells my life story perfectly.',
        rating: 5,
        avatar:
          'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop',
      },
      {
        name: 'Michael Chen',
        role: 'Japanese Backpiece',
        content:
          "Transformed my vision into reality. The artists' skill level is phenomenal. Clean, sterile environment with amazing customer service.",
        rating: 5,
        avatar:
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      },
      {
        name: 'Emma Rodriguez',
        role: 'Cover-up Specialist',
        content:
          'They took my old, faded tattoo and turned it into a beautiful masterpiece. The cover-up work is seamless. Highly recommended!',
        rating: 5,
        avatar:
          'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      },
    ],
    ratingSummary: '4.9',
    reviewCount: '248',
  },
  about: {
    heroTitle: 'Our',
    heroHighlight: 'Story',
    heroSubtitle:
      'Since 2010, Ink Masters has been at the forefront of tattoo artistry, combining traditional techniques with modern innovation.',
    storyTitle: 'From Humble Beginnings',
    storyParagraphs: [
      "Founded by master tattoo artist Alex Rivera, Ink Masters started as a small studio with a big vision. Alex's passion for art and dedication to craftsmanship quickly gained recognition in the tattoo community.",
      "Over the years, we've grown into a premier tattoo studio, attracting talented artists from around the world. Each artist brings their unique style and expertise, creating a diverse and collaborative environment.",
      "Our commitment to excellence has earned us numerous awards and the trust of thousands of clients. We believe that every tattoo tells a story, and we're honored to be part of those stories.",
    ],
    storyImageUrl: '/images/about-studio.jpg',
    values: [
      {
        title: 'Our Mission',
        description:
          'To transform personal stories into timeless art through exceptional tattoo craftsmanship.',
        icon: 'Target',
      },
      {
        title: 'Excellence',
        description:
          'Committed to the highest standards of artistry, safety, and customer service.',
        icon: 'Award',
      },
      {
        title: 'Passion',
        description:
          'Driven by our love for art and dedication to creating meaningful tattoos.',
        icon: 'Heart',
      },
      {
        title: 'Community',
        description:
          'Building lasting relationships with our clients and supporting local artists.',
        icon: 'Users',
      },
    ],
    stats: [
      { value: '13+', label: 'Years Experience' },
      { value: '10k+', label: 'Tattoos Created' },
      { value: '15+', label: 'Award Wins' },
      { value: '98%', label: 'Client Satisfaction' },
    ],
    teamTitle: 'Meet Our Family',
    teamSubtitle: 'A team of passionate artists dedicated to creating exceptional tattoos',
    teamParagraphs: [
      'Our artists come from diverse backgrounds and specialize in different styles, but they all share a common dedication to their craft.',
      'We believe in continuous learning and regularly participate in tattoo conventions, workshops, and competitions to stay at the cutting edge of tattoo artistry.',
    ],
  },
  services_meta: {
    heroTitle: 'Our',
    heroHighlight: 'Services',
    heroSubtitle:
      'From custom designs to cover-ups, we offer comprehensive tattoo services with artistic excellence and safety.',
    processSteps: [
      {
        number: '01',
        title: 'Consultation',
        description: 'Discuss your ideas with our artists and get expert advice.',
      },
      {
        number: '02',
        title: 'Design',
        description: 'We create custom artwork based on your vision and feedback.',
      },
      {
        number: '03',
        title: 'Appointment',
        description: 'Come in for your scheduled tattoo session with your chosen artist.',
      },
      {
        number: '04',
        title: 'Aftercare',
        description: 'Receive detailed aftercare instructions for optimal healing.',
      },
    ],
    safetyTitle: 'Hygiene & Safety Standards',
    safetyItems: [
      'Single-use, sterile needles for every client',
      'Medical-grade autoclave sterilization',
      'Disposable gloves and barrier protection',
      'Hospital-grade disinfectants',
      'Licensed and certified artists',
      'Clean, controlled environment',
    ],
    safetyImageUrl: '/images/safety-studio.jpg',
  },
  settings: {
    studioName: 'Ink Masters Tattoo Studio',
    tagline: 'Premium custom tattoos & piercing artistry',
    address: '123 Ink Street, Art City, AC 12345',
    phone: '(123) 456-7890',
    email: 'info@inkmasters.com',
    hours: 'Mon-Sat: 10AM-8PM, Sun: 12PM-6PM',
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    twitter: 'https://twitter.com',
  },
};

export const DEFAULT_SERVICES = [
  {
    title: 'Custom Tattoo Design',
    slug: 'custom-tattoo-design',
    description:
      'Collaborate with our artists to create a unique tattoo that tells your story.',
    priceLabel: 'Starting at $150',
    basePrice: 150,
    duration: '2-6 hours',
    features: ['Free consultation', 'Custom artwork', 'Multiple revisions', 'Size flexibility'],
    popular: true,
    isActive: true,
    order: 1,
    icon: 'Palette',
  },
  {
    title: 'Flash Tattoos',
    slug: 'flash-tattoos',
    description:
      'Choose from our collection of pre-designed artwork for quick and beautiful tattoos.',
    priceLabel: '$100 - $300',
    basePrice: 100,
    duration: '1-3 hours',
    features: ['Quick appointment', 'Ready designs', 'Studio specials', 'Small to medium size'],
    popular: false,
    isActive: true,
    order: 2,
    icon: 'Sparkles',
  },
  {
    title: 'Tattoo Cover-up',
    slug: 'tattoo-cover-up',
    description: 'Transform old or unwanted tattoos into beautiful new artwork.',
    priceLabel: 'Starting at $200',
    basePrice: 200,
    duration: '3-8 hours',
    features: ['Free assessment', 'Custom design', 'Multiple sessions', 'Color correction'],
    popular: false,
    isActive: true,
    order: 3,
    icon: 'Brush',
  },
  {
    title: 'Touch-up & Repair',
    slug: 'touch-up-repair',
    description:
      'Refresh faded tattoos or fix minor imperfections from previous work.',
    priceLabel: 'Starting at $50',
    basePrice: 50,
    duration: '30-90 mins',
    features: ['Quick session', 'Color refresh', 'Line sharpening', 'Affordable pricing'],
    popular: false,
    isActive: true,
    order: 4,
    icon: 'Shield',
  },
  {
    title: 'Consultation',
    slug: 'consultation',
    description:
      'Discuss your tattoo ideas with our artists before committing to a design.',
    priceLabel: 'Free',
    basePrice: 0,
    duration: '30 minutes',
    features: ['No obligation', 'Expert advice', 'Price estimate', 'Design discussion'],
    popular: false,
    isActive: true,
    order: 5,
    icon: 'MessageCircle',
  },
  {
    title: 'Piercing Services',
    slug: 'piercing-services',
    description:
      'Professional body piercing with highest safety standards and quality jewelry.',
    priceLabel: '$30 - $100',
    basePrice: 30,
    duration: '15-30 mins',
    features: ['Sterile equipment', 'Quality jewelry', 'Aftercare guidance', 'Multiple options'],
    popular: false,
    isActive: true,
    order: 6,
    icon: 'Award',
  },
];
