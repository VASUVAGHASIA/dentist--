import generalImg from '../assets/images/treatment-general.jpg';
import cosmeticImg from '../assets/images/treatment-cosmetic.jpg';
import orthoImg from '../assets/images/treatment-ortho.jpg';
import implantsImg from '../assets/images/treatment-implants.jpg';
import restorativeImg from '../assets/images/treatment-restorative.jpg';
import paediatricImg from '../assets/images/treatment-paediatric.jpg';

export interface TreatmentCategory {
  id: string;
  number: string;
  name: string;
  bookingOption: string;
  shortDescription: string;
  detailedOverview: string;
  includes: string[];
  consultationNote: string;
  image: string;
  imageAlt: string;
}

export const TREATMENT_DISCLAIMER =
  'Clinical Disclaimer: All treatments listed are provided for general patient information. Individual suitability, procedural steps, and expected timelines are determined exclusively by the treating dentist following an in-person clinical examination and necessary diagnostics.';

export const TREATMENTS: TreatmentCategory[] = [
  {
    id: 'general-dentistry',
    number: '01',
    name: 'General Dentistry',
    bookingOption: 'General Dental Consultation',
    shortDescription:
      'Foundational oral health care focused on routine check-ups, gentle hygiene cleanings, and early preventive support.',
    detailedOverview:
      'Routine general dentistry helps monitor tooth and gum health over time. During your visit, the dentist evaluates teeth, gums, and existing restorations before discussing appropriate preventive or restorative steps.',
    includes: [
      'Dental check-ups',
      'Teeth cleaning',
      'Dental fillings',
      'Preventive dental care',
    ],
    consultationNote:
      'Your dentist will advise on cleaning intervals and restorative options based on your clinical exam.',
    image: generalImg,
    imageAlt: 'Dentist conducting a calm general dental examination in a modern operatory',
  },
  {
    id: 'cosmetic-dentistry',
    number: '02',
    name: 'Cosmetic Dentistry',
    bookingOption: 'Teeth Whitening',
    shortDescription:
      'Thoughtful aesthetic options tailored to enhance tooth harmony, brightness, and natural-looking proportions.',
    detailedOverview:
      'Cosmetic dental consultations focus on your aesthetic preferences while prioritising underlying tooth and gum health. Options are planned conservatively after checking enamel condition and bite alignment.',
    includes: [
      'Teeth whitening',
      'Smile makeover',
      'Dental veneers',
      'Aesthetic dental treatments',
    ],
    consultationNote:
      'Suitability for whitening or veneers depends on enamel health, sensitivity, and existing dental work.',
    image: cosmeticImg,
    imageAlt: 'Natural, healthy adult smile in soft daylight representing cosmetic dentistry',
  },
  {
    id: 'orthodontics',
    number: '03',
    name: 'Orthodontics',
    bookingOption: 'Braces / Aligners',
    shortDescription:
      'Structured alignment consultations for teeth crowding, spacing, and bite balance using braces or clear aligners.',
    detailedOverview:
      'Orthodontic care addresses tooth positioning and jaw alignment across teens and adults. A thorough assessment including digital scans or radiographs helps determine whether braces or aligners are clinically appropriate.',
    includes: [
      'Traditional braces',
      'Clear aligners',
      'Bite correction consultations',
    ],
    consultationNote:
      'Appliance choice and duration vary per individual and are confirmed after orthodontic evaluation.',
    image: orthoImg,
    imageAlt: 'Patient holding a transparent orthodontic clear aligner tray',
  },
  {
    id: 'dental-implants',
    number: '04',
    name: 'Dental Implants',
    bookingOption: 'Dental Implants',
    shortDescription:
      'Dedicated tooth-replacement consultations evaluating bone support, healing readiness, and long-term restoration.',
    detailedOverview:
      'Dental implant consultations explore options for replacing missing teeth. The dentist reviews medical history, gum health, and imaging to assess whether implant placement or alternative restorations are suitable.',
    includes: [
      'Dental implant consultation',
      'Tooth replacement',
      'Implant restoration',
    ],
    consultationNote:
      'Implant eligibility requires bone and medical assessment by a qualified dental specialist.',
    image: implantsImg,
    imageAlt: 'Anatomical dental implant and crown model used for patient consultations',
  },
  {
    id: 'root-canal-treatment',
    number: '05',
    name: 'Root Canal Treatment',
    bookingOption: 'Root Canal',
    shortDescription:
      'Focused endodontic care aimed at addressing deep tooth discomfort and preserving natural tooth structure where possible.',
    detailedOverview:
      'When tooth decay or trauma affects the inner pulp, an endodontic evaluation helps determine whether root canal therapy and subsequent crown restoration can preserve the natural tooth comfortably.',
    includes: [
      'Root canal consultation',
      'Tooth preservation',
      'Restorative dental care',
    ],
    consultationNote:
      'Diagnostic radiographs and vitality checks confirm whether root canal treatment is indicated.',
    image: restorativeImg,
    imageAlt: 'Precision ceramic dental crown restoration model',
  },
  {
    id: 'paediatric-dentistry',
    number: '06',
    name: 'Paediatric Dentistry',
    bookingOption: "Children's Dentistry",
    shortDescription:
      'Gentle, reassuring dental visits designed to help children build positive oral care habits from an early age.',
    detailedOverview:
      'Our paediatric consultations prioritise patience, clear child-friendly explanations, and preventive guidance for parents so young patients feel safe and respected during check-ups.',
    includes: [
      "Children's dental check-ups",
      'Preventive dental care',
      'Child-friendly consultations',
    ],
    consultationNote:
      'First visits focus on comfort, gentle visual checks, and age-appropriate brushing guidance.',
    image: paediatricImg,
    imageAlt: 'Smiling dentist greeting and reassuring a young child in a bright clinic room',
  },
];
