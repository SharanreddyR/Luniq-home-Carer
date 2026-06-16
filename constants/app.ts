export const APP_NAME = 'Luniq Home Care';
export const APP_TAGLINE = 'Compassionate Care, Delivered Home';
export const APP_VERSION = '1.0.0';

export const MOCK_API_DELAY = 600;
export const DEFAULT_PAGE_SIZE = 10;

export const QUICK_ACTIONS = [
  { id: 'book', label: 'Book Care', icon: 'calendar', route: '/appointments' },
  { id: 'caregivers', label: 'Find Caregiver', icon: 'people', route: '/care' },
  { id: 'emergency', label: 'Emergency', icon: 'alert', route: '/profile' },
  { id: 'support', label: '24/7 Support', icon: 'headset', route: '/profile' },
] as const;
