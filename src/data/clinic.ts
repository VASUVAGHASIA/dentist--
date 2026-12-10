export interface TrustIndicator {
  id: string;
  title: string;
  description: string;
  /** Populate only after clinic verification (e.g. verified team count or equipment model). */
  verifiedDetailPlaceholder?: string;
}

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
  iconName: 'heart' | 'cpu' | 'shield' | 'clipboard' | 'message' | 'sparkles';
}

export interface JourneyStep {
  step: string;
  title: string;
  description: string;
}

export const CLINIC_CONFIG = {
  brandName: 'DENTORA',
  brandSubname: 'DENTAL STUDIO',
  fullName: 'Dentora Dental Studio',
  tagline: 'A Healthier Smile Begins Here.',
  footerTagline: 'Helping you feel good about your smile.',
  city: 'Ahmedabad',
  state: 'Gujarat',
  country: 'India',
  locationLabel: 'Ahmedabad, Gujarat, India',
  isDemoContent: true,
  demoNotice:
    'Demonstration Website — Clinic address, contact numbers, practitioner profiles, and sample reviews are editable placeholders ready for clinic customisation.',
  contact: {
    // Editable clinic placeholders — replace with verified clinic details before launch
    phoneDisplay: '+91 79 0000 0000 (Demo)',
    phoneHref: 'tel:+917900000000',
    whatsappNumber: '919000000000', // Replace with clinic WhatsApp number (digits only, with country code)
    whatsappDisplay: '+91 90000 00000 (Demo)',
    email: 'care@dentoradental.example',
    addressLine1: 'Suite 204, Emerald Wellness Pavilion (Demo Address)',
    addressLine2: 'Sindhu Bhavan Road, Bodakdev',
    addressCityPin: 'Ahmedabad, Gujarat 380054, India',
    googleMapsQueryUrl:
      'https://www.google.com/maps/search/?api=1&query=Sindhu+Bhavan+Road+Ahmedabad+Gujarat+380054',
    googleMapsEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=72.4900%2C23.0250%2C72.5300%2C23.0550&layer=mapnik',
    instagramUrl: 'https://instagram.com/',
    googleReviewsUrl: '', // Add verified Google Business Profile review URL when available
  },
  openingHours: [
    { days: 'Monday – Saturday', hours: '09:30 AM – 08:00 PM' },
    { days: 'Sunday', hours: 'By Prior Appointment Only' },
  ],
  about: {
    heading: 'More Than Dental Care. A Better Patient Experience.',
    lead: 'At Dentora Dental Studio, we believe quality dental care begins with understanding every patient. Our approach combines modern dental practices, thoughtful consultations and personalised treatment planning to help patients feel comfortable at every stage.',
    pillars: [
      {
        title: 'Our Approach',
        text: 'Unrushed consultations focused on listening first, explaining findings clearly, and respecting your pace.',
      },
      {
        title: 'Patient Comfort',
        text: 'Calm lighting, ergonomic seating, and a welcoming studio atmosphere designed to ease dental anxiety.',
      },
      {
        title: 'Hygiene & Sterilisation',
        text: 'Structured infection-control protocols, sealed instrument pouches, and clinical surface disinfection between every visit.',
      },
      {
        title: 'Modern Equipment',
        text: 'Digital diagnostic workflows integrated thoughtfully to support accurate assessment and clear visual explanations.',
      },
      {
        title: 'Transparent Communication',
        text: 'Clear discussions on suitable options, expected timelines, and fee estimates before any procedure begins.',
      },
    ],
  },
  trustIndicators: [
    {
      id: 'team',
      title: 'Experienced Dental Team',
      description: 'Dedicated general and specialist consultations under one calm roof.',
      verifiedDetailPlaceholder: 'Verified credentials added at onboarding',
    },
    {
      id: 'equipment',
      title: 'Modern Equipment',
      description: 'Digital diagnostics and contemporary clinical setups for clarity.',
      verifiedDetailPlaceholder: 'Equipment list verified by clinic',
    },
    {
      id: 'care',
      title: 'Personalised Care',
      description: 'Treatment plans tailored to your oral health goals and comfort.',
      verifiedDetailPlaceholder: 'Individual examination-led planning',
    },
    {
      id: 'environment',
      title: 'Comfortable Environment',
      description: 'Thoughtfully designed spaces focused on hygiene and calm visits.',
      verifiedDetailPlaceholder: 'Studio atmosphere in Ahmedabad',
    },
  ] as TrustIndicator[],
  whyChooseUs: [
    {
      number: '01',
      title: 'Patient-First Approach',
      description:
        'We take time to understand individual concerns and explain treatment options in plain, supportive language.',
      iconName: 'heart',
    },
    {
      number: '02',
      title: 'Modern Dental Technology',
      description:
        'Equipped with digital imaging and contemporary tools, showcased accurately once verified with the clinic.',
      iconName: 'cpu',
    },
    {
      number: '03',
      title: 'Hygiene-Focused Environment',
      description:
        'Strict multi-step sterilisation, sealed sterile instruments, and dedicated infection-control workflows.',
      iconName: 'shield',
    },
    {
      number: '04',
      title: 'Personalised Treatment Planning',
      description:
        'Every recommendation follows a thorough clinical examination tailored to your individual dental needs.',
      iconName: 'clipboard',
    },
    {
      number: '05',
      title: 'Clear Communication',
      description:
        'We walk through procedures, realistic timelines, and transparent cost estimates before treatment starts.',
      iconName: 'message',
    },
    {
      number: '06',
      title: 'Comfortable Experience',
      description:
        'A serene, non-intimidating studio interior designed to make every dental visit feel welcoming.',
      iconName: 'sparkles',
    },
  ] as WhyChooseItem[],
  patientJourney: [
    {
      step: '01',
      title: 'Book Your Appointment',
      description: 'Choose a convenient consultation date and time online, by phone, or via WhatsApp.',
    },
    {
      step: '02',
      title: 'Meet Your Dentist',
      description: 'Discuss your concerns, comfort preferences, and dental history in an unhurried setting.',
    },
    {
      step: '03',
      title: 'Understand Your Options',
      description:
        'Receive a comprehensive examination and personalised recommendations tailored to your needs.',
    },
    {
      step: '04',
      title: 'Begin Your Care Journey',
      description:
        'Proceed thoughtfully with the treatment plan agreed upon together with your dentist.',
    },
  ] as JourneyStep[],
  appointmentOptions: [
    'General Dental Consultation',
    'Teeth Cleaning',
    'Teeth Whitening',
    'Braces / Aligners',
    'Dental Implants',
    'Root Canal',
    "Children's Dentistry",
    'Other',
  ],
} as const;
