export interface TestimonialItem {
  id: string;
  patientName: string;
  treatmentCategory: string;
  quote: string;
  isSampleDemo: boolean;
  verifiedReviewUrl?: string;
}

export const TESTIMONIALS_DEMO_NOTE =
  'Sample Demonstration Content: These stories illustrate layout and tone only. Never publish unverified reviews—replace exclusively with genuine, patient-consented feedback or verified Google review links.';

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'story-1',
    patientName: 'Priya S. (Sample Patient)',
    treatmentCategory: 'General Dentistry',
    quote:
      '“Everything was explained calmly before my check-up began. The studio felt peaceful and unhurried, which immediately put me at ease.”',
    isSampleDemo: true,
    verifiedReviewUrl: '',
  },
  {
    id: 'story-2',
    patientName: 'Karan M. (Sample Patient)',
    treatmentCategory: 'Orthodontics',
    quote:
      '“I appreciated seeing my digital scan and having every aligner step and fee estimate clearly outlined with zero pressure.”',
    isSampleDemo: true,
    verifiedReviewUrl: '',
  },
  {
    id: 'story-3',
    patientName: 'Neha D. (Sample Patient)',
    treatmentCategory: 'Paediatric Dentistry',
    quote:
      '“My son’s first dental check-up felt gentle and positive. The team took extra time to show him around so he felt completely comfortable.”',
    isSampleDemo: true,
    verifiedReviewUrl: '',
  },
];
