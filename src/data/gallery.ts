import receptionImg from '../assets/images/clinic-reception.jpg';
import consultationImg from '../assets/images/clinic-consultation.jpg';
import treatmentRoomImg from '../assets/images/clinic-treatment-room.jpg';
import equipmentImg from '../assets/images/clinic-equipment.jpg';
import waitingImg from '../assets/images/about-clinic.jpg';
import hygieneImg from '../assets/images/clinic-hygiene.jpg';

export interface GalleryPhoto {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  alt: string;
  gridClass: string;
}

export const GALLERY_DEMO_NOTE =
  'Representative studio photography shown for demonstration. Replace with authentic photographs of your clinic spaces during customisation.';

export const CLINIC_GALLERY: GalleryPhoto[] = [
  {
    id: 'treatment-room',
    title: 'Treatment Room',
    category: 'Treatment Suite',
    caption: 'Sunlit primary treatment suite designed for acoustic calm and ergonomic patient comfort.',
    image: treatmentRoomImg,
    alt: 'Minimalist sunlit dental treatment room with sage-grey ergonomic chair and warm oak cabinetry',
    gridClass: 'md:col-span-7 md:row-span-2 min-h-[280px] md:min-h-[420px]',
  },
  {
    id: 'consultation',
    title: 'Dental Consultation Room',
    category: 'Consultation',
    caption: 'Chairside digital imaging review so you can see and understand every care option clearly.',
    image: consultationImg,
    alt: 'Dentist explaining digital panoramic radiograph to a seated patient',
    gridClass: 'md:col-span-5 min-h-[220px]',
  },
  {
    id: 'equipment',
    title: 'Dental Equipment',
    category: 'Diagnostics',
    caption: 'Contemporary diagnostic imaging to support careful, examination-led treatment planning.',
    image: equipmentImg,
    alt: 'Clinician reviewing 3D CBCT dental imaging scans on an illuminated viewer',
    gridClass: 'md:col-span-5 min-h-[220px]',
  },
  {
    id: 'reception',
    title: 'Clinic Reception',
    category: 'Reception',
    caption: 'Bright, organised clinical wing greeting patients with warm hospitality and minimal wait times.',
    image: receptionImg,
    alt: 'Clean modern multi-bay dental studio wing with natural daylight',
    gridClass: 'md:col-span-4 min-h-[240px]',
  },
  {
    id: 'waiting',
    title: 'Waiting Area',
    category: 'Patient Lounge',
    caption: 'Quiet clinical lounge spaces styled for calm pre-appointment relaxation.',
    image: waitingImg,
    alt: 'Bright modern dental studio interior with clean cabinetry and welcoming ambience',
    gridClass: 'md:col-span-4 min-h-[240px]',
  },
  {
    id: 'hygiene',
    title: 'Hygiene Facilities',
    category: 'Sterilisation',
    caption: 'Dedicated aseptic protocols, protective barriers, and sterile instrument preparation.',
    image: hygieneImg,
    alt: 'Clinical dental team wearing full sterile protective attire during care',
    gridClass: 'md:col-span-4 min-h-[240px]',
  },
];
