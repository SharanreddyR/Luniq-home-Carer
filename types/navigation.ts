import { ROUTES } from '@/constants/routes';

export type TabRoute = 'index' | 'care' | 'appointments' | 'analytics' | 'profile';

/** All first-class app routes for typed navigation */
export type AppRoute =
  | typeof ROUTES.HOME
  | typeof ROUTES.CARE
  | typeof ROUTES.APPOINTMENTS
  | typeof ROUTES.ANALYTICS
  | typeof ROUTES.PROFILE
  | typeof ROUTES.SERVICES
  | typeof ROUTES.EMERGENCY
  | typeof ROUTES.EMERGENCY_HEALTH_CARD
  | typeof ROUTES.EMERGENCY_TRACKING
  | typeof ROUTES.EMERGENCY_CONTACTS
  | typeof ROUTES.FAMILY_MONITORING
  | typeof ROUTES.HEALTH_RECORDS
  | typeof ROUTES.AI_ASSISTANT
  | typeof ROUTES.WEARABLES
  | typeof ROUTES.WEARABLES_PAIRING
  | typeof ROUTES.WEARABLES_FALL_HISTORY
  | typeof ROUTES.WEARABLES_ALERTS
  | ReturnType<typeof ROUTES.APPOINTMENT_DETAIL>
  | ReturnType<typeof ROUTES.CAREGIVER_DETAIL>
  | ReturnType<typeof ROUTES.SERVICE_DETAIL>
  | ReturnType<typeof ROUTES.SERVICE_BOOK>
  | ReturnType<typeof ROUTES.HEALTH_RECORDS_FOLDER>
  | ReturnType<typeof ROUTES.HEALTH_RECORDS_DOCUMENT>;
