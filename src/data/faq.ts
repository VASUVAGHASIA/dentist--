export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    id: 'book-first',
    question: 'How do I book my first dental appointment?',
    answer:
      'You can submit an appointment request directly using the booking form on this page, call our clinic reception desk, or message us on WhatsApp. Our team will confirm an available time slot with you.',
  },
  {
    id: 'need-appointment',
    question: 'Do I need an appointment before visiting?',
    answer:
      'We recommend scheduling an appointment in advance so we can dedicate unhurried consultation time for you and minimise waiting. For urgent dental discomfort, please call us ahead so we can guide you on the earliest available slot.',
  },
  {
    id: 'treatments-provided',
    question: 'What treatments does the clinic provide?',
    answer:
      'Dentora Dental Studio offers consultations and care across General Dentistry, Cosmetic Dentistry, Orthodontics, Dental Implants, Root Canal Treatment, and Paediatric Dentistry. Appropriate care is recommended following an in-person clinical examination.',
  },
  {
    id: 'visit-frequency',
    question: 'How often should I visit a dentist?',
    answer:
      'Many patients benefit from routine dental check-ups and cleanings every six months, though your dentist may suggest a personalised schedule based on your individual gum and tooth health.',
  },
  {
    id: 'cosmetic-consultations',
    question: 'Do you offer cosmetic dental consultations?',
    answer:
      'Yes. You can book a cosmetic consultation to discuss options such as teeth whitening, veneers, or alignment. Your dentist will evaluate oral health first before advising which cosmetic approaches are suitable for you.',
  },
  {
    id: 'contact-clinic',
    question: 'How can I contact the clinic?',
    answer:
      'You can reach our front desk by phone, WhatsApp, email, or through the online appointment request form. All contact details and clinic hours are listed in our Location & Contact section.',
  },
  {
    id: 'clinic-location',
    question: 'Where is the clinic located?',
    answer:
      'Our studio is located in Ahmedabad, Gujarat, India (demonstration address on Sindhu Bhavan Road, Bodakdev). You can open directions directly in Google Maps from the Contact section.',
  },
];
