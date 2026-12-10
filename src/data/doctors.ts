import doctor1Img from '../assets/images/doctor-1.jpg';
import doctor2Img from '../assets/images/doctor-2.jpg';
import doctor3Img from '../assets/images/doctor-3.jpg';

export interface DoctorProfile {
  id: string;
  name: string;
  qualificationPlaceholder: string;
  specialisation: string;
  shortBio: string;
  consultationFocus: string[];
  languages: string;
  image: string;
  imageAlt: string;
  isSampleProfile: boolean;
}

export const DOCTORS_DEMO_NOTE =
  'Sample Demonstration Profiles: Names, qualification placeholders (BDS / MDS), and biographies below are fictional placeholders for clinic demonstration. Replace with verified practitioner names, degrees, and council registration details before publishing.';

export const DOCTORS: DoctorProfile[] = [
  {
    id: 'dr-general',
    name: 'Dr. Aarav Mehta',
    qualificationPlaceholder: 'BDS / MDS (Editable Qualification Placeholder)',
    specialisation: 'General Dentist',
    shortBio:
      'Sample profile representing the clinic’s lead general dentist focused on calm preventive check-ups, restorative care, and clear patient education.',
    consultationFocus: [
      'Comprehensive dental check-ups',
      'Preventive hygiene & fillings',
      'Patient-paced treatment planning',
    ],
    languages: 'English, Gujarati, Hindi (Placeholder)',
    image: doctor1Img,
    imageAlt: 'Sample portrait of a welcoming male general dentist in clinical attire',
    isSampleProfile: true,
  },
  {
    id: 'dr-cosmetic',
    name: 'Dr. Ananya Sharma',
    qualificationPlaceholder: 'BDS / MDS (Editable Qualification Placeholder)',
    specialisation: 'Cosmetic Dentist',
    shortBio:
      'Sample profile representing a cosmetic and restorative clinician dedicated to conservative aesthetic dentistry and natural-looking smile harmony.',
    consultationFocus: [
      'Cosmetic smile consultations',
      'Teeth whitening & conservative veneers',
      'Tooth-coloured restorations',
    ],
    languages: 'English, Hindi, Gujarati (Placeholder)',
    image: doctor2Img,
    imageAlt: 'Sample portrait of a smiling female cosmetic dental specialist',
    isSampleProfile: true,
  },
  {
    id: 'dr-ortho',
    name: 'Dr. Rohan Patel',
    qualificationPlaceholder: 'BDS / MDS (Editable Qualification Placeholder)',
    specialisation: 'Orthodontist',
    shortBio:
      'Sample profile representing an orthodontic specialist guiding teenagers and adults through clear aligner and traditional braces consultations.',
    consultationFocus: [
      'Clear aligner assessments',
      'Traditional & ceramic braces',
      'Bite and jaw alignment planning',
    ],
    languages: 'English, Gujarati, Hindi (Placeholder)',
    image: doctor3Img,
    imageAlt: 'Sample portrait of a male orthodontist in a white clinical coat',
    isSampleProfile: true,
  },
];
