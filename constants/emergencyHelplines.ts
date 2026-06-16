import { INDIA_CONFIG } from '@/constants/india';

export interface NationalHelpline {
  id: string;
  name: string;
  number: string;
  description: string;
}

export const NATIONAL_HELPLINES: NationalHelpline[] = [
  {
    id: 'helpline-112',
    name: 'National Emergency',
    number: INDIA_CONFIG.emergencyNumber,
    description: 'Police · Fire · Medical — 24x7',
  },
  {
    id: 'helpline-108',
    name: 'Ambulance (EMS)',
    number: INDIA_CONFIG.ambulanceNumber,
    description: 'Free government ambulance service',
  },
  {
    id: 'helpline-102',
    name: 'Fire & Rescue',
    number: '102',
    description: 'Fire emergency helpline',
  },
  {
    id: 'helpline-100',
    name: 'Police',
    number: '100',
    description: 'Police emergency helpline',
  },
];
